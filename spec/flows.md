# votemap v0 flows

Checked against [requirements](./requirements.md) — **v0 only**. Later (not solved, unfinished): [later.md](./later.md). Open questions: [open.md](./open.md). Home is the **current landing** (*vote for the future you want to see*), not a `/mvp` clone.

- User flow diagram: the PNG is not in this repo. The mermaid under section 1 is the text.
- System flow diagram: the PNG is not in this repo. The mermaid under section 2 is the text.
- [where shop USDC goes](#where-shop-usdc-goes)

**Locked pot (2026-10-23).** A pledge locks USDC in the **PotVault**, an immutable contract VoteMap cannot move money out of. Locked money goes only to a payee the pledger picks, or back to the pledger at the expiry they chose; no early exit. **Fees:** **none** on deposit, pay, or refund; optional tip to votemap from the wallet at pay. **Pay picker** = verified social @ → confirm → **payout wallet**. Public officials cannot be paid ([requirements](./requirements.md) item 27).

## 1. User flow

**Sign in:** Google or Apple (OIDC) → unique votemap handle (**FCFS**, permanent). No phone, no SMS. Optional gender and birth year are asked after the first pledge, for aggregate analytics only.

**Bind (v0, hybrid):** X: publish a post with **`votemap/@handle` or `votemap.net/handle`** and paste its link (read through free oEmbed). TikTok and Threads: sign in (TikTok Login Kit, Threads OAuth). Instagram accounts: later (2026-12-22). Each bind is keyed by the platform’s permanent id (X: the bind post), and the payee’s bind is read again at pay time ([requirements](./requirements.md) item 6). **No comment on `@vote_map`. No other fallback.** **No other social OAuth, no cold-DM, no paid X API.** One social @ → one votemap account. Cards / pay UI: **verified social @ primary**, votemap handle **muted**. No bind → votemap handle only (not fake-verified) and **cannot be paid**.

**Public page (v0):** `votemap.net/@handle`. Linktree-like. They customize which links show (labels, order, listed). Verified marks in v0 are only TikTok, X, and Threads (Instagram binds are later, 2026-12-22), via the bind rule (X: a post carrying `votemap/@handle` or `votemap.net/handle`; TikTok and Threads: OAuth; 60 days, daily job on due binds only), and a website only if that site’s owner puts `votemap/@handle` or `votemap.net/handle` in its DNS TXT record or `/.well-known/votemap.txt` (requirements item 6) (same two strings, same 60-day window, same daily job: re-check when due, string still there → another 60 days, gone → lapses; do not fetch early; do not verify every URL). A street address and any other link stay unverified. Showing the website on the public page is optional. Hiding it does not unbind it. **Shop is a catalog**, not only an address: they list products they sell (name, USDC price, physical or not, short text; off-chain, like links; not a token). Not shipping labels, tax, themes, inventory sync, or staff accounts. License stays later. Hiding a social does **not** unbind it. Pay picker still uses the bio bind. Token text stays `votemap/@handle` or `votemap.net/handle`.

**Shop register:** Coinbase US on the payout wallet + merchant flag (off-chain). Address and/or website required. Street shown **unverified**. Website verified only as stated above. Verified social is the bio bind. Does not prove they control the street. A shop cannot be paid as a shop unless it has at least one verified link and zero unverified links. An address-only shop or any unverified link cannot. A street address is not a link and does not by itself disqualify a shop. The public payee picker is unchanged. Products live on the public page (item 6).

**Browse:** fetcher snapshot at first pledge (canonical permalink; exact-host allowlist; never trust client handle/text/date). A post that is private, deleted, or not embeddable **at first pledge** does not get through. **No pot.** Live embed is iframe-opaque — filters never read it. After pledges are in: snapshot card stays, private/deleted refuses new pledges, pays still go through ([requirements](./requirements.md) item 25). Browse sorts on **locked** USDC.

**Web/desktop:** readonly + QR / share sheet. **Pledge and pay only on iOS/Android** after Face ID / Class 3 (no PIN). Wallet optional until pledge; **max 3**, one payout. Coinbase Onchain Verify **EAS US** on the paying wallet and on the payee wallet. Paste a public canonical permalink (X / Threads / IG / TikTok).

**Pledge:** pick a post → amount (≥ 1 USDC) and expiry (7–365 days) → one deposit transaction from the wallet into the vault. Top-ups add; expiry can only be extended. No cancel and no early withdrawal. At the expiry anything unpaid goes back to the wallet automatically.

**Claim:** a verified-bind account posts “I did this” on a pot, with a link.

**Pay:** pick a claimant or a **verified social @** (not votemap @) → reverse lookup votemap account → **confirm** (social @, muted votemap @, wallet, Coinbase country) → one transaction: the amount from the voter’s locked deposit (or straight from the wallet if they have none on that pot) to the **payout wallet**, plus an optional tip to votemap from the wallet. Unbound / unverified social cannot be a dest. Pays count toward the voter’s **follow-through**, whoever they pay. A pledger who thinks the work is not done (or not what they wanted) can **decline** publicly instead; the money still returns at the expiry.

**Where the money went (v0):** rows are **pledge** / **pay** / **refund** (from the vault’s events, only once on Base) and **decline** (from signed messages): action, from votemap handle, to votemap handle, amount, pot, tx hash. Handles are the names at that moment. The page lists those rows and **shows the action label**. Hash links **Basescan**. No-account hop is **unknown hands** (address, never a fake name). No trail score. Off-platform hops are not shown (general explorer, later). Bound IG / X / Threads / TikTok from the pay lookup. Reads **`@isaac` paid `@grok`**. No archive node, no general USDC indexer. No privacy hide.

Pay is final. VoteMap cannot refund, reverse, or freeze a pay, because VoteMap never held it.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Inter, system-ui, sans-serif","primaryColor":"#eef2ff","primaryTextColor":"#111827","lineColor":"#64748b","clusterBkg":"#f8fafc","clusterBorder":"#cbd5e1"}}}%%
flowchart TB
  You([You]) --> Home
  Home["HOME — current landing, not /mvp<br/>vote for the future you want to see<br/>no wordmark · no top-right nav"]

  Home --> Google["Sign in with Google"]
  Home --> Apple["Sign in with Apple"]
  Home --> Divider["── divider ──"]
  Divider --> Browse["Browse — sign in or browse"]

  Google --> Handle
  Apple --> Handle["votemap handle — FCFS"]
  Handle --> Bind["Bind · X post with token<br/>TikTok / Threads sign-in<br/>verified for 60 days until next check"]
  Bind --> Page["Public · votemap.net/@handle<br/>bio socials verified · website if string on site<br/>street + other links unverified · hide ≠ unbind<br/>shop can show in v0"]
  Page --> Browse

  subgraph browsePage ["Browse — fetcher snapshot, not live iframe"]
    Catalog["Catalog of issues / pots<br/>canonical permalinks"]
    OpenPost["Open a post"]
    URLs["X · Threads · Instagram · TikTok"]
    Catalog --> OpenPost --> URLs
  end
  Browse --> Catalog

  subgraph webcol ["Web / desktop"]
    Readonly["Readonly — cannot pledge or pay"]
    QR["QR / share sheet to phone"]
    Readonly --> QR
  end

  subgraph phonecol ["iOS / Android — pledge and pay only here"]
    Face["Face ID / Android Class 3 · no PIN"]
    Wallet["Wallet optional until pledge<br/>max 3 · one payout · Coinbase EAS US"]
    Pledge["Pledge ≥ 1 USDC · expiry 7–365 days<br/>one deposit tx · USDC locked in the vault"]
    Face --> Wallet --> Pledge
  end

  URLs --> Readonly
  URLs --> Face
  QR --> Pledge

  subgraph after ["After the pledge"]
    Cancel["Expiry — unpaid money back to your wallet · no fee"]
    Claim["Claim — someone posts I did this"]
    Pay["Pay · no fee · one tx from your wallet<br/>picker = claimant or verified social @<br/>confirm: social · muted votemap<br/>wallet · Coinbase country<br/>USDC → payout wallet"]
  end

  Pledge --> Cancel
  Pledge --> Claim --> Pay
  Pledge --> Pay

  classDef home fill:#ffedd5,stroke:#ea580c,color:#9a3412
  classDef google fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  classDef apple fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef ok fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef info fill:#e0e7ff,stroke:#4f46e5,color:#312e81
  classDef grey fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef warn fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class Home home
  class Google google
  class Apple apple
  class Handle,Bind,Page,Face,Wallet,Pledge info
  class Browse,Catalog,OpenPost,URLs,Claim,Pay ok
  class Readonly,QR,Divider,Cancel grey
```

User flow diagram PNG is not in this repo.

**UI:** bound social @ is the **name**; votemap handle muted. Public page: shop is a **catalog**. Verified marks are bio-bound socials and a website that shows the string; street and other links stay unverified.

## 2. System

Web JS is untrusted: `sendOk()` is ignored. Native plugin does Face ID / Class 3, signs with Secure Enclave / Keystore, HTTPS to the votemap API. The **API** stores wallet-signed pledges and claims and **looks up** verified social @ → votemap account → payout wallet, refusing listed public officials. The **signer** (key in KMS, no outbound fetches) EIP-712-signs each deposit and pay with payer, nonce, deadline, chainId and vault. The **fetcher** (no secrets, public addresses only) **snapshots the post** from exact-host allowlisted oEmbed/permalink hosts and reads bios and websites. The **indexer** reads the vault’s `Deposited`, `Paid`, and `Refunded` events for trail rows (no-account hop is **unknown hands**), locked amounts, and follow-through, and triggers refunds for expired deposits. Never trust client handle/text/date. Official embeds are **cross-origin iframes after hydrate**. The PotVault holds deposits, but has no owner or admin key: VoteMap can block a pay by not signing, never move or keep the money, and a refund at the expiry needs no VoteMap at all.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Inter, system-ui, sans-serif","primaryColor":"#eef2ff","primaryTextColor":"#111827","lineColor":"#64748b","clusterBkg":"#f8fafc","clusterBorder":"#cbd5e1"}}}%%
flowchart TB
  You([You]) --> WebJS
  You --> Plugin

  subgraph web ["Web / desktop — JS untrusted"]
    WebJS["Web JS"]
    SendOk["sendOk() ignored — cannot pledge or pay"]
    QR["QR / share sheet to phone"]
    WebJS --> SendOk
    WebJS --> QR
  end

  subgraph native ["iOS / Android native plugin"]
    Plugin["VoteMap.pay(...) is a request only"]
    Face["Face ID / Android Class 3 · no PIN"]
    HW["Secure Enclave / Keystore signs challenge"]
    HTTPS["Native HTTPS to votemap signer"]
    Plugin --> Face --> HW --> HTTPS
  end

  QR -->|open on phone| Plugin

  subgraph server ["votemap services"]
    API["API · pledges · claims · lookup<br/>verified social @ → account → payout wallet<br/>refuses public officials"]
    Signer["Signer · KMS key · signs only<br/>payer · nonce · deadline · chainId · vault"]
    Fetcher["Fetcher · no secrets · public IPs only<br/>first-pledge snapshot · bio · website"]
    Indexer["Indexer · vault events<br/>trail · locked · follow-through · refunds"]
    API --> Signer
    API --> Fetcher
    Indexer --> API
  end

  HTTPS -->|native HTTPS| API

  subgraph base ["Base"]
    EAS["Coinbase EAS US · payer and payee"]
    Router["PotVault · no owner · no admin key<br/>deposit → locked · pay → payee<br/>expiry → back to pledger · tip → treasury"]
    EAS --> Router
  end

  Signer -->|EIP-712 deposit or pay sig| Wallet["Voter wallet"]
  Wallet -->|deposit or pay tx| Router
  Router -->|events| Indexer
  Indexer -->|refund after expiry| Router
  Fees["No fees · optional tip at pay"]

  classDef grey fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef warn fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  classDef info fill:#e0e7ff,stroke:#4f46e5,color:#312e81
  classDef ok fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef cyan fill:#cffafe,stroke:#0891b2,color:#155e75
  classDef peach fill:#ffedd5,stroke:#ea580c,color:#9a3412
  class WebJS,QR,Readonly grey
  class SendOk warn
  class Plugin,Face,HW,HTTPS info
  class API,Signer,Fetcher,Indexer ok
  class EAS,Router cyan
  class Wallet,Fees peach
```

System flow diagram PNG is not in this repo.

## Where shop USDC goes

VoteMap never controls it. There is no credit row and no redeem step.

```mermaid
flowchart TB
  VW["Voter wallet"]
  V["PotVault on Base<br/>no owner · no admin key"]
  TR["Treasury wallet"]
  SH["Shop payout wallet"]

  VW -->|"1. Pledge<br/>deposit, locked until expiry"| V
  V -->|"2. Pay for a listed product<br/>from the deposit"| SH
  VW -->|"optional tip"| TR
  V -->|"3. Unpaid at expiry"| VW
```

1. **Pledge.** The voter locks USDC in the vault toward the post’s outcome.
2. **Pay the shop.** When the voter buys a listed product, one transaction pays the shop’s payout wallet the full price from the deposit (or from the wallet if there is no deposit). The signed pay names the product and price. The shop can show the confirmed tx at the till.
3. **Expiry.** Anything the voter did not spend goes back to their wallet.

Pay is final. VoteMap cannot refund, reverse, or freeze it.

Shop pay diagram PNG is not in this repo.
