// Логика конвертации (без работы с DOM)
export const CURRENCIES = ['KGS', 'USD', 'EUR', 'RUB', 'KZT', 'CNY', 'GBP', 'TRY', 'JPY', 'CHF', 'AED'];

export function parseAmount(text) {
  const clean = String(text).replace(/\s/g, '').replace(',', '.');
  if (clean === '') return { error: 'Введите сумму' };
  const value = Number(clean);
  if (Number.isNaN(value)) return { error: 'Введите число' };
  if (value < 0) return { error: 'Сумма не может быть отрицательной' };
  return { value };
}

export function convert(amount, rate) {
  return amount * rate;
}

export function formatNumber(n, digits = 2) {
  return n.toLocaleString('ru-RU', { maximumFractionDigits: digits });
}
