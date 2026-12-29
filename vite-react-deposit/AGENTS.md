# Embedded deposit widget (Vite + React): notes for coding agents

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

- `src/config.ts`: the token and chain you receive, and the colors of the widget.
- `src/DepositForm.tsx`: the `<SwapperDepositWidget />`, its loading state and its events.
- `src/AddressField.tsx`: the address field. Replace it with the address of your signed-in user.
- `src/demo/`: only the page around the demo (header, texts, look). Not needed for deposits.

There are no environment variables and no API keys.

## Rules

- The widget needs a moment to start. Keep the placeholder until the first `navigation_state` event, or users see an empty space.
- On a page with `color-scheme: dark` keep `iframe { color-scheme: light; }`, or the browser paints the iframe white.
- Never put a fixed receiving address in the code. It must come from the user who is signed in or connected. Money sent to a wrong address cannot be recovered, and the widget does not check the address, so keep the `isAddress()` check.
- `dstTokenAddr` must be a token on the chain in `dstChainId`. The native token (ETH, POL) is `0x0000000000000000000000000000000000000000`.
- The `transaction_success` event is for the interface only. Credit balances on the server, from the `transaction.completed` webhook. Webhooks need an `integratorId` (https://swapper.finance/dashboard), set in `src/config.ts`. Without it no webhook is sent, and nothing reports an error.
- There are no tests here. After a change run `npm run typecheck` and `npm run build`, then open the page and check that the window appears.

Docs: https://docs.swapper.finance/widget-integration/react-and-nextjs
