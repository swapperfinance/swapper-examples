# Next.js deposit button

A Next.js page with a **Deposit** button. It opens the Swapper Finance window, where users pay with any token, by card or from an exchange. You receive USDC on Base.

![The Deposit button with the payment window open](screenshot.png)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The app runs without an API key or sign-up. Deposits are real, so start with a small amount.

## Make it yours

- `deposit.config.ts`: the token and chain you receive, and the colors of the widget.
- `components/deposit-button.tsx`: the button and the `useSwapperDeposit` hook.
- `components/address-field.tsx`: the address field. Replace it with the address of your signed-in user.
- `components/demo/`: the page around the demo. Leave it out of your app.

To show a deposit in your interface, use the widget's events. To credit a balance, use [webhooks](https://docs.swapper.finance/tracking-deposits/webhooks). They need an `integratorId` from the [dashboard](https://swapper.finance/dashboard): set it in `deposit.config.ts`.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fswapperfinance%2Fswapper-examples%2Ftree%2Fmain%2Fnextjs-deposit-button)

## Learn more

- [React and Next.js guide](https://docs.swapper.finance/widget-integration/react-and-nextjs)
- [Other examples](https://github.com/swapperfinance/swapper-examples)
