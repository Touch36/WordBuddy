const MODE_KEY = 'milestones-mode';

export type AppMode = 'test' | 'real';

export function getAppMode(): AppMode {
  const saved = localStorage.getItem(MODE_KEY);
  return (saved === 'test' || saved === 'real') ? saved : 'real';
}

export function setAppMode(mode: AppMode) {
  localStorage.setItem(MODE_KEY, mode);
}

export function getUserCollection(mode: AppMode = getAppMode()): string {
  return mode === 'test' ? 'test-users' : 'users';
}