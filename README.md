# SomFlow — Currency Converter with API Integration

Frontend web application for converting currencies in real time.

## Features
- Convert between 11 currencies (USD, EUR, GBP, KGS, RUB, TRY, CNY, JPY, CHF, AED, KZT)
- Swap button, quick amounts, auto-convert on input
- Input validation (empty, text, negative values)
- Loading indicator, offline message, API error message with Retry button
- Conversion history (last 5) saved in localStorage, with Clear button
- Rate chart (demo data + real current rate) and currency notes
- Light/dark theme (saved), burger menu, scroll-to-top, greeting, responsive layout

## Technologies
HTML5, CSS3 (variables, Flexbox, Grid, media queries), Vanilla JavaScript, Fetch API, JSON, async/await, localStorage, ES Modules, Git, GitHub Pages.

## API Integration
Uses the free **ExchangeRate-API Open Access endpoint**: `GET https://open.er-api.com/v6/latest/{BASE}`.
No API key is needed. Rates update once per day, so responses are cached for 1 hour in localStorage.
Attribution is required: "Rates By Exchange Rate API" (shown in the footer). Docs: https://www.exchangerate-api.com/docs/free

Example response (shortened):
```json
{ "result": "success", "time_last_update_utc": "Wed, 02 Dec 2026 00:00:01 +0000",
  "base_code": "USD", "rates": { "USD": 1, "KGS": 87.4, "EUR": 0.86 } }
```

## Project Structure
```
index.html
css/style.css
js/main.js  api.js  converter.js  storage.js  ui.js
assets/favicon.svg
```

## Installation / How to Run
ES Modules do not work from `https://`. Use VS Code + **Live Server** extension → right click `index.html` → "Open with Live Server".

## How to Use
Enter an amount, choose two currencies, press "Конвертировать" to save the result to history.

## Deployment
GitHub → Settings → Pages → Deploy from branch `main` / root.

- GitHub Repository: `https://github.com/Ramina-lop/Currency_Converter_with_API_Integration.git`
- Live Website: `https://ramina-lop.github.io/Currency_Converter_with_API_Integration/`
- Figma: `https://www.figma.com/design/lpOmcwTidaWKT5yNZw2YrN/Untitled?node-id=0-1&t=QUH9GAE6zlmUoSh0-1`
- Presentation: `https://canva.link/1rqfvkcm0fq7u8i`

## Author
Ramina Zununova — Group SCA-25B, IT&BUSSINES College Ala-Too
