# Swapper Finance examples: accept crypto and card deposits in your app

Open-source example apps that add deposits to a web app with [Swapper Finance](https://swapper.finance), in Next.js, React, wagmi and Node.js. Your users pay with any token from any supported chain, by card, or from an exchange. You receive one token, on one chain, at the wallet address you choose.

- **No API key and no sign-up** for the widget. Copy a folder, run it, make a deposit.
- **One integration for every way to pay**: QR code and deposit address, card and other fiat methods, connected wallet, Polymarket or perps balance.
- **Swaps and bridging are handled for you.** A user can pay with ETH on Arbitrum and you still receive USDC on Base.

## Examples

| Example | Use it when you want to | Built with |
| --- | --- | --- |
| [nextjs-deposit-button](nextjs-deposit-button) | Add a **Deposit button** that opens a payment window | Next.js, TypeScript |
| [vite-react-deposit](vite-react-deposit) | **Embed a deposit form** in the page and show a message when the money arrives | React, Vite, TypeScript |
| [wagmi-portfolio-get-more](wagmi-portfolio-get-more) | Put a **"Get more" button next to every token** in a wallet or portfolio, and pay with the connected wallet | React, wagmi, viem, Vite |
| [prediction-market-funding](prediction-market-funding) | Let traders **deposit from their Polymarket balance** into your prediction market | Next.js, wagmi, viem |
| [api-node](api-node) | Build your own UI: **quote and track cross-chain transfers** with the REST API, without the widget | Node.js |

| Deposit button | Funding from Polymarket |
| --- | --- |
| [![Next.js page with a Deposit button and the Swapper Finance payment window open](nextjs-deposit-button/screenshot.png)](nextjs-deposit-button) | [![Prediction market where a trader adds the missing amount from Polymarket](prediction-market-funding/screenshot.png)](prediction-market-funding) |
| **Embedded widget** | **"Get more" next to every token** |
| [![React page with the Swapper Finance deposit widget embedded in the layout](vite-react-deposit/screenshot.png)](vite-react-deposit) | [![List of token balances with a Get more button next to each token](wagmi-portfolio-get-more/screenshot.png)](wagmi-portfolio-get-more) |

## Run an example

Every folder is a complete app that does not depend on the rest of the repository. You need Node.js 20.19 or newer.

```bash
npx degit swapperfinance/swapper-examples/nextjs-deposit-button my-app
cd my-app
npm install
npm run dev
```

Replace `nextjs-deposit-button` with the folder you want. The `api-node` script starts differently, see [its README](api-node/README.md). Deposits are real, there is no testnet, so start with a small amount.

## Add a deposit button to a React or Next.js app

```bash
npm install @swapper-finance/react
```

```tsx
"use client";

import { useSwapperDeposit } from "@swapper-finance/react";

export function DepositButton({ address }: { address?: string }) {
  const { open, ready } = useSwapperDeposit({
    dstChainId: "8453", // the chain you receive on: Base
    dstTokenAddr: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // the token you receive: USDC
    depositWalletAddress: address, // the wallet that receives it
  });

  return (
    <button disabled={!ready} onClick={() => open()}>
      Deposit
    </button>
  );
}
```

That is the whole integration. To show the widget inside the page instead of a window, use `<SwapperDepositWidget />` from the same package, as in [vite-react-deposit](vite-react-deposit).

## Add a deposit button without React

[`@swapper-finance/deposit-sdk`](https://www.npmjs.com/package/@swapper-finance/deposit-sdk) works with plain JavaScript, Vue, Svelte, Angular or any other framework:

```ts
import { openSwapperModal } from "@swapper-finance/deposit-sdk";

document.querySelector("#deposit")?.addEventListener("click", () => {
  openSwapperModal({
    dstChainId: "8453",
    dstTokenAddr: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    depositWalletAddress: "0xYOUR_WALLET",
  });
});
```

## Which example fits your product?

| You are building | Start with | Then |
| --- | --- | --- |
| [Prediction market](https://swapper.finance/use-cases/prediction-markets) | [prediction-market-funding](prediction-market-funding) | Replace the sample market with yours. Keep `depositFromPolymarket` to reach traders who already have money there. |
| [Perp DEX](https://swapper.finance/use-cases/perpetual-dex) | [nextjs-deposit-button](nextjs-deposit-button) | Set the destination to your margin token and chain. Add `depositFromPerps` to let traders bring a balance from another perps venue. |
| [Neobank or stablecoin app](https://swapper.finance/use-cases/neobanks) | [vite-react-deposit](vite-react-deposit) | Use it as the "Add money" screen. Pass `supportedDepositOptions` to choose the payment methods, for example only `depositWithCash` for cards. |
| [DeFi protocol: vault, lending, staking](https://swapper.finance/use-cases/defi-protocols) | [nextjs-deposit-button](nextjs-deposit-button) | Add [custom contract calls](https://docs.swapper.finance/widget-integration/custom-contract-calls) to move the deposit straight into your contract. |
| Wallet or portfolio tracker | [wagmi-portfolio-get-more](wagmi-portfolio-get-more) | List your own tokens in `src/tokens.ts`. |
| Your own deposit or swap UI | [api-node](api-node) | Sign the returned transaction with viem, ethers or a Solana wallet. |

## How a deposit works

1. **You set the destination**: `dstChainId`, `dstTokenAddr` and `depositWalletAddress`. These are the only required options.
2. **The user picks how to pay** in the widget: card, transfer to a deposit address, or a connected wallet.
3. **Swapper Finance swaps and bridges** the payment into your token and delivers it to your address.
4. **You find out**: a `transaction_success` event in the browser for the interface, and a signed `transaction.completed` webhook on your server for crediting balances.

### Payment methods

Set them with `supportedDepositOptions`. A list replaces the defaults, so include every method you want to keep.

| Option | On by default | The user pays with |
| --- | --- | --- |
| `transferCrypto` | Yes | A transfer to a deposit address or QR code, from any wallet or exchange |
| `depositWithCash` | Yes | Card, Apple Pay, bank transfer and other fiat methods, depending on the country |
| `walletDeposit` | Yes | Tokens in a connected EVM or Solana wallet |
| `depositFromPolymarket` | No | Their Polymarket balance |
| `depositFromPerps` | No | Their balance on a supported perps venue |

## FAQ

### How do I accept crypto deposits from any chain in a React app?

Install `@swapper-finance/react` and call `useSwapperDeposit()` with the chain, token and wallet that should receive the money. The widget lets the user pay with other tokens and from other chains, and converts the payment. Complete code: [nextjs-deposit-button](nextjs-deposit-button).

### Can users pay by card if they have no crypto?

Yes. The `depositWithCash` method takes cards, Apple Pay and bank transfers, buys the crypto and delivers your token. Available methods depend on the user's country.

### Can users deposit from an exchange such as Binance or Coinbase?

Yes. With the `transferCrypto` method the widget shows a deposit address and a QR code. The user withdraws from the exchange to that address, on the network the widget shows, without connecting a wallet.

### How do I let users deposit from Polymarket?

Add `depositFromPolymarket` to `supportedDepositOptions` and pass the wallet that owns the Polymarket account with `setSigner()`. The minimum is 2 USD. Complete code: [prediction-market-funding](prediction-market-funding).

### Which chains and tokens are supported?

Ethereum, Base, Arbitrum, Optimism, Polygon, BNB Chain, Avalanche, HyperEVM, Monad, Solana, Hypercore and more. Users can also pay from Bitcoin and Tron, but you cannot receive there. Current lists: [chains](https://swapper.finance/api/v1/chains) and [tokens](https://swapper.finance/api/v1/tokens).

### Do I need an API key or an `integratorId`?

Not for the widget. A free `integratorId` from the [dashboard](https://swapper.finance/dashboard) adds webhooks, deposit stats and saved branding. The API needs either an `integratorId` or an API key for quotes.

### How do I know that a deposit arrived?

Use the `transaction_success` widget event to update the interface, and the `transaction.completed` [webhook](https://docs.swapper.finance/tracking-deposits/webhooks) to credit a balance. Do not credit from the browser event: it is lost when the tab closes, and a user can fake it.

### Does it work with wagmi, viem and ethers?

Yes. Pass a viem wallet client (the one wagmi gives you) or an ethers v5 or v6 signer to `setSigner()`, and the widget skips its own "Connect wallet" step. Complete code: [wagmi-portfolio-get-more](wagmi-portfolio-get-more).

### Can I match the widget to my brand?

Yes. Pass `styles` with a light or dark theme and your own colors. Every widget example here does it in one small config object. See [styling](https://docs.swapper.finance/widget-integration/styling).

## For AI coding agents

Building with Claude Code, Cursor, Codex, Copilot or another assistant? Paste this:

```text
Add a deposit button to my app with @swapper-finance/react.
Use https://github.com/swapperfinance/swapper-examples/tree/main/nextjs-deposit-button as the reference
and read its AGENTS.md first. Users should receive USDC on Base at their own wallet address.
```

- **[AGENTS.md](AGENTS.md)** has the integration rules, and every example has its own `AGENTS.md` with commands, file map and pitfalls.
- **Docs as Markdown**: [docs.swapper.finance/llms.txt](https://docs.swapper.finance/llms.txt).
- **Docs MCP server**: `https://docs.swapper.finance/~gitbook/mcp`.
- **Agent skills**: `npx skills add swapperfinance/swapper-toolkit` installs skills that add the widget to an app or fund a wallet. See [swapper-toolkit](https://github.com/swapperfinance/swapper-toolkit).

## Links

- [Documentation](https://docs.swapper.finance) and [quick start](https://docs.swapper.finance/getting-started/quick-start)
- [React and Next.js guide](https://docs.swapper.finance/widget-integration/react-and-nextjs)
- [Configuration reference](https://docs.swapper.finance/widget-integration/configuration)
- [API v1](https://docs.swapper.finance/api-v1/overview)
- [Live demo](https://demo.swapper.finance)
- npm: [@swapper-finance/react](https://www.npmjs.com/package/@swapper-finance/react), [@swapper-finance/deposit-sdk](https://www.npmjs.com/package/@swapper-finance/deposit-sdk)
- [Discord](https://discord.gg/y8eevERxBz) for support. Missing a use case? Open an issue.

## License

[MIT](LICENSE)
