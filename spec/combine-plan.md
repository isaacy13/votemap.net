# Combining the drafts and cleaning up the spec

Proposed 2026-12-22, pending Isaac. Done once Isaac has approved or changed the drafts, in one pass on PR 105’s branch, so the drafts don’t drift while they wait.

1. **Merge in this order:** 111, 113, 114, 115, 116, 117, 118, 119, 120, 121, then 122. On a conflict, keep the newer dated proposal and re-read both sides. Known overlaps: both 116 and 121 add “Stray USDC” (keep one row); 114 and 121 both add cheating rows from 35 (121 keeps 35–41, 114’s become 42–47 and references to them are updated); 115 renames “Expected payout” to “Likely to be paid” while 120 and 121 rewrite that bullet (keep 115’s name with 121’s live-badge rule).
2. **Check the result:** grep the current docs for words the drafts retired (bounty, stake, disperse, redeem, Instagram bio, Sign in with Coinbase, one account per Coinbase user, sweep, tip in the vault, 1.5%) and fix each hit or mark it historical; check that every relative link and anchor resolves; reread the requirements item list for duplicate numbers.
3. **Each rule once:** a rule lives in one numbered item of requirements.md. Other files link to it instead of copying the paragraph. The repeated ones today are the verified-marks paragraph, the website URL rule, the named-trail paragraph, the shop eligibility rule and the pay picker rule, copied into cheats-and-fixes, flows, mvp-gaps, tweet-embed-filtering, wallet-identity-design, later and v0-gaps.
4. **Delete pointer-only files:** mvp.md, v0-gaps.md, identity-v0.md and shop-credit.md, and update README.md.
5. **Mark history:** fund-custody-design.md, wallet-identity-design.md, x-thread-product-ideas.md and the older sections of legal-reporting.md get a first line saying they describe an earlier design and that requirements.md wins.
6. **Show what was agreed:** each requirements item ends with “agreed by Isaac, date” or “proposed, date”, replacing the long “Locked with Isaac” header list, so status can be read item by item.
