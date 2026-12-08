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

## Explicit non-authority
- No merge of legacy PR #103
- No production domain cutover
- No Vercel project creation/reconnect in this port
- No deletion of legacy deployment

## Narrative docs
Pre-existing `kynlet-public` docs/assets remain authoritative for public narrative collateral, including `docs/company/website-overview/KYNLET_WEBSITE_OVERVIEW.pdf`.
