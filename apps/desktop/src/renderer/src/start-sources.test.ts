import { describe, expect, it } from 'vitest';
import { startSources } from './start-sources';

const recent = (name: string, path: string, missing = false) => ({ name, path, openedAt: '', missing });

describe('startSources', () => {
  it('offers the sample, then the recent budgets still there', () => {
    const list = startSources([
      recent('Will Budget #1', 'C:\\Budgets\\Will Budget #1'),
      recent('Gone', 'C:\\Budgets\\Gone', true),
    ]);
    expect(list.map((s) => s.label)).toEqual(['Fringe Life, the sample', 'Will Budget #1']);
    expect(list.map((s) => s.value)).toEqual(['sample', 'C:\\Budgets\\Will Budget #1']);
  });

  it('tells apart two budgets with one name by their folders', () => {
    const list = startSources([
      recent('Fringe Life', 'C:\\Budgets\\Fringe Life'),
      recent('fringe life', '/Users/w/Budgets/Fringe Life (2)'),
    ]);
    expect(list.slice(1).map((s) => s.label)).toEqual(['Fringe Life (Fringe Life)', 'fringe life (Fringe Life (2))']);
    expect(list[1]!.name).toBe('Fringe Life');
  });
});
