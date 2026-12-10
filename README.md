# LeadPredictor

A small sales-funnel calculator. Enter the revenue you want to reach and your average order value, set the response rates, and LeadPredictor shows how many **customers**, **leads** and **prospects** you need, plus a month-by-month plan for the campaign.

## Formulas

| # | Result | Formula |
|---|--------|---------|
| 01 | Customers | `Total Revenue / Avg. Order Value` |
| 02 | Leads | `Customers * 100 / Lead Response Rate` |
| 03 | Prospects | `Leads * 100 / Prospect Response Rate` |

Results are rounded up to whole people. The chart spreads the totals evenly over the campaign months (cumulative).

Example: revenue 10 000, order value 1 000, lead rate 40 %, prospect rate 20 % → **10** customers, **25** leads, **125** prospects.

## Features

- English / Bulgarian interface
- USD, EUR and GBP currency symbols
- Campaign start / end dates drive the number of months in the chart
- Hover a bar to see the monthly numbers
- No build step, no dependencies – plain HTML, CSS and JavaScript

## Project structure

```
index.html        markup
css/styles.css    styles
js/calculator.js  funnel formulas
js/chart.js       SVG bar chart
js/i18n.js        translations and currencies
js/app.js         wires inputs to the UI
netlify.toml      Netlify configuration
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

The site is deployed on Netlify as a static site (publish directory: the repository root).
