import type { RecentProject } from '../../shared/ipc';

/** A budget the start page's new budget can start from. */
export interface StartSource {
  /** `'sample'`, or a recent project's path. */
  value: string;
  /** As the list shows it. */
  label: string;
  /** The budget's name. */
  name: string;
}

/**
 * What a new budget can start from: the sample, then the recent budgets still on disk. Two with
 * one name get their folder's name too, so they can be told apart.
 */
export function startSources(recent: readonly RecentProject[]): StartSource[] {
  const there = recent.filter((r) => !r.missing);
  const count = new Map<string, number>();
  for (const r of there) count.set(r.name.toLowerCase(), (count.get(r.name.toLowerCase()) ?? 0) + 1);
  return [
    { value: 'sample', label: 'Fringe Life, the sample', name: 'Fringe Life' },
    ...there.map((r) => ({
      value: r.path,
      label: (count.get(r.name.toLowerCase()) ?? 0) > 1 ? `${r.name} (${folderName(r.path)})` : r.name,
      name: r.name,
    })),
  ];
}

const folderName = (path: string) => path.split(/[\\/]/).filter(Boolean).pop() ?? path;
