// Quote a transfer with the Swapper API v1, then track it until it settles.
//
//   SWAPPER_API_KEY=swp_... npm start                     # quote (server-side key)
//   SWAPPER_INTEGRATOR=your-integrator-id npm start       # quote (free tier)
//   TX_HASH=0x... FROM_CHAIN=8453 npm start               # track a transfer you sent
//
// See README.md for every variable.

import {
  SwapperApiClient,
  SwapperApiError,
  NATIVE_TOKEN_ADDRESS,
  approvalNeeded,
  feeFromBps,
} from "@swapper-finance/deposit-sdk";

const env = process.env;

if (!env.SWAPPER_API_KEY && !env.SWAPPER_INTEGRATOR) {
  console.error(
    "Set SWAPPER_API_KEY (secret key, server-side) or SWAPPER_INTEGRATOR (your integrator id, free tier).",
  );
  process.exit(1);
}

const swapper = new SwapperApiClient({
  apiKey: env.SWAPPER_API_KEY,
  integrator: env.SWAPPER_INTEGRATOR,
  baseUrl: env.SWAPPER_API_URL, // defaults to https://swapper.finance/api/v1
});

/** 10 USDC on Base → ETH on Arbitrum, unless overridden. */
async function quote() {
  const quote = await swapper.getQuote({
    fromChain: env.FROM_CHAIN ?? 8453,
    toChain: env.TO_CHAIN ?? 42161,
    fromToken: env.FROM_TOKEN ?? "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    toToken: env.TO_TOKEN ?? NATIVE_TOKEN_ADDRESS,
    fromAmount: env.FROM_AMOUNT ?? "10000000",
    fromAddress:
      env.FROM_ADDRESS ?? "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    // An integrator fee needs an API key; FEE_BPS=30 is 0.3%.
    fee: env.FEE_BPS ? feeFromBps(Number(env.FEE_BPS)) : undefined,
  });

  const { action, estimate, transactionRequest } = quote;
  console.log(
    `Quote ${quote.id} (${quote.type}), expires ${new Date(quote.expiresAt * 1000).toISOString()}`,
  );
  console.log(
    `  ${action.fromAmount} ${action.fromToken.symbol} on ${action.fromChainId}` +
      ` → ${estimate.toAmount} ${action.toToken.symbol} on ${action.toChainId}` +
      ` (min ${estimate.toAmountMin}, ~${estimate.executionDuration}s)`,
  );
  for (const fee of estimate.feeCosts) {
    console.log(
      `  ${fee.name}: ${fee.amount} ${fee.token.symbol} ($${fee.amountUSD})`,
    );
  }
  if (approvalNeeded(quote)) {
    console.log(
      `\n1. Approve ${estimate.approvalAddress} to spend ${action.fromAmount} of ${action.fromToken.address}` +
        " (if the current allowance is lower).",
    );
  }
  console.log(
    `\n${approvalNeeded(quote) ? "2" : "1"}. Send this transaction from ${action.fromAddress}:`,
  );
  console.log(JSON.stringify(transactionRequest, null, 2));
  console.log(
    `\nThen track it:  TX_HASH=<hash> FROM_CHAIN=${action.fromChainId} TO_CHAIN=${action.toChainId} npm start`,
  );
}

/** Polls until DONE or FAILED. Tracking is also what accrues your integrator fee. */
async function track(txHash) {
  console.log(`Tracking ${txHash}…`);
  const status = await swapper.waitForStatus(
    { txHash, fromChain: env.FROM_CHAIN, toChain: env.TO_CHAIN },
    {
      intervalMs: 5_000,
      onUpdate: (s) =>
        console.log(
          `  ${new Date().toISOString()}  ${s.status}${s.substatus ? ` / ${s.substatus}` : ""}`,
        ),
    },
  );
  console.log(
    `\nFinal: ${status.status} / ${status.substatus}: ${status.substatusMessage ?? ""}`,
  );
  if (status.receiving?.txLink)
    console.log(`Received: ${status.receiving.txLink}`);
  if (status.feeCosts) {
    for (const fee of status.feeCosts) {
      console.log(
        `  ${fee.name}: ${fee.amount} ${fee.token.symbol} ($${fee.amountUSD})`,
      );
    }
  }
}

try {
  if (env.TX_HASH) await track(env.TX_HASH);
  else await quote();
} catch (err) {
  if (!(err instanceof SwapperApiError)) throw err;
  console.error(
    `\nSwapper API error ${err.code} (HTTP ${err.status}): ${err.message}`,
  );
  console.error(`requestId: ${err.requestId}`);
  if (err.retryAfter !== undefined)
    console.error(`retry after: ${err.retryAfter}s`);
  if (err.lastStatus) console.error(`last status: ${err.lastStatus.status}`);
  process.exitCode = 1;
} finally {
  const rl = swapper.lastRateLimit;
  if (rl) {
    console.log(
      `\nRate limit: ${rl.remaining}/${rl.limit} left, resets ${new Date(rl.reset * 1000).toISOString()}`,
    );
  }
}
