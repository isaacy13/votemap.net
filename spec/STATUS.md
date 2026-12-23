# Status

## Building

- [ ] [Requirements](requirements.md) — locked pot in an immutable vault (2026-10-23), no PII on-chain, isolated fetcher, pay signature fix, one payee per pay, no payouts to public officials (2026-10-19 review)
- [ ] [Spec export](https://github.com/isaacy13/votemap.net) — markdown spec for outside agents, separate draft PR

- [ ] [Production PR](https://github.com/isaacy13/votemap.net/pull/102) — public profile on `e4b18d6`; CI green

- [ ] Before build (2026-12-22, proposed): run every bind and snapshot read (X oEmbed, TikTok and Threads user info, and Instagram oEmbed if Meta approves it) from the production fetcher’s IP addresses for 7 days and record the success rate. A network below 95% does not launch.
- [ ] Combine the drafts and clean up the spec: [combine-plan](combine-plan.md). Counsel answers and what each one changes: [counsel-plan](counsel-plan.md).

## Unfinished

- [x] [Requirements](requirements.md) — shop website https, same host, IP allowed if it stays put
- [x] [Requirements](requirements.md) — phone shows @, amount, and looked-up wallet, and those get signed
- [ ] [Handle match PR](https://github.com/isaacy13/votemap.net/pull/103) — fixture tests green; live Instagram still 429, X Threads and TikTok returned a bio
- [x] [Requirements](requirements.md) — already claimed, manual recheck, client then server, 24h limit
- [x] [Open questions](open.md) — bio-not-on-the-page row removed
- [x] [Flows](flows.md) — shop credit diagram is in Where shop USDC sits
- [x] [Requirements](requirements.md) — docs match; shop catalog, bio only, labelled trail

## Solved

- [x] [Known accepted risks](accepted-risks.md) — unverified address, 60-day lag, sanctions delay
- [x] [Requirements](requirements.md) — legal name not collected; website verification locked
- [x] [Requirements](requirements.md) — redeem is final; no refund after tap

## Archived

- [x] [Tweet embed filtering](tweet-embed-filtering.md) — caption-from-URL column removed
- [x] [Requirements](requirements.md) — named money trail is v0; @isaac paid @grok
- [x] [Flows](flows.md) — public page; bio 60 days
- [x] [MVP PR](https://github.com/isaacy13/votemap.net/pull/101) — stopped; not the production app
