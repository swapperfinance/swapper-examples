# Swapper API from Node.js

A Node.js script that quotes a cross-chain transfer and tracks it until it is done, with the [Swapper Finance API](https://docs.swapper.finance/api-v1/overview). Use it as a start for your own deposit or swap interface, or for a backend, when you don't want the widget.

It uses `SwapperApiClient` from [`@swapper-finance/deposit-sdk`](https://www.npmjs.com/package/@swapper-finance/deposit-sdk) and has no other dependencies. The script never signs or sends anything: it prints the transaction for your wallet.

## Run it

```bash
npm install
```

You need Node.js 18 or newer, and an integrator id or an API key. Both are free to create in the [dashboard](https://swapper.finance/dashboard).

### 1. Quote

```bash
# With an API key (server-side only; create one in the Integrator Dashboard)
SWAPPER_API_KEY=swp_... npm start

# Or on the free tier, with your integrator id
SWAPPER_INTEGRATOR=your-integrator-id npm start
```

By default it quotes 10 USDC on Base (`8453`) into ETH on Arbitrum (`42161`)
for a placeholder sender, and prints the expected output, the fees, whether an
ERC-20 approval is needed, and the `transactionRequest` to sign and send with
your wallet.

### 2. Track

After sending the transaction, track it until it is `DONE` or `FAILED`:

```bash
SWAPPER_API_KEY=swp_... TX_HASH=0x... FROM_CHAIN=8453 TO_CHAIN=42161 npm start
```

Track every transfer you quote: a transfer is only recorded at Swapper, and
your integrator fee only accrued, once its status has been requested. With the
API key of the integrator the transfer belongs to, the final status also lists
the fees charged.

## Environment variables

| Variable | Description |
| --- | --- |
| `SWAPPER_API_KEY` | Secret API key (`swp_…`). Higher rate limits; required for `FEE_BPS`. |
| `SWAPPER_INTEGRATOR` | Your integrator id, for the free tier (ignored when a key is set). |
| `SWAPPER_API_URL` | API base URL. Default `https://swapper.finance/api/v1`. |
| `FROM_CHAIN`, `TO_CHAIN` | Chain ids or keys. Default `8453` → `42161`. |
| `FROM_TOKEN`, `TO_TOKEN` | Token addresses or symbols. Default USDC (Base) → native ETH. |
| `FROM_AMOUNT` | Amount in the source token's smallest unit. Default `10000000` (10 USDC). |
| `FROM_ADDRESS` | Sender address. |
| `FEE_BPS` | Integrator fee in basis points (e.g. `30` = 0.3%). Needs `SWAPPER_API_KEY`. |
| `TX_HASH` | Track this transaction instead of quoting. |

Errors are printed with their `code`, HTTP status and `requestId`, e.g.:

```
Swapper API error NO_ROUTE_FOUND (HTTP 404): No route found for the requested transfer. Try a different amount or token pair.
requestId: 3f0c8f4a-1d0e-4a51-8f63-0a8b1c7e9d21
```

## Learn more

- [TypeScript client reference](https://docs.swapper.finance/api-v1/sdk)
- [Quote endpoint](https://docs.swapper.finance/api-v1/endpoints/quote) and [status endpoint](https://docs.swapper.finance/api-v1/endpoints/status)
- [Error codes](https://docs.swapper.finance/api-v1/errors)
- [Other examples](https://github.com/swapperfinance/swapper-examples)
