# Prediction market funding (from Polymarket)

A prediction market where traders pay with the money they already have on Polymarket. The page leads them through three steps: connect the wallet, **add funds from Polymarket**, place the bet. They can also use a card, an exchange or a wallet. You receive USDC on Base.

The market is only an example: no real order is ever placed.

![A market with a bet, the missing amount and a button to add funds from Polymarket](screenshot.png)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The app runs without an API key or sign-up. Deposits are real, so start with a small amount.

## Make it yours

- `deposit.config.ts`: the token and chain you receive, and the colors of the widget. A new chain also goes into `components/providers.tsx`.
- `components/use-deposit.ts`: the `useSwapperDeposit` hook and `setSigner`.
- `components/funding.tsx`: the three steps, the payment methods and the place for your own order code.
- `components/market.tsx`: the example market.
- `components/demo/`: the page around the demo. Leave it out of your app.

To show a deposit in your interface, use the widget's events. To credit a balance, use [webhooks](https://docs.swapper.finance/tracking-deposits/webhooks). They need an `integratorId` from the [dashboard](https://swapper.finance/dashboard): set it in `deposit.config.ts`.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fswapperfinance%2Fswapper-examples%2Ftree%2Fmain%2Fprediction-market-funding)

## Learn more

- [React and Next.js guide](https://docs.swapper.finance/widget-integration/react-and-nextjs)
- [Other examples](https://github.com/swapperfinance/swapper-examples)
