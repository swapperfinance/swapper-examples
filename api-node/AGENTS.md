# Swapper API from Node.js: notes for coding agents

Example script for `SwapperApiClient` from `@swapper-finance/deposit-sdk`. This folder is complete: it does not depend on the rest of the repository.

## Commands

```bash
npm install                                      # Node.js 18 or newer
SWAPPER_INTEGRATOR=your-integrator-id npm start  # quote, free tier
SWAPPER_API_KEY=swp_... npm start                # quote, with an API key
TX_HASH=0x... FROM_CHAIN=8453 npm start          # track a transfer, also needs one of the two above
```

## Where things are

- `index.mjs`: `quote()` gets a quote and prints the transaction to sign, `track()` waits for the final status.
- `README.md`: every environment variable.

## Rules

- The script never signs or sends anything. It prints `transactionRequest`; send it with the user's wallet (viem, ethers, a Solana wallet).
- The default `FROM_ADDRESS` is a placeholder for quotes only. Never sign a transaction that was quoted for another address.
- Approve the token first when `approvalNeeded(quote)` is `true` and the current allowance is too low. The spender is `estimate.approvalAddress`.
- Track every transfer you send with `waitForStatus()`. Without it the transfer is not recorded: no webhook and no integrator fee. `DONE` can also mean refunded, so check `substatus`.
- `SWAPPER_API_KEY` is secret: server only, never in browser code or in git.
- Amounts are strings in the smallest unit of the token: 10 USDC is `"10000000"`.
- The API is mainnet only.
- There are no tests here. After a change run a quote.

Docs: https://docs.swapper.finance/api-v1/sdk
