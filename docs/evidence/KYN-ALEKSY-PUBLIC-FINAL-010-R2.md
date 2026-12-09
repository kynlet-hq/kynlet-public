# KYN-ALEKSY-PUBLIC-FINAL-010-R2 — release evidence

RESULT_TOKEN: `KYN_ALEKSY_PUBLIC_FINAL_010_R2`  
CLOSEOUT_TOKEN: `KYN_ALEKSY_PUBLIC_CLOSEOUT_011`  
Date (UTC): 2026-12-09

## Canonical release

| Field | Value |
| --- | --- |
| Repository | `kynlet-hq/kynlet-public` |
| Branch | `main` |
| SHA | `41026bcc0a7059c2a80510106bbf80250d996dbc` |
| PR #7 | MERGED `eb40f2e93916928445c91dc2aedd99738c47f747` |
| PR #7 native review | `6251120461` |
| PR #8 reviewed head | `af0d520940419949e7df3091189b8460a1b12b3b` |
| PR #8 | MERGED `41026bcc0a7059c2a80510106bbf80250d996dbc` |
| PR #8 native review | `6252823910` |
| Vercel team | `project-aegis` |
| Vercel project | `aegis-frontend` |
| Project ID | `prj_ovQ9X6FwwXmSEkDfovMWvEPKEJrG` |
| Final preview | `dpl_ApSWU7ueVeMq5zotkfzn8EPSSS5P` @ `41026bcc…` |
| Production | `dpl_EHgXEHLXLgb9bnZ67pKwrGtMF3ne` @ `41026bcc…` |
| Rollback preserved | `dpl_CUrvcNXX5LbXx2SXNDHvXBYzhkPz` @ `4ec03fe…` READY |

## Dual-founder authority

- Joanna FINAL-009 A–J APPROVE (incl. transitional Vercel B + privacy E)
- Joanna native APPROVE + merge #7 and #8
- Aleksy FINAL-010-R2 production reconnect/promote execution
- No duplicate founder approvals requested in closeout

## Git reconnection

- FROM: `gpapai-labs/aegis-frontend`
- TO: `kynlet-hq/kynlet-public` @ `main`
- Method: Vercel dashboard Git settings
- Deploy hooks: none present
- Legacy GitHub deploy dependency retired **before** mailbox confirmation; rollback deployment retained

## Claude release review (production gate)

- Model: `claude-opus-4-6`
- Message ID: `msg_011ChqM5H8YZGK2cWtL4ZK5q`
- Reviewed SHA: `41026bcc0a7059c2a80510106bbf80250d996dbc`
- Verdict: `PASS_WITH_CONDITIONS`
- Production deploy ready: YES

## Production contact synthetics

| Kind | HTTP | Resend ID | Subject | Provider status | Submitted (UTC) |
| --- | --- | --- | --- | --- | --- |
| validation | 200 `{ok:true}` | `01a258a0-cd43-7899-81e1-67dc3bd2a54c` | Kynlet conversation request — FINAL010R2 Prod Validation | Delivered | 2026-12-09T02:27:42.998Z |
| waitlist | 200 `{ok:true}` | `01a258a0-d734-7a28-8317-e077c5e655c8` | Kynlet waitlist signup | Delivered | 2026-12-09T02:27:45.567Z |

Duplicate: validation re-POST → `200 {ok:true,duplicate:true}`  
Fail-closed origin gate: evil Origin → `403 Forbidden origin.`  
Reply-To: verified as the submitting synthetic address for each kind (values not reproduced here).

### Founder mailbox attestation

- Date: 2026-12-09
- Actor: Aleksy
- Recipient: `hello@kynlet.com`
- Validation email: **RECEIVED** (Resend ID `01a258a0-cd43-7899-81e1-67dc3bd2a54c`)
- Waitlist email: **RECEIVED** (Resend ID `01a258a0-d734-7a28-8317-e077c5e655c8`)
- Linear: PRO-773 → **Done** (closure recorded by ChatGPT; not duplicated)

## PDF / video / graph

- PDF `/resources/website-overview.pdf` SHA256 `40ecd922e55989fdb9bd5b362b66ee393f721ab07f4c85296dc4e630fc04ce4b` MATCH
- Video `/videos/kynlet-homepage-walkthrough.mp4` HTTP 206
- Animated propagation graph present in production HTML
- Domains unchanged; apex/AU → `www.kynlet.com` 308; HTTPS OK

## Security and accessibility conditions (accepted, not remediated)

Documented at release; **not** represented as fixed:

- npm audit (release tip): Next 15.5.29 pulls nested `postcss@8.4.31` — GHSA-qx2v-qp2m-jg93, GHSA-6g55-p6wh-862q, GHSA-fxqj-rqcc-2cmp, GHSA-r28c-9q8g-f849 (high). Fix path offers Next 16 (breaking); not applied.
- Dev-only: vitest/tinypool/glob advisories (moderate/critical in audit) — not production runtime path.
- Aikido path scan on release changes: no issues reported.
- Accessibility: `eslint-plugin-jsx-a11y` lint PASS; formal axe suite residual contrast accepted under Claude PASS_WITH_CONDITIONS.

## Legacy retirement

- Legacy PR #103 closed **unmerged**
- Legacy GitHub connection disconnected prior to mailbox attestation
- Vercel project retained; rollback retained
- Historical submission count: **UNKNOWN**
- Historical application-level recovery: **unavailable**

## Linear disposition (closeout)

- PRO-773: **Done** — incident CLOSED after founder mailbox attestation
- PRO-618: website repository separation **COMPLETE**; issue remains In Progress for wider PRO-611 F criteria
- PRO-77: **Done**
- PRO-774: Backlog / **DEFERRED** (no Azure hosting)
- Follow-ups (Backlog, not remediated): PRO-778 (Next/postcss audit), PRO-779 (axe contrast), PRO-780 (contact regression + alerting)

## Production acceptance

- Website repository separation: COMPLETE
- Production acceptance: PASS
- Contact incident: CLOSED
- Production redeploy in closeout: **NOT PERFORMED** (baseline unchanged)
