# Swapper Finance examples: notes for coding agents

Example apps that add deposits to a web app with Swapper Finance. The user pays with any token from any supported chain, by card or from an exchange; the app receives one token on one chain. The [README](README.md) says which example fits which product.

Every folder is a complete app with its own `package.json`, lockfile, `README.md` and `AGENTS.md`. There is no root `package.json` and no shared code: run all commands inside an example folder.

## Using an example in another project

1. Pick the closest example from the README and read its `AGENTS.md`.
2. Copy the deposit code only. Leave out the `demo/` folder, it is the page around the demo.
3. Install `@swapper-finance/react` (React 18+, Next.js) or `@swapper-finance/deposit-sdk` (any other stack, and the API client).

Rules that hold everywhere:

- `depositWalletAddress` decides where the money goes. Take it from the signed-in or connected user, or ask the developer. Never invent one, never copy one from an example.
- `dstChainId` is a string: `"8453"` for Base, `"mainnet-beta"` for Solana. `dstTokenAddr` must be a token on that chain. The native token of an EVM chain is `0x0000000000000000000000000000000000000000`.
- `integratorId` is optional. Never invent one. Webhooks need the developer's own, from https://swapper.finance/dashboard.
- The `transaction_success` event is for the interface only. Credit balances on the server, from the `transaction.completed` webhook.
- API keys (`swp_…`) stay on the server. The widget needs none.
- Bitcoin and Tron are payment sources only, not destinations.

Docs: https://docs.swapper.finance/llms.txt

## Adding an example to this repository

- One folder in the repository root, named after what it does, with the framework if it matters: `nextjs-deposit-button`, `prediction-market-funding`.
- It must work on its own when only that folder is copied. Install the SDK from npm, never from a local path. Commit `package-lock.json`.
- No keys, no secrets, no fixed receiving address. The widget examples run without environment variables.
- Keep the deposit code in small files that can be copied. For a page around the demo, copy the `demo/` folder of an existing example and change its texts in the page component.
- `README.md`: what it does in one or two sentences, a screenshot (`screenshot.png`), how to run it, which files to change, a Deploy with Vercel button, links. Follow the existing ones.
- `AGENTS.md`: commands, file map, and the rules someone could break without noticing.
- In the root `README.md`, add a row to "Examples" and, for a new kind of product, to "Which example fits your product?". Add an FAQ entry if the example answers a question people ask.
- State only what the code or https://docs.swapper.finance shows. Link only to public pages.
- Before you commit, run `npm ci`, `npm run typecheck` and `npm run build` in the folder, then open the page and check that the widget appears.
