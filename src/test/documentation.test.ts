import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(process.cwd());
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

describe('competition documentation', () => {
  it('contains every reproducibility and provenance deliverable without stale identity or placeholders', () => {
    const readme = read('README.md');
    const changelog = read('IMPROVEMENT_CHANGELOG.md');
    const reproduction = read('REPRODUCTION.md');
    const video = read('docs/VIDEO_SCRIPT.md');
    const agents = read('AGENTS.md');
    const design = read('design.md');
    const checklist = read('docs/SUBMISSION_CHECKLIST.md');
    const allDocs = [readme, changelog, reproduction, video, agents, design, checklist].join('\n');

    expect(readme).toContain('Pre-existing foundation');
    expect(readme).toContain('npm run evaluate');
    expect(changelog).toContain('Removed experiment');
    expect(reproduction).toContain('Cost: $0');
    expect(video).toContain('4:30');
    const protectedNames = [
      ['Book', 'Wyse'].join(''),
      ['Grow', ' Wyser'].join(''),
      ['info@', 'book', 'wyse'].join(''),
    ];
    protectedNames.forEach((name) => expect(allDocs.toLowerCase()).not.toContain(name.toLowerCase()));
    expect(allDocs).not.toMatch(/\bTBD\b|\bTODO\b/);
  });
});
