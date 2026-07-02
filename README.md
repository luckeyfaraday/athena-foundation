# LuckeySystems Foundation Site

`foundation.luckeysystems.com` — the public vision page for the (not-yet-established)
LuckeySystems Foundation, future steward of the Athena ecosystem.

The foundation is **in formation**: no legal entity exists yet. This site states the
vision, the draft charter (v0.1), the $10,000 setup-fund goal, and the roadmap to
incorporation — published early, in the open, so the eventual foundation can be held
to it. All copy is deliberately in the future tense; keep it that way until the
entity exists.

Static site, zero build step, zero dependencies, zero trackers.

## Structure

```
index.html      single-page site (dark "deed of intent" variant of the brand)
css/style.css   design system — forest-green ink page, cream type, gold accent
js/main.js      nav toggle, scroll reveals, goal gauge (GOAL_USD / RAISED_USD)
assets/         Athena brand icons (copied from the main site)
netlify.toml    publishes this directory as-is
```

## Updating the goal gauge

Edit `RAISED_USD` at the top of the goal block in `js/main.js`. The bar, the
"$X RAISED" line, and the percentage all derive from it.

## Updating crypto wallets

The crypto contribution block currently publishes BTC, ETH, and SOL setup-fund
wallets, with matching QR images in `assets/`.

When rotating a wallet in `index.html`:

- Replace the address inside `[data-wallet-address]`.
- Regenerate the matching `assets/crypto-*-qr.png` image.
- Keep the `[data-wallet-copy]` button enabled only when the visible address is live.

Keep the chain labels explicit. Do not publish a wallet without the matching network
warning and public-ledger language.

## Develop

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Deploy

Netlify site pointed at this directory (base dir `foundation/`), domain
`foundation.luckeysystems.com`. No build command needed.
