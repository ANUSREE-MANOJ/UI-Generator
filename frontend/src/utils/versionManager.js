export function addVersion(history, newCode) {
  return [...history, newCode];
}

export function rollbackVersion(history) {
  if (history.length <= 1) return history;
  return history.slice(0, -1);
}
