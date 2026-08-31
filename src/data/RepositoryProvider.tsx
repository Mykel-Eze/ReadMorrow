import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { IndexedDbDemoRepository } from './indexedDbRepository';
import { MemoryDemoRepository } from './memoryRepository';
import type { DemoRepository, RepositoryMode } from './repository';

interface RepositoryContextValue {
  repository: DemoRepository;
  mode: RepositoryMode;
  ready: boolean;
  resetDemo(): Promise<void>;
}

const RepositoryContext = createContext<RepositoryContextValue | null>(null);
const createIndexedDbRepository = () => new IndexedDbDemoRepository();

export function RepositoryProvider({
  children,
  repositoryFactory = createIndexedDbRepository,
}: {
  children: React.ReactNode;
  repositoryFactory?: () => DemoRepository;
}) {
  const [state, setState] = useState<{ repository: DemoRepository; mode: RepositoryMode; ready: boolean }>(() => ({
    repository: new MemoryDemoRepository(),
    mode: 'memory',
    ready: false,
  }));

  useEffect(() => {
    let active = true;
    const initialize = async () => {
      const primary = repositoryFactory();
      try {
        await primary.initialize();
        if (active) setState({ repository: primary, mode: 'indexeddb', ready: true });
      } catch {
        const fallback = new MemoryDemoRepository();
        await fallback.initialize();
        if (active) setState({ repository: fallback, mode: 'memory', ready: true });
      }
    };
    void initialize();
    return () => { active = false; };
  }, [repositoryFactory]);

  const value = useMemo<RepositoryContextValue>(() => ({
    ...state,
    resetDemo: async () => state.repository.reset(),
  }), [state]);

  return <RepositoryContext.Provider value={value}>{children}</RepositoryContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRepository() {
  const value = useContext(RepositoryContext);
  if (!value) throw new Error('useRepository must be used inside RepositoryProvider.');
  return value;
}
