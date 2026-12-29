"use client";

import { useState } from "react";
import { ConnectedWallet } from "./connect-wallet";
import { Funding } from "./funding";

/** A made-up market. In your app this comes from your own backend. */
const QUESTION = "Will it rain in London tomorrow?";
const PRICES = { Yes: 0.62, No: 0.38 };
const STAKES = [5, 20, 50];

export type Side = keyof typeof PRICES;

export function Market() {
  const [side, setSide] = useState<Side>("Yes");
  const [stake, setStake] = useState(STAKES[0]!);

  return (
    <div className="card market">
      <div className="card-top">
        <p className="tag">Example market</p>
        <ConnectedWallet />
      </div>
      <h2>{QUESTION}</h2>

      <fieldset>
        <legend>Your pick</legend>
        {(["Yes", "No"] as const).map((option) => (
          <button
            key={option}
            className="choice"
            aria-pressed={side === option}
            onClick={() => setSide(option)}
          >
            {option} <span>{Math.round(PRICES[option] * 100)}%</span>
          </button>
        ))}
      </fieldset>

      <fieldset>
        <legend>Your bet</legend>
        {STAKES.map((amount) => (
          <button
            key={amount}
            className="choice"
            aria-pressed={stake === amount}
            onClick={() => setStake(amount)}
          >
            ${amount}
          </button>
        ))}
      </fieldset>

      <p className="payout">
        You get if you are right
        <strong>${(stake / PRICES[side]).toFixed(2)}</strong>
      </p>

      <Funding side={side} stake={stake} />
    </div>
  );
}
