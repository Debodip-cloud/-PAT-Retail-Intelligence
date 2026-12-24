# Portfolio case study | PAT Retail Intelligence

## Business problem
A fictional bicycle and accessories retailer needs an integrated view of sales, profitability, customer behaviour, geographical performance and the reliability of standard-cost estimates.

## Solution architecture
AdventureWorks2025 (transactional source) → SQL Server ETL (warehouse dimensions, facts, audit and reconciliation) → PAT_RetailDW → Import/Power Query → star schema → DAX semantic model → Power BI reports.

## Developer contribution
- Built a SQL Server star-schema warehouse at individual order-line grain with date, product, customer and territory dimensions.
- Implemented stored-procedure ETL, master orchestration, audit logging and source-to-target financial reconciliation in the local warehouse.
- Investigated 64 missing historical-cost records and introduced explicitly labelled estimated costs using historical unit cost.
- Benchmarked a date/territory index: observed logical reads fell from 2,027 to 145 (92.8%); elapsed time figures are affected by cache, so not claimed as a guaranteed production speedup.
- Built a Power BI project with reusable explicit measures, date analysis, data quality monitoring, contextual drillthrough and tooltips, bookmarks, slicers and demonstration regional security.
- Used PBIP/TMDL/PBIR source definitions to enable reproducible version control.

## Baseline results (sample dataset, not real client financials)
121,317 order lines · 31,465 orders · 274,914 units · 109.85M net revenue · 12.56M reporting gross profit · 11.43% gross margin · 64 estimated cost lines. Currency is not asserted without source verification.

## Suggested recruiter demonstration (silent video)
1. Show Executive Overview and the revenue/profit trend toggle.
2. Filter by country and category, demonstrate context-sensitive cards and clear slicers.
3. Select a product and drill through; show margin and channel details.
4. Show customer segmentation and financial trends.
5. Show data quality reconciliations and an example regional role.
6. Show semantic model relationships, example DAX and SQL ETL audit results.

Only present functionality after local acceptance testing. Include a link to the report demo or screen recording, source repository and methodology; do not publish server details, credentials or unapproved customer data. The source is AdventureWorks sample data and not a commissioned client deployment.
