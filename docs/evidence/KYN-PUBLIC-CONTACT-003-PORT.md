# KYN-PUBLIC-CONTACT-003 — website + contact port

## Classification
Website source migration was incomplete: `kynlet-hq/kynlet-public` held narrative docs only; live `www.kynlet.com` continued to deploy from `gpapai-labs/aegis-frontend` (`apps/kynlet-product`) via Vercel project `project-aegis/aegis-frontend`.

## Port contents
- Full marketing Next.js app at repository root
- Contact remediation equivalent to legacy PR #103 / SHA `e69596d68f9649544920b415667f7f4a99984f26`
- Forms: ValidationSessionForm, WaitlistForm → `POST /api/contact`

## Legacy disposition
- Keep `gpapai-labs/aegis-frontend#103` **unmerged**
- Supersede with this canonical PR once accepted
- Do not deploy new releases from `aegis-frontend` for the public website after cutover authority

## Out of scope here
- Hero “Download overview” CTA (separate PR)
- Production Vercel reconnect / domain cutover
- Upstash provisioning (founder decision)
- Live mailbox verification
