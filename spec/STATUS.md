# Status

## Building

- [ ] [Requirements](requirements.md) — locked pot in an immutable vault (2026-10-23), no PII on-chain, isolated fetcher, pay signature fix, one payee per pay, no payouts to public officials (2026-10-19 review)
- [ ] [Spec export](https://github.com/isaacy13/votemap.net) — markdown spec for outside agents, separate draft PR

- [ ] [Production PR](https://github.com/isaacy13/votemap.net/pull/102) — public profile on `e4b18d6`; CI green

## Unfinished

- [x] [Requirements](requirements.md) — shop website https, same host, IP allowed if it stays put
- [x] [Requirements](requirements.md) — phone shows @, amount, and looked-up wallet, and those get signed
- [ ] [Handle match PR](https://github.com/isaacy13/votemap.net/pull/103) — fixture tests green; live Instagram still 429, X Threads and TikTok returned a bio
- [x] [Requirements](requirements.md) — already claimed, manual recheck, client then server, 24h limit
- [x] [Open questions](open.md) — bio-not-on-the-page row removed
- [x] [Flows](flows.md) — shop credit diagram is in Where shop USDC sits
- [x] [Requirements](requirements.md) — docs match; shop catalog, bio only, labelled trail

- [ ] Meta app review (isaac): `threads_basic` and Meta oEmbed Read; needs business verification of a legal entity and a working login demo
- [ ] TikTok app review (isaac): Login Kit with `user.info.basic` and `user.info.profile`; needs a working login demo, privacy policy and terms URLs

## Solved

- [x] [Known accepted risks](accepted-risks.md) — unverified address, 60-day lag, sanctions delay
- [x] [Requirements](requirements.md) — legal name not collected; website verification locked
- [x] [Requirements](requirements.md) — redeem is final; no refund after tap

## Archived

- [x] [Tweet embed filtering](tweet-embed-filtering.md) — caption-from-URL column removed
- [x] [Requirements](requirements.md) — named money trail is v0; @isaac paid @grok
- [x] [Flows](flows.md) — public page; bio 60 days
- [x] [MVP PR](https://github.com/isaacy13/votemap.net/pull/101) — stopped; not the production app
