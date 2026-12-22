# How votemap pays for itself

Proposed 2026-12-22, pending Isaac. Pricing rules for the product are in [requirements](./requirements.md) item 10. All dollar figures are estimates, not quotes.

## Income

1. **No fee on deposit, pay, or refund.** No percentage anywhere. 100% of a pay reaches the payee.
   - Apple allows person-to-person payments only when 100% goes to the receiver (guideline 3.2.1(vii)), and the app is the only place to pledge on iPhone.
   - A cut of each pay gives VoteMap an interest in every payment, which weakens the "not a money transmitter" and "not the payor" arguments, and on shop sales adds a marketplace look (sales tax, 1099-K).
   - A fee switch is more code in a contract that cannot be patched, so the audit costs more.
   - At the $250,000 vault cap a 1.5% fee earns about $15,000 a year even if $1M is paid out. That does not cover the one-time costs either.
2. **Optional tip, website only.** A plain USDC transfer from the user's wallet to the treasury, outside the vault and outside the signed pay. Shown empty. The app never shows, mentions, or links it (Apple 3.1.1). A tip buys nothing: no badge, rank, sort order, or eligibility. Expect well under 1% of volume, so a few hundred to a few thousand dollars a year: running costs at most.
3. **Flat shop subscription, later.** Turned on once at least 10 shops have repeat sales; price set then (test $10 to $20 a month). Billed by card on the website, never in the app.
   - It buys shop tools only: a pre-order dashboard (locked toward the shop's pot, unlock dates, who paid), exports, and a custom page.
   - It never changes who can be paid, the catalog, verification, browse order, the payee picker, claims, or follow-through. Lapsing removes only the tools. Otherwise it would steer pays and could strand a pledge toward a delisted product.
4. **Never:** interest on locked money (turns the vault into an investment product), selling data, paid placement.

Only the subscription could ever fund a salary (a few hundred paying shops). That is unproven.

## Costs

Running: about $40 to $70 a month (hosting, KMS keys, refund gas, screening, Apple $99 a year, domain). If gas is sponsored, the paymaster gets a hard monthly ceiling so a spike cannot pass the budget; past it, users pay their own gas.

One-time, in this order. Each step can change the next, so nothing is paid for twice.

| Step | Estimate | Why it is here |
| --- | --- | --- |
| 1. Free tests: thin Apple build, Coinbase badge on a smart wallet | $0 | A no from either changes the design before money is spent |
| 2. Company (LLC) and D-U-N-S | state filing fee, usually under $500 | Apple needs an organisation account for this app |
| 3. One fixed-fee lawyer engagement: every legal question plus terms and privacy policy | $5,000 to $20,000 | The answer can change the contract (payee register, per-pledger vaults) |
| 4. Freeze and shrink the vault (no fee, no tip, no sweep), run free static analysis and fuzz tests | $0 | Audit price follows code size; easy bugs should not use paid hours |
| 5. Outside audit of the frozen vault | $8,000 to $30,000 | Required before launch (item 11); the vault cannot be patched |
| Each later cap increase | about one more audit | Only when volume needs it |

Total about $15,000 to $50,000. No cheaper path keeps the locked pot: any contract holding money needs the audit, and real money needs the lawyer. The only cheaper design is promise-only pledges, reversed on 2026-10-23.

## Grants (checked 2026-12-22)

No grant pays for the audit before launch. Plan to self-fund.

- **Optimism / Superchain audit grants:** closed after Season 9, no replacement announced ([Hacken](https://hacken.io/services/superchain-audit-grants/)).
- **Ethereum Foundation audit subsidy:** for Ethereum mainnet builders, up to 30% of audit cost, first come from a $1M pool ([report](https://en.cryptonomist.ch/2026/04/15/ethereum-audit-subsidy-mainnet/)). Base is not named, so votemap likely does not qualify. One free application is harmless; do not count on it.
- **Base Builder Grants:** 1 to 5 ETH, retroactive, by nomination, after shipping ([Gitcoin](https://gitcoin.co/apps/base-builder-grants)). Can reimburse after launch, not fund the audit.
- **Base Batches / Base Ecosystem Fund:** pre-seed investment ($100K for Batches), not a grant ([Base](https://docs.base.org/get-started/get-funded)). Only if Isaac wants outside investors.

## First market

Shop pre-orders and private "pay the solver" work, starting with Isaac's own shop. Government advocate pots wait for the lawyer's answer to question 3.

- Physical goods and work are Apple's clearest case, need no political law, have a clear payee, and test deposit, product pay, and refund end to end. Shops are also the only income path.
- **It does not test the civic idea.** It tests whether people lock money and pay.
- **Founder's shop:** its page says it is owned by votemap's founder. Isaac's own accounts are linked to it, so the signer already refuses his pledges' pays to it.
- **Pre-order law is the shop's duty.** The FTC mail-order rule makes a seller who takes money ship on time or refund. Pay is final and VoteMap cannot refund, so the shop page tells pledgers to pay when the item ships, and the shop terms say any refund is the shop's, off votemap.
- **Sales tax:** each shop collects its own. Whether a no-fee VoteMap is a "marketplace facilitator" in any state is a new lawyer question.
