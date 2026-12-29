# Embedded deposit widget (Vite + React)

A React page with the Swapper Finance widget placed directly in the layout, and a message when the deposit arrives. Users pay with any token, by card or from an exchange. You receive USDC on Base.

![The deposit widget embedded in the page](screenshot.png)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. The app runs without an API key or sign-up. Deposits are real, so start with a small amount.

## Make it yours

- `src/config.ts`: the token and chain you receive, and the colors of the widget.
- `src/DepositForm.tsx`: the `<SwapperDepositWidget />`, its loading state and its events.
- `src/AddressField.tsx`: the address field. Replace it with the address of your signed-in user.
- `src/demo/`: the page around the demo. Leave it out of your app.

To show a deposit in your interface, use the widget's events. To credit a balance, use [webhooks](https://docs.swapper.finance/tracking-deposits/webhooks). They need an `integratorId` from the [dashboard](https://swapper.finance/dashboard): set it in `src/config.ts`.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fswapperfinance%2Fswapper-examples%2Ftree%2Fmain%2Fvite-react-deposit)

## Learn more

- [React and Next.js guide](https://docs.swapper.finance/widget-integration/react-and-nextjs)
- [Other examples](https://github.com/swapperfinance/swapper-examples)
