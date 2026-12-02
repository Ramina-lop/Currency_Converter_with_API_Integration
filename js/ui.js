// Работа с DOM
import { CURRENCIES, formatNumber } from './converter.js';

export const $ = (id) => document.getElementById(id);

export function fillSelect(select, value) {
  CURRENCIES.forEach((code) => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = code;
    select.append(option);
  });
  select.value = value;
}

export function showGreeting() {
  const hour = new Date().getHours();
  let text = 'Добрый вечер';
  if (hour < 12) text = 'Доброе утро';
  else if (hour < 18) text = 'Добрый день';
  $('greeting').textContent = `${text}! Какую валюту посчитаем сегодня?`;
}

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('themeBtn').textContent = theme === 'dark' ? '☀️' : '🌙';
}

export function showView(name) {
  document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== name; });
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('is-active', t.dataset.view === name));
}

export function setLoading(on) { $('loader').hidden = !on; }

export function showApiError(text) {
  $('apiErrorText').textContent = text;
  $('apiError').hidden = !text;
}

export function renderResult(amount, from, to, result, rate, updated) {
  $('resultValue').textContent = formatNumber(result);
  $('resultCur').textContent = to;
  $('resultFor').textContent = `за ${formatNumber(amount)} ${from}`;
  $('rateText').textContent = rate >= 1
    ? `1 ${from} = ${formatNumber(rate, 4)} ${to}`
    : `1 ${to} = ${formatNumber(1 / rate, 2)} ${from}`;
  $('updated').textContent = `Обновлено: ${new Date(updated).toLocaleString('ru-RU')}`;
}

export function renderHistory(list) {
  const ul = $('history');
  ul.textContent = '';
  if (list.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'История пуста';
    ul.append(li);
    return;
  }
  list.forEach((item) => {
    const li = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = `${formatNumber(item.amount)} ${item.from} → ${formatNumber(item.result)} ${item.to}`;
    const time = document.createElement('time');
    time.textContent = new Date(item.time).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' });
    li.append(text, time);
    ul.append(li);
  });
}

export function renderBars(values, labels) {
  const box = $('bars');
  box.textContent = '';
  const min = Math.min(...values) * 0.995;
  const max = Math.max(...values);
  values.forEach((v, i) => {
    const col = document.createElement('div');
    col.className = 'bar';
    const num = document.createElement('span');
    num.textContent = formatNumber(v);
    const bar = document.createElement('i');
    bar.style.height = 20 + ((v - min) / (max - min)) * 70 + '%';
    const day = document.createElement('span');
    day.textContent = labels[i];
    col.append(num, bar, day);
    box.append(col);
  });
}

export function renderNotes(notes, rateToKgs, onDelete) {
  const ul = $('notes');
  ul.textContent = '';
  $('notesCount').textContent = `СОХРАНЕНО · ${notes.length}`;
  notes.forEach((note, index) => {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = note.title;
    const sum = document.createElement('span');
    const kgs = rateToKgs[note.currency] ? formatNumber(note.amount * rateToKgs[note.currency], 0) : '…';
    sum.textContent = `${formatNumber(note.amount)} ${note.currency} ≈ ${kgs} KGS`;
    info.append(title, sum);
    const del = document.createElement('button');
    del.textContent = '✕';
    del.setAttribute('aria-label', 'Удалить заметку ' + note.title);
    del.addEventListener('click', () => onDelete(index));
    li.append(info, del);
    ul.append(li);
  });
}
