import type { AgentRun, EvaluationCase, PlanningGoal, PlanProposal } from '@/domain/types';
import { evaluationCases } from './scenarios';
import type { DemoRepository } from './repository';

const DB_NAME = 'readmorrow-demo-v1';
const DB_VERSION = 1;
const STORES = ['scenarios', 'goals', 'runs', 'proposals', 'memory', 'preferences'] as const;
type StoreName = (typeof STORES)[number];

function requestValue<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed.'));
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB transaction failed.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('IndexedDB transaction was aborted.'));
  });
}

export class IndexedDbDemoRepository implements DemoRepository {
  private database: IDBDatabase | null = null;

  async initialize() {
    if (typeof indexedDB === 'undefined') throw new Error('IndexedDB is unavailable.');
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      STORES.forEach((store) => {
        if (!database.objectStoreNames.contains(store)) database.createObjectStore(store, { keyPath: 'id' });
      });
    };
    this.database = await requestValue(request);
    if ((await this.listScenarios()).length === 0) {
      const transaction = this.db().transaction('scenarios', 'readwrite');
      evaluationCases.forEach((scenario) => transaction.objectStore('scenarios').put(scenario));
      await transactionDone(transaction);
    }
  }

  private db() {
    if (!this.database) throw new Error('Repository is not initialized.');
    return this.database;
  }

  private async put<T>(store: StoreName, value: T) {
    const transaction = this.db().transaction(store, 'readwrite');
    transaction.objectStore(store).put(value);
    await transactionDone(transaction);
  }

  private async get<T>(store: StoreName, id: string): Promise<T | null> {
    const transaction = this.db().transaction(store, 'readonly');
    const value = await requestValue(transaction.objectStore(store).get(id));
    return (value as T | undefined) ?? null;
  }

  private async all<T>(store: StoreName): Promise<T[]> {
    const transaction = this.db().transaction(store, 'readonly');
    return requestValue(transaction.objectStore(store).getAll()) as Promise<T[]>;
  }

  async listScenarios() { return this.all<EvaluationCase>('scenarios'); }
  async saveGoal(goal: PlanningGoal) { await this.put('goals', goal); }
  async getGoal(id: string) { return this.get<PlanningGoal>('goals', id); }
  async saveRun(run: AgentRun) { await this.put('runs', run); }
  async getRun(id: string) { return this.get<AgentRun>('runs', id); }
  async listRuns() { return this.all<AgentRun>('runs'); }
  async saveProposal(proposal: PlanProposal) { await this.put('proposals', proposal); }
  async getProposal(id: string) { return this.get<PlanProposal>('proposals', id); }
  async listProposals() { return this.all<PlanProposal>('proposals'); }

  async approvePlan(proposalId: string, approvedAt: string) {
    const proposal = await this.getProposal(proposalId);
    if (!proposal) throw new Error('Proposal not found.');
    if (proposal.issues.some((issue) => issue.severity === 'blocking')) throw new Error('A proposal with blocking issues cannot be approved.');
    const approved: PlanProposal = {
      ...proposal,
      approvedAt,
      sessions: proposal.sessions.map((session) => ({ ...session, status: 'approved' })),
    };
    await this.saveProposal(approved);
    return approved;
  }

  async listApprovedPlans() {
    return (await this.listProposals()).filter((proposal) => proposal.approvedAt !== null);
  }

  async reset() {
    const writableStores: StoreName[] = ['goals', 'runs', 'proposals', 'memory', 'preferences'];
    const transaction = this.db().transaction(writableStores, 'readwrite');
    writableStores.forEach((store) => transaction.objectStore(store).clear());
    await transactionDone(transaction);
  }
}
