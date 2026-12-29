# Portfolio with “Get more” (wagmi): notes for coding agents

Example app for `@swapper-finance/react`. This folder is a complete app: it does not depend on the rest of the repository.

## Commands

```bash
npm install         # Node.js 20.19 or newer
npm run dev         # http://localhost:5173
npm run typecheck
npm run build       # type check and build
npm run preview     # serves the build
```

## Where things are

- `src/tokens.ts`: the tokens on the list.
- `src/wagmi.ts`: chains, wallets and RPC URLs.
- `src/Portfolio.tsx`: the list, the `useSwapperDeposit` hook and `setSigner`.
- `src/widgetStyles.ts`: the colors of the widget.
- `src/demo/`: only the page around the demo (header, texts, look). Not needed for deposits.

There are no environment variables and no API keys.

## Rules

- A new token needs `symbol`, `chain`, `address` and `decimals` in `src/tokens.ts`. If its chain is new, add the chain to `src/wagmi.ts` too. Check the address and decimals on the chain's explorer.
- Keep one `useSwapperDeposit` for the whole list and pass the token to `open()`. A hook in every row would load one window per row.
- Keep `assertChainId: false` in `useWalletClient()`. Without it a wallet that is on another chain, such as Ethereum, never reaches the widget.
- Never put a fixed receiving address in the code. It must come from the user who is signed in or connected. Money sent to a wrong address cannot be recovered.
- `dstTokenAddr` must be a token on the chain in `dstChainId`. The native token (ETH, POL) is `0x0000000000000000000000000000000000000000`.
- The `transaction_success` event is for the interface only. Credit balances on the server, from the `transaction.completed` webhook. Webhooks need an `integratorId` (https://swapper.finance/dashboard), set in `src/Portfolio.tsx`. Without it no webhook is sent, and nothing reports an error.
- There are no tests here. After a change run `npm run typecheck` and `npm run build`, then open the page and check that the window appears.

Docs: https://docs.swapper.finance/widget-integration/react-and-nextjs
