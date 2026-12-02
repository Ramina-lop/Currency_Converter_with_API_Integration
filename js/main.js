// Точка входа: связывает модули
import { getRates, errorMessage } from './api.js';
import { CURRENCIES, parseAmount, convert, formatNumber } from './converter.js';
import * as store from './storage.js';
import * as ui from './ui.js';
const { $ } = ui;

const pair = store.getPair();

// ---------- Конвертер ----------
async function doConvert(saveToHistory = false) {
  const parsed = parseAmount($('amount').value);
  $('amountError').textContent = parsed.error || '';
  if (parsed.error) return;

  const from = $('from').value;
  const to = $('to').value;
  $('amountCur').textContent = from;
  ui.setLoading(true);
  ui.showApiError('');
  try {
    const data = await getRates(from);
    const rate = data.rates[to];
    if (!rate) throw new Error('API');
    const result = convert(parsed.value, rate);
    ui.renderResult(parsed.value, from, to, result, rate, data.updated);
    store.savePair({ from, to });
    if (saveToHistory) {
      store.addHistory({ amount: parsed.value, from, to, result, time: Date.now() });
      ui.renderHistory(store.getHistory());
    }
  } catch (error) {
    ui.showApiError(errorMessage(error));
  } finally {
    ui.setLoading(false);
  }
}

// ---------- График (демо-данные + реальный сегодняшний курс) ----------
const demo = {
  USD: [86.71, 86.85, 86.98, 87.02, 87.15, 87.28],
  EUR: [100.9, 101.2, 101.0, 101.4, 101.6, 101.5],
  KZT: [0.171, 0.172, 0.172, 0.173, 0.173, 0.173]
};
const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
let chartCur = 'USD';

async function drawChart(cur) {
  chartCur = cur;
  document.querySelectorAll('#pairTabs .chip').forEach((b) => b.classList.toggle('is-active', b.dataset.cur === cur));
  try {
    const data = await getRates(cur);
    const today = data.rates.KGS;
    const values = [...demo[cur], today];
    const change = ((today / values[5] - 1) * 100).toFixed(1);
    $('chartValue').textContent = `${formatNumber(today, 2)} KGS  (${change >= 0 ? '+' : ''}${change}%)`;
    $('chartCaption').textContent = `за 1 ${cur} · сегодня`;
    ui.renderBars(values, days);
  } catch (error) {
    $('chartValue').textContent = errorMessage(error);
  }
}

// ---------- Заметки ----------
async function drawNotes() {
  const rates = {};
  try {
    const data = await getRates('KGS');
    CURRENCIES.forEach((c) => { rates[c] = 1 / data.rates[c]; }); // 1 единица валюты в сомах
  } catch (error) { /* вместо суммы покажем «…» */ }
  ui.renderNotes(store.getNotes(), rates, (i) => {
    const notes = store.getNotes();
    notes.splice(i, 1);
    store.saveNotes(notes);
    drawNotes();
  });
}

// ---------- Запуск ----------
function init() {
  ui.showGreeting();
  ui.applyTheme(store.getTheme());
  ui.fillSelect($('from'), pair.from);
  ui.fillSelect($('to'), pair.to);
  ui.fillSelect($('noteCur'), 'USD');

  [100, 500, 1000, 5000].forEach((n) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = formatNumber(n);
    b.addEventListener('click', () => { $('amount').value = n; doConvert(); });
    $('quick').append(b);
  });
  ['USD', 'EUR', 'KZT'].forEach((c) => {
    const b = document.createElement('button');
    b.className = 'chip'; b.dataset.cur = c; b.textContent = `${c} / KGS`;
    b.addEventListener('click', () => drawChart(c));
    $('pairTabs').append(b);
  });

  $('form').addEventListener('submit', (e) => { e.preventDefault(); doConvert(true); });
  $('amount').addEventListener('input', () => doConvert());
  $('from').addEventListener('change', () => doConvert());
  $('to').addEventListener('change', () => doConvert());
  $('swap').addEventListener('click', () => {
    const tmp = $('from').value;
    $('from').value = $('to').value;
    $('to').value = tmp;
    doConvert();
  });
  $('retry').addEventListener('click', () => doConvert());
  $('clearHistory').addEventListener('click', () => { store.clearHistory(); ui.renderHistory([]); });

  $('noteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = $('noteTitle').value.trim();
    const amount = parseAmount($('noteAmount').value);
    if (!title) { $('noteError').textContent = 'Введите название'; return; }
    if (amount.error || amount.value === 0) { $('noteError').textContent = amount.error || 'Сумма должна быть больше 0'; return; }
    $('noteError').textContent = '';
    const notes = store.getNotes();
    notes.unshift({ title, amount: amount.value, currency: $('noteCur').value });
    store.saveNotes(notes);
    e.target.reset();
    drawNotes();
  });

  document.querySelectorAll('.tab').forEach((tab) => tab.addEventListener('click', () => {
    ui.showView(tab.dataset.view);
    $('nav').classList.remove('open');
    $('burger').setAttribute('aria-expanded', 'false');
    if (tab.dataset.view === 'chart') { drawChart(chartCur); drawNotes(); }
  }));
  $('burger').addEventListener('click', () => {
    const open = $('nav').classList.toggle('open');
    $('burger').setAttribute('aria-expanded', String(open));
  });
  $('themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    ui.applyTheme(next);
    store.saveTheme(next);
  });
  window.addEventListener('scroll', () => { $('toTop').hidden = window.scrollY < 300; });
  $('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('online', () => doConvert());

  ui.renderHistory(store.getHistory());
  doConvert();
}
init();
