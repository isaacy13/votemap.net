# Money transmission and the locked pot

Draft (2026-12-22), not decided. Is VoteMap a money transmitter or an escrow agent because pledgers lock USDC in the PotVault? What do we change to make the answer clearly no? Not legal advice; every point ends in a question for counsel. Open item: [open.md](./open.md) "Locked pot legal review".

## The argument

- **The test.** Under federal guidance ([FIN-2019-G001 §4.2.2](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf)), a provider whose key is a required second signature on a pay is "not a money transmitter" unless it has "total independent control". The model state law ([CSBS MTMA §13.01](https://www.csbs.org/sites/default/files/2023-02/CSBS%20Money%20Transmission%20Modernization%20Act.pdf), enacted in whole or part by [31 states](https://www.csbs.org/mtma-legislative-update-april-2026)) asks whether the provider can "execute unilaterally or prevent indefinitely" a transaction.
- **VoteMap's position.** VoteMap cannot send locked money anywhere (no owner, no admin key). It can refuse to sign a pay, but it cannot block the money forever, because `refund` at expiry needs no VoteMap signature. The 365-day maximum expiry is part of the argument, so it must not be raised without counsel.
- **Load-bearing facts.** Keep all of these true, or the argument changes: no fee on pays; no yield; refund needs no VoteMap key; the vault has no function that sends USDC to VoteMap; no VoteMap key can hold USDC; expiry ≤ 365 days.
- **What does not change it.** VoteMap's daily job calling `refund` returns money to its owner, which is not a transmission to another person. Anyone can call it.
- **Enforcement mood.** In August 2025 the DOJ said it would not bring new unlicensed-transmitter charges against truly non-custodial software. That is a policy and can change. The CLARITY Act would have made it law, but it failed Senate cloture on 2026-09-15 and is stalled for 2026.

## Two contract changes (proposed)

1. **No treasury sweep.** Today the sweep is the only way USDC can leave the vault toward VoteMap. It is also the only call a VoteMap key can make to withdraw, and if the count of open deposits is ever wrong, the sweep drains pledgers. Remove it. USDC sent to the vault outside `deposit` stays stuck forever. It cannot be returned, because a plain ERC-20 transfer does not tell the vault who sent it. The vault rejects ETH, since it has no payable function. The app and site never show the vault address as a place to send money, and help text says to return money to a pledger's wallet, never to the vault. Accepted risk: [accepted-risks.md](./accepted-risks.md) "Stray USDC".
2. **Tips never touch the vault.** A tip is a plain USDC transfer from the payer's wallet to the treasury, offered on the website after a pay. It is never offered in the app (Apple 3.1.1 / 3.2.1(vii)). The vault has no `tip` field and no treasury address. No feature, ranking, or listing depends on tipping, so a tip is never payment for a pay. This assumes no fee on pays. If a fee is chosen, the vault must send it to the treasury, VoteMap then earns from each transmission, and this section must be re-argued.

After both changes, the vault moves USDC only from a pledger to a payee, or from a pledger back to the same pledger.

## If counsel objects

| Counsel objects to | Switch to | What it costs |
| --- | --- | --- |
| The signer approving each pay | **Payee register** (below). The signer stays on deposits. | No per-pay biometric. A stolen wallet key can pay locked money to any listed payee, and every listed payee is Coinbase-ID'd. No per-pay shop price check. |
| Pooling everyone's deposits in one contract | **One vault per pledger.** A factory deploys a minimal clone per wallet with the same code. The factory enforces the total cap. | One deploy per new pledger (cents on Base, sponsored if gas is sponsored). The indexer follows the factory. Plus: a cross-deposit accounting bug can't reach other pledgers, and a Circle freeze hits one clone. |
| Both | Per-pledger vaults **and** the payee register | Both rows above |
| Any VoteMap-built lock (escrow law, or the contract treated as VoteMap's agent) | Promise-only pledges (the 2026-10-19 design), or block the states that object (below) | The lock is gone, and "locked $X" becomes "pledged $X" |
| Licensing as the answer | Not viable | State licences need surety bonds, a minimum net worth, and yearly exams. A no-fee product can't carry that. |

The open.md fallback "pays need only the pledger's wallet" is **not** used. Coinbase lets one person badge three wallets, so a pledger could pay their own second wallet and unlock early.

### Payee register

- VoteMap writes each payee payout wallet to the vault once, with an opaque **group number**. Linked accounts (requirements item 10) share one group number. The deposit signature also carries the pledger's group number, and the vault stores it with the deposit.
- The vault refuses a pay to an unlisted wallet, to a wallet of the deposit's own group, or on a pot in the register's blocked-pot list. It still checks the live Coinbase badge on both wallets. VoteMap removes a payee (for example a public official found later) or blocks a pot with one register write. It approves no individual pay.
- **Tax fallback.** Each entry carries a "W-9 on file" flag. The vault refuses a pay to an unflagged payee once that group's calendar-year total would pass the threshold. VoteMap sets the threshold in the register, because it is inflation-indexed from 2027. Tax thread: [legal-reporting.md](./legal-reporting.md).
- **Privacy cost, stated plainly.** Group numbers are public. Anyone can see which wallets VoteMap treats as one person, which today is private. No on-chain design blocks pays between linked accounts without revealing the link.
- **Same strength as the signer on self-pays.** Both stop only what VoteMap's links can see. One person holding two unlinked accounts with two badged wallets beats both ([cheats-and-fixes](./cheats-and-fixes.md)).

## State blocking (counsel question 2)

New York has not adopted the model law, and a BitLicense covers "transmitting" and "control" of virtual currency. If counsel says a state must be blocked: the account stores a **self-declared state**, and the signer refuses deposits and pays from accounts in that state or from IPs located there. Payees in that state can't be listed either. Coinbase attests country only. **No reliable free fix:** a resident who lies and uses a VPN gets through. This is the usual standard for geo-blocking without collecting an address, but it is weak.

## Questions for counsel (replaces blockers-doc questions 1 and 2)

Give counsel the load-bearing facts above, the vault code, and this file.

1. Is VoteMap a money transmitter (FinCEN or any state), or an escrow agent under a state escrow law (for example California Financial Code §17003), on these facts? If yes, is it because of the signer, the pooling, or the lock itself? The answer picks the row in "If counsel objects".
2. Must any state be blocked at launch, New York above all? Is a self-declared state plus an IP check enough?
3. Does the 365-day maximum expiry keep the "prevent indefinitely" test met, and what is the longest safe expiry?
