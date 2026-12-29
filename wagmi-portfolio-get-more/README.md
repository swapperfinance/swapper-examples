# Portfolio with “Get more” (wagmi)

Connect a wallet, see your token balances, and top up any of them with **Get more**. The Swapper Finance window opens for that token and can pay from the wallet that is already connected.

![A list of token balances with a Get more button next to each token](screenshot.png)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. The app runs without an API key or sign-up. Deposits are real, so start with a small amount.

## Make it yours

- `src/tokens.ts`: the tokens on the list.
- `src/wagmi.ts`: chains, wallets and RPC URLs.
- `src/Portfolio.tsx`: the list, the `useSwapperDeposit` hook and `setSigner`.
- `src/widgetStyles.ts`: the colors of the widget.
- `src/demo/`: the page around the demo. Leave it out of your app.

To show a deposit in your interface, use the widget's events. To credit a balance, use [webhooks](https://docs.swapper.finance/tracking-deposits/webhooks). They need an `integratorId` from the [dashboard](https://swapper.finance/dashboard): set it in `src/Portfolio.tsx`.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fswapperfinance%2Fswapper-examples%2Ftree%2Fmain%2Fwagmi-portfolio-get-more)

## Learn more

- [React and Next.js guide](https://docs.swapper.finance/widget-integration/react-and-nextjs)
- [Other examples](https://github.com/swapperfinance/swapper-examples)
