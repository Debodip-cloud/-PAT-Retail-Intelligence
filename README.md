# PAT Retail Intelligence | PARTHA Analytics & Technology

End-to-end business intelligence portfolio solution using Microsoft AdventureWorks2025 sample data, SQL Server 2025, Power Query, a star schema, DAX and Power BI enhanced report definitions.

## Open the project
1. Extract the entire ZIP into a short local Windows path, e.g. C:\\PAT\\RetailBI. Keep the .Report and .SemanticModel folders next to the .pbip.
2. Start your existing SQL Server instance (DESKTOP-PGRRLES). Verify PAT_RetailDW is ONLINE. Run your existing Master Retail ETL procedure if source records have changed. Do not recreate the database.
3. Double-click PAT_Retail_Intelligence.pbip using your current Power BI Desktop installation.
4. Refresh. If prompted choose Windows authentication for DESKTOP-PGRRLES. Use your existing trusted local connection settings. Do not expose SQL Server to the internet. The project contains neither the imported data cache nor credentials.
5. Compare totals against the validation query below and review all six main report pages and test the two drillthrough pages and tooltip page; check chart rendering, slicers and interactions. Save As Power BI Desktop (.pbix) if desired. Retain the PBIP version for version control. Use the original project as your backup.

The existing SQL Power Query source is retained in all five imported partitions. For another machine, change the server/database via Data source settings or Transform data > Advanced Editor for each imported query. The calculated measures table does not use SQL.

## Report pages
- Executive overview: six headline KPIs, monthly sales, product mix, geographic profit and channel economics.
- Sales performance: revenue, volume, order value, prior-period trends, territory and monthly detail.
- Product profitability: category/subcategory comparisons and sortable product-level margin details.
- Customer analytics: distinct purchasing customers, repeat purchasers and segment economics. Individual names are not plotted.
- Financial performance: sales, discounts, reporting cost, profit and margin (sales-level financial analysis, not a complete income statement).
- Data quality: historical/estimated/missing costs, exposure and value reconciliation.

Use the navigation buttons at the top of each page or native report tabs. The active section is highlighted in teal. In Desktop editing mode, Ctrl+click buttons to activate them. Filters are local to each report page; the Clear slicers button clears slicer selections on that page (not arbitrary filter-pane filters). Visual cross-filtering uses Power BI defaults. The report uses native visuals and has no custom visual dependency.

### Advanced interactions
- Executive overview: Revenue trend and Profit trend buttons apply two display-only bookmarks. Each replaces the same chart without modifying existing slicer selections.
- Product profitability: select a product row in the detail table, then use the Open product detail button or right-click the row and select Drillthrough > Product detail. The page keeps the selected product context. Use Back to previous page to return.
- Sales performance: select a territory bar, then Open territory detail or right-click and select Drillthrough > Territory detail. Use Back to previous page to return.
- Hover a data point in the revenue, profit, territory, product or customer charts to see a contextual performance tooltip. It displays revenue, gross profit, margin and orders. Data quality charts retain normal tooltips.
- The detail and tooltip pages are hidden from the normal report navigation; six main pages are visible.

### Demonstration security
The semantic model includes three static row-level security roles on DimTerritory[TerritoryGroup]: Europe Analyst, North America Analyst and Pacific Analyst. Test with Modeling > View as, checking the region is correctly restricted and fact measures respect the selected territory. These roles have no assigned users and do not implement a production authorization policy. A service administrator must assign and verify the appropriate users after publication; sample public reports must never rely on RLS to protect confidential information. CustomerName and technical key fields are hidden from normal authoring, which is not security.

## Metric assumptions
- Order grain: one sales order line. Order counts use DISTINCTCOUNT(SalesOrderID); unit counts sum OrderQuantity.
- Revenue = NetSales after discounts, excluding tax and freight. No currency symbol is asserted because the reporting currency was not established in the supplied model.
- Gross profit and cost use ReportingGrossProfit and ReportingTotalCost, including the previously estimated standard costs.
- Repeat customer = more than one distinct order in the selected filter context, not lifetime retention.
- YoY compares selected dates to dates shifted back 12 months and is shown when a single calendar year is selected. MoM is shown for a single month. Prior measures return blank if the shifted period begins before the first observed sale. Full-year comparisons including incomplete 2022 or 2025 should be interpreted as partial comparable periods. EDATE maps leap-day shifts to the last valid day of the target month. YTD anchors to the latest sale in the selected context.
- Cost-quality counts reflect warehouse labels. Differences near zero reflect numeric precision; not audited financial statements.

## Validation
In Power BI Desktop select DAX query view and run:
```dax
EVALUATE
ROW(
    "Revenue", [Total Revenue],
    "Gross Profit", [Total Gross Profit],
    "Margin", [Gross Profit Margin %],
    "Orders", [Total Orders],
    "Lines", [Order Lines],
    "Units", [Total Units Sold],
    "AOV", [Average Order Value],
    "Historical", [Historical Cost Lines],
    "Estimated", [Estimated Cost Lines],
    "Missing", [Missing Cost Lines],
    "Revenue Check", [Revenue Reconciliation],
    "Profit Check", [Profit Reconciliation]
)
```
Expected from the earlier baseline (unfiltered; source snapshot unchanged): revenue 109,846,381.40; profit 12,557,780.60; margin 11.43%; orders 31,465; lines 121,317; units 274,914; AOV 3,491.07; historical 121,253; estimated 64; missing 0. Reconciliation differences should be close to zero.

SQL cross-check in SSMS:
```sql
USE PAT_RetailDW;
SELECT COUNT(*) AS OrderLines, COUNT(DISTINCT SalesOrderID) AS Orders,
       SUM(OrderQuantity) AS Units, SUM(NetSales) AS Revenue,
       SUM(ReportingTotalCost) AS ReportingCost,
       SUM(ReportingGrossProfit) AS GrossProfit,
       SUM(GrossSales)-SUM(DiscountAmount)-SUM(NetSales) AS RevenueCheck,
       SUM(NetSales)-SUM(ReportingTotalCost)-SUM(ReportingGrossProfit) AS ProfitCheck
FROM dbo.FactSales;
SELECT CostQuality, COUNT(*) AS Lines FROM dbo.FactSales GROUP BY CostQuality;
```

## Portfolio deployment
Keep PBIP definitions in Git, not .pbi caches, credentials or imported data files. For a public demo, share only sample/sanitized data and verify that your source is authorized for public access. A local SQL connection alone cannot serve a public live report; hosting and refresh require a supported Power BI service configuration. A recording or screenshots are alternate portfolio assets.

## Release notes
Preserved 4 active fact-to-dimension relationships and existing import queries, with the unused navigation column removed from DimProduct. Added DAX measure folders, calendar month label/sort, corrected number and percentage formats, hid technical keys, and replaced the scratch page with six main report pages, plus two hidden drillthrough pages and one hidden tooltip page. Added native navigation and clear-slicer buttons, two bookmarks, and three demo RLS roles. No new SQL database objects are needed.

The project was built by editing the exported definitions, not by running Power BI Desktop. Local refresh, DAX execution, visual rendering and final acceptance must be performed on your Windows machine.

## Acceptance checklist (perform once on your laptop)
- [ ] Open PBIP and refresh all five SQL partitions.
- [ ] Run the DAX baseline query and SQL reconciliation; verify all expected metrics.
- [ ] Review all six main pages, checking for label truncation, chart axes, card units and date sort.
- [ ] Test each navigation link and Clear slicers action.
- [ ] On Executive overview, select a category then switch Revenue trend / Profit trend; verify the selection persists and exactly one trend chart is visible.
- [ ] Drill through from a product row and territory bar; verify context, detail totals and Back.
- [ ] Hover a chart and check the context-sensitive tooltip.
- [ ] Test each demo role using View as and exit role simulation before saving.
- [ ] Save As .pbix, retaining the version-controlled PBIP source.

Static checks performed on the authored definitions: all visual/page/bookmark JSON schema checks, visual reference and page/visual/bookmark linkage checks, position/boundary checks (one intentional hidden chart overlap), SQL connection and original relationship integrity. Power BI Desktop runtime rendering, refresh, RLS evaluation and DAX execution remain unverified here.
