// Работа с localStorage
export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error('Storage read error', error);
    return fallback;
  }
}
export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Storage write error', error);
  }
}
export const getTheme = () => loadJSON('theme', 'light');
export const saveTheme = (t) => saveJSON('theme', t);
export const getHistory = () => loadJSON('history', []);
export function addHistory(item) {
  const list = getHistory();
  list.unshift(item);
  saveJSON('history', list.slice(0, 5));
}
export const clearHistory = () => localStorage.removeItem('history');
export const getNotes = () => loadJSON('notes', []);
export const saveNotes = (n) => saveJSON('notes', n);
export const getPair = () => loadJSON('pair', { from: 'KGS', to: 'USD' });
export const savePair = (p) => saveJSON('pair', p);
