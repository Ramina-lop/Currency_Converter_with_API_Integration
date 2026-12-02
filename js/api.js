// API: https://open.er-api.com/v6/latest/{BASE}  (ExchangeRate-API, open access, без ключа)
import { loadJSON, saveJSON } from './storage.js';

const API_URL = 'https://open.er-api.com/v6/latest/';
const CACHE_TIME = 60 * 60 * 1000; // 1 час: сервис обновляет курсы раз в сутки

export async function getRates(base) {
  const key = 'rates_' + base;
  const cached = loadJSON(key, null);
  if (cached && Date.now() - cached.savedAt < CACHE_TIME) return cached;

  if (!navigator.onLine) {
    if (cached) return cached;
    throw new Error('OFFLINE');
  }

  let response;
  try {
    response = await fetch(API_URL + base);
  } catch (error) {
    throw new Error('NETWORK');
  }
  if (!response.ok) throw new Error('HTTP_' + response.status);

  const data = await response.json();
  if (data.result !== 'success') throw new Error('API');

  const item = { rates: data.rates, updated: data.time_last_update_utc, savedAt: Date.now() };
  saveJSON(key, item);
  return item;
}

export function errorMessage(error) {
  if (error.message === 'OFFLINE') return 'Нет подключения к интернету.';
  if (error.message === 'NETWORK') return 'Не удалось связаться с сервером курсов.';
  return 'Сервис курсов временно недоступен.';
}
