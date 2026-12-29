# Prediction market funding (from Polymarket): notes for coding agents

Example app for `@swapper-finance/react`. This folder is a complete app: it does not depend on the rest of the repository.

## Commands

```bash
npm install         # Node.js 20.19 or newer
npm run dev         # http://localhost:3000
npm run typecheck
npm run build
npm start           # serves the build
```

## Where things are

- `deposit.config.ts`: the token and chain you receive, and the colors of the widget.
- `components/use-deposit.ts`: the `useSwapperDeposit` hook and `setSigner`.
- `components/funding.tsx`: the three steps, the payment methods and the place for your own order code.
- `components/market.tsx`: the example market with made-up prices.
- `components/demo/`: only the page around the demo (header, texts, look). Not needed for deposits.

There are no environment variables and no API keys.

## Rules

- To change the token, change `destination` and `token` in `deposit.config.ts` together. `token.decimals` must match the contract, or the balance is wrong. If the chain is new, add it to `components/providers.tsx`.
- Deposits from Polymarket need the wallet that owns the Polymarket account, passed with `setSigner()`. The minimum is 2 USD.
- Set the payment methods in the hook, not in `open()`. Each button has its own window with a fixed list.
- Keep both `useDeposit()` calls in a component that stays mounted after a deposit. Otherwise the window closes before the user sees the confirmation.
- Keep `assertChainId: false` in `useWalletClient()`. Without it a wallet that is on another chain, such as Ethereum, never reaches the widget.
- Never put a fixed receiving address in the code. It must come from the user who is signed in or connected. Money sent to a wrong address cannot be recovered.
- `dstTokenAddr` must be a token on the chain in `dstChainId`. The native token (ETH, POL) is `0x0000000000000000000000000000000000000000`.
- The `transaction_success` event is for the interface only. Credit balances on the server, from the `transaction.completed` webhook. Webhooks need an `integratorId` (https://swapper.finance/dashboard), set in `deposit.config.ts`. Without it no webhook is sent, and nothing reports an error.
- There are no tests here. After a change run `npm run typecheck` and `npm run build`, then open the page and check that the window appears.

Docs: https://docs.swapper.finance/widget-integration/react-and-nextjs
