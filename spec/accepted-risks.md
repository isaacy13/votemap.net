# Known accepted risks

Decided. Not open. Not later work.

Solved (v0 only): [requirements.md](./requirements.md). Open questions: [open.md](./open.md). Later (not solved, unfinished): [later.md](./later.md).

| | |
| --- | --- |
| Street address | v0 does not verify that a shop controls its street address. The address stays shown unverified. An address is not a link and does not by itself disqualify a shop. An address-only shop has zero verified links, so it cannot be paid as a shop. Accepted. |
| 60-day stale bind | After a check, the bind stays verified until the next check even if they remove the string or sell the account. Pay still goes to the wallet on that bind. The daily job does not re-fetch early. Accepted, not open. Applies to bio binds and to the website check. |
| Shop URL fetch | The fetcher checks that host’s DNS TXT record and `/.well-known/votemap.txt` when they save it and again when the 60 days are up. The shop only learns whether the votemap tag was there. A URL whose host is or resolves to a non-public address is rejected and never fetched ([requirements](./requirements.md) item 6). Accepted, not open. Until 2026-10-19 this row accepted fetching addresses only the signer could reach; that was a server-side request forgery hole and is no longer accepted. |
| Vault bug | The PotVault holds real money and cannot be patched. Bounded by a required outside audit, no admin key to steal, and bytecode caps of $5,000 per deposit and $250,000 in total; higher caps need a new audited vault. Accepted (2026-10-23). |
| Locked until expiry | If VoteMap’s signer is down or gone, locked money cannot be paid out and waits for the expiry the pledger chose (at most 365 days), then refunds with no VoteMap involved. A pledger who loses their wallet keys loses the refund too, as with any wallet. Accepted (2026-10-23). |
| Friend pays | A pledger can pay a friend, who hands the money back in cash or through other wallets. No design that lets each pledger pick the payee can stop this. Bounded: a pay counts half in expected payout until its payee has 3 other payers; a record vouches only at the scale it was earned; payee age, payer count, and “no claim” show on every pay; on-chain returns to linked wallets count nowhere. Locking does not change this: the vault releases to whichever payee the pledger picks. A ring of four KYC’d friends beats it. Accepted (2026-10-22). A person’s own second account is the same case (next row). |
| Several accounts per person | Nothing ties a wallet’s Coinbase badge to one Coinbase login, so one person can run up to about 3 money-path accounts at once (Coinbase badges at most 3 wallets per person), each with its own Google/Apple login and phone. No fix exists without a provider that attests a per-person id on-chain. Bounded like friend pays. Accepted (2026-12-22); replaces the 2026-10-22 Sign in with Coinbase rule. |
| Coinbase badge | Every pledge, pay, and payout needs Coinbase’s badge, and no free provider attests ID-checked residence on-chain. If Coinbase changes or ends it, new deposits and pays stop; refunds still run (they check nothing). Recovery is a new vault that reads another provider, with a new audit. Accepted (2026-12-22). |
| OFAC lag | VoteMap does not re-run the sanctions list. A delay on Coinbase’s side is accepted. VoteMap still must not knowingly pay a sanctioned person. |

Website verification is solved v0 in [requirements](./requirements.md), not an accepted skip: a website is verified only when the site’s DNS TXT record or `/.well-known/votemap.txt` has `votemap/@handle` or `votemap.net/handle`. A shop with any unverified link cannot receive a bounty. That is solved v0 in requirements, not in [open.md](./open.md).
