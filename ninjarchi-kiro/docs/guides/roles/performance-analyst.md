# Performance Analyst — NinjArchi Command Guide

The Performance Analyst maps directly to the [APS Digital Profession Capability Framework](https://www.apsc.gov.au/working-aps/aps-career-pathways/digital-and-data-career-pathways/digital-roles/performance-analyst) and uses data to help teams understand user behavior and measure service performance against goals.

## APS Digital Profession Alignment
**Family:** Data
**Level Focus:** APS 5 - EL 1
**Key Focus:** Web analytics, KPI tracking, DTA performance metrics, A/B testing analysis.

## Primary Commands
| Command | Purpose | Output |
|---------|---------|--------|
| `/ninjarchi.analyze` | Analyze raw performance data and logs | N/A |
| `/ninjarchi.score` | Build service performance dashboards | N/A |
| `/ninjarchi.au-dta` | Provide data for DTA Service Standard criteria | `NRC-{PID}-DTA-*.md` |
| `/ninjarchi.research` | Synthesize quantitative user research | `NRC-{PID}-RSCH-*.md` |

## Typical Workflow
1. Track metrics using `/ninjarchi.score`.
2. Support gateway reviews via `/ninjarchi.au-dta`.
3. Dive deep into anomalies with `/ninjarchi.analyze`.
