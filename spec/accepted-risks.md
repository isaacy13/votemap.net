# Known accepted risks

Decided. Not open. Not later work.

Solved (v0 only): [requirements.md](./requirements.md). Open questions: [open.md](./open.md). Later (not solved, unfinished): [later.md](./later.md).

| | |
| --- | --- |
| Street address | v0 does not verify that a shop controls its street address. The address stays shown unverified. An address is not a link and does not by itself disqualify a shop. An address-only shop has zero verified links, so it cannot be paid as a shop. Accepted. |
| 60-day stale bind | After a check, the bind stays verified until the next check even if they remove the string or sell the account. Pay still goes to the wallet on that bind. The daily job does not re-fetch early. Accepted, not open. Applies to bio binds and to the website check. |
| Shop URL fetch | The fetcher checks that host’s DNS TXT record and `/.well-known/votemap.txt` when they save it and again when the 60 days are up. The shop only learns whether the votemap tag was there. A URL whose host is or resolves to a non-public address is rejected and never fetched ([requirements](./requirements.md) item 6). Accepted, not open. Until 2026-10-19 this row accepted fetching addresses only the signer could reach; that was a server-side request forgery hole and is no longer accepted. |
| Vault bug | The PotVault holds real money and cannot be patched. Bounded by a required outside audit, no admin key to steal, and bytecode caps per deposit, per wallet, and in total; a $25,000 launch vault runs before the $250,000 one, from the same audited code. Higher caps are a new deployment of that code; a code change needs a new audit. Accepted (2026-10-23, caps 2026-12-22). |
| Circle freeze | Circle can freeze the vault’s USDC address, which would freeze every deposit, refunds included, until Circle lifts it. No contract design prevents it. Bounded by the vault cap and the stop rule. Accepted (2026-12-22). |
| Stray USDC | USDC sent straight to the vault outside a deposit is stuck forever. There is no sweep, so VoteMap has no path to take money out of the vault. The app warns against it. Accepted (2026-12-22). |
| Locked until expiry | If VoteMap’s signer is down or gone, locked money cannot be paid out and waits for the expiry the pledger chose (at most 365 days), then refunds with no VoteMap involved. A pledger who loses their wallet keys loses the refund too, as with any wallet. Accepted (2026-10-23). |
| Friend pays | A pledger can pay a friend, who hands the money back in cash or through other wallets. No design that lets each pledger pick the payee can stop this. Bounded: a pay counts half in expected payout until its payee has 3 other payers; a record vouches only at the scale it was earned; payee age, payer count, and “no claim” show on every pay; on-chain returns to linked wallets count nowhere. Locking does not change this: the vault releases to whichever payee the pledger picks. Two KYC’d people with 4 accounts between them beat it. Accepted (2026-10-22). Since 2026-12-22 self pays through a person’s own second account (at most 3 money accounts per person, [requirements](./requirements.md) item 5) are in this row too: such an account is indistinguishable from a friend. |
| OFAC lag | VoteMap does not re-run the sanctions list. A delay on Coinbase’s side is accepted. VoteMap still must not knowingly pay a sanctioned person. |

Website verification is solved v0 in [requirements](./requirements.md), not an accepted skip: a website is verified only when the site’s DNS TXT record or `/.well-known/votemap.txt` has `votemap/@handle` or `votemap.net/handle`. A shop with any unverified link cannot receive a bounty. That is solved v0 in requirements, not in [open.md](./open.md).
