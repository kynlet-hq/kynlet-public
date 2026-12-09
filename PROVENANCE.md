# kynlet-public provenance (website application)

## Ancestry
- SOURCE_REPOSITORY: gpapai-labs/aegis-frontend
- SOURCE_PATH: apps/kynlet-product
- SOURCE_BRANCH: fix/kynlet-contact-form-delivery
- LEGACY_PR: https://github.com/gpapai-labs/aegis-frontend/pull/103
- LEGACY_SHA: e69596d68f9649544920b415667f7f4a99984f26
- PORT_PROMPT: KYN-PUBLIC-CONTACT-003
- LINEAR: PRO-773

## Method
Content port of the marketing Next.js application into `kynlet-hq/kynlet-public` (deployable repo root), preserving contact-form remediation. Not a git filter-repo history extraction.

## Material adaptations
- Removed `@aegis/ui` workspace dependency; vendored `KynletLogo` into `src/components/brand/kynlet-logo.tsx`
- Package name `@kynlet/public-website`
- Preserved existing public narrative docs (`docs/`, `assets/`, LICENSE)
- Resend via HTTPS fetch (no `resend` npm SDK); Upstash via Redis REST pipeline when configured

## Explicit non-authority (port era — superseded by FINAL-010-R2)
- No merge of legacy PR #103 (later closed unmerged)
- Port session did not perform production cutover

## Production cutover (KYN-ALEKSY-PUBLIC-FINAL-010-R2)
- Existing Vercel retained: team `project-aegis` / project `aegis-frontend` / `prj_ovQ9X6FwwXmSEkDfovMWvEPKEJrG`
- Git reconnect: `gpapai-labs/aegis-frontend` → `kynlet-hq/kynlet-public` @ `main`
- Canonical SHA: `41026bcc0a7059c2a80510106bbf80250d996dbc`
- Production deployment: `dpl_EHgXEHLXLgb9bnZ67pKwrGtMF3ne`
- Domains unchanged: `www.kynlet.com`, `kynlet.com`, `kynlet.com.au`, `www.kynlet.com.au`
- Rollback preserved: `dpl_CUrvcNXX5LbXx2SXNDHvXBYzhkPz`
- Legacy PR #103: closed unmerged (triggers retired before mailbox attestation)
- Azure hosting: PRO-774 DEFERRED
- Evidence: `docs/evidence/KYN-ALEKSY-PUBLIC-FINAL-010-R2.md`

## Incident closeout (KYN-ALEKSY-PUBLIC-CLOSEOUT-011)
- Founder Aleksy confirmed 2026-12-09: validation + waitlist emails RECEIVED at `hello@kynlet.com`
- Resend IDs: `01a258a0-cd43-7899-81e1-67dc3bd2a54c` / `01a258a0-d734-7a28-8317-e077c5e655c8`
- PRO-773: Done (incident CLOSED)
- Website repository separation: COMPLETE
- Production acceptance: PASS
- Production redeploy: not performed in closeout

## Narrative docs
Pre-existing `kynlet-public` docs/assets remain authoritative for public narrative collateral, including `docs/company/website-overview/KYNLET_WEBSITE_OVERVIEW.pdf`.
