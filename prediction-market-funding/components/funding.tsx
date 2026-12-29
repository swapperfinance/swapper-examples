"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { erc20Abi, parseUnits } from "viem";
import { useConnection, useReadContract } from "wagmi";
import { destination, token } from "@/deposit.config";
import { ConnectWallet } from "./connect-wallet";
import type { Side } from "./market";
import { useDeposit } from "./use-deposit";

const STEPS = ["Connect", "Add funds", "Bet"];
const CENT = 10n ** BigInt(token.decimals - 2);

/** Two decimals. Balances are rounded down, so we never show more than there is. */
const formatCents = (cents: bigint) =>
  `${(Number(cents) / 100).toFixed(2)} ${token.symbol}`;

/** Takes the user from no money to a placed bet, one step at a time. */
export function Funding({ side, stake }: { side: Side; stake: number }) {
  const { address } = useConnection();
  const {
    data: balance,
    isError,
    refetch,
  } = useReadContract({
    abi: erc20Abi,
    address: destination.dstTokenAddr,
    chainId: Number(destination.dstChainId),
    functionName: "balanceOf",
    args: address && [address],
    // The RPC client already retries on its own, so one more try is enough.
    query: { enabled: Boolean(address), retry: 1 },
  });

  // Two windows, each with its own payment methods. With a single method the
  // window opens straight on it. Both stay mounted when the balance changes, so
  // the user still sees the confirmation after a deposit.
  const refresh = () => void refetch();
  const polymarket = useDeposit(["depositFromPolymarket"], refresh);
  const otherWays = useDeposit(
    ["transferCrypto", "depositWithCash", "walletDeposit"],
    refresh,
  );

  // Remembers which bet was placed, so another pick or amount starts over.
  const bet = `$${stake} on ${side}`;
  const [placedBet, setPlacedBet] = useState<string>();

  if (!address) {
    return (
      <Step
        number={1}
        title="Connect your Polymarket wallet"
        text={`Your balance on this market is the ${token.symbol} on Base in that wallet.`}
      >
        <ConnectWallet />
      </Step>
    );
  }

  // Don't ask for a deposit before we know that one is needed.
  if (balance === undefined) {
    return isError ? (
      <Step
        number={2}
        title="Could not read your balance"
        text="The network did not answer."
      >
        <button className="button secondary wide" onClick={refresh}>
          Try again
        </button>
      </Step>
    ) : (
      <Step number={2} title="Checking your balance…" text="One moment." />
    );
  }

  const cost = parseUnits(String(stake), token.decimals);
  if (balance < cost) {
    const missing = (cost - balance + CENT - 1n) / CENT;
    return (
      <Step
        number={2}
        title={`You need ${formatCents(missing)} more`}
        text={`The bet costs $${stake} and you have ${formatCents(balance / CENT)} here. Bring the rest from Polymarket, starting from 2 USD.`}
      >
        <button
          className="button wide"
          disabled={!polymarket.ready}
          onClick={() => polymarket.open()}
        >
          Add funds from Polymarket
        </button>
        <button
          className="button secondary wide"
          disabled={!otherWays.ready}
          onClick={() => otherWays.open()}
        >
          Use a card, an exchange or a wallet
        </button>
      </Step>
    );
  }

  if (placedBet === bet) {
    return (
      <Step
        number={4}
        title="That is the whole flow"
        text="This is a demo, so no bet was placed and no money was taken."
      >
        <button
          className="button secondary wide"
          onClick={() => setPlacedBet(undefined)}
        >
          Start over
        </button>
      </Step>
    );
  }

  return (
    <Step
      number={3}
      title="You are ready to bet"
      text={`You have ${formatCents(balance / CENT)} here.`}
    >
      {/* Your app places the order here. */}
      <button className="button wide" onClick={() => setPlacedBet(bet)}>
        Bet {bet}
      </button>
    </Step>
  );
}

function Step({
  number,
  title,
  text,
  children,
}: {
  /** The current step. One more than the last step means that all are done. */
  number: number;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <div className="funding">
      <ol className="progress">
        {STEPS.map((step, index) => (
          <li
            key={step}
            className={index + 1 < number ? "done" : undefined}
            aria-current={index + 1 === number ? "step" : undefined}
          >
            {step}
          </li>
        ))}
      </ol>
      <div role="status">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      {children && <div className="actions">{children}</div>}
    </div>
  );
}
