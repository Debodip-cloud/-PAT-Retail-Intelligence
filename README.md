# PAT Retail Intelligence — public web report

An interactive browser-based recreation of the PAT Retail Intelligence Power BI report, using the actual AdventureWorks 2025 sample warehouse export. No external libraries, server, credentials or subscription required. All calculations run in the browser.

## Publish using GitHub Pages
1. Extract this ZIP. Upload **index.html, styles.css, app.js and data.js** to the root of your repository: https://github.com/Debodip-cloud/-PAT-Retail-Intelligence
2. Commit the files to the main branch.
3. Open Settings → Pages. Select Deploy from a branch, main, /(root), then Save.
4. When the GitHub Pages deployment completes, visit https://debodip-cloud.github.io/-PAT-Retail-Intelligence/
5. Only publish this dataset if you are authorised to share the complete sample export publicly. Visitors can retrieve the browser dataset.

## Features
- Six report pages and two detail views, page-specific filters, interactive monthly charts and category/territory bars, contextual performance tooltips, trend toggle, sortable and searchable tables, CSV summary downloads and responsive layouts.
- Dashboard data: 121,317 sales lines; 31,465 distinct orders; 19,119 distinct purchasing customers; 274,914 units; 109,846,381.40 revenue; 12,557,780.60 reporting gross profit; 11.43% gross margin; 121,253 historical and 64 estimated cost lines, 0 missing.
- Distinct orders and customers calculated by anonymised integer identifiers. Names and original customer and order IDs omitted. The data is still the original sample transactional data, not synthetic.
- Prior period logic shifts eligible calendar days by twelve months (or one month for MoM), clipped to global date range, and returns unavailable if shifted days predate the source. Unlike Power BI, filters use single-select dropdowns and chart clicks set page filters. Product and territory detail pages retain current filter context. Some charts use bars or lines instead of the original Power BI visual types.
- No currency is asserted in the underlying reporting model. Gross sales exclude tax and freight, and revenue is net of discounts. Reporting costs include estimates.
- Not a native Power BI host; no DAX engine, service RLS, automated refresh or live SQL connection. To refresh, export the 22-column SQL result in the original column order and rerun `python prepare_data.py path/to/export.csv` (the row-count assertion is for the validated snapshot; update it intentionally if refreshing). Use private hosting for real customer/business data.
- JavaScript syntax and programmatic render/filter/detail tests passed. Browser runtime screenshot validation was not possible in the build environment; verify layout and interactions after deploying.

## Local preview
Open index.html in Chrome or Edge, or serve the folder via `python -m http.server 8000`, then open http://localhost:8000.
