"use client";

import { useSwapperDeposit } from "@swapper-finance/react";
import { destination, styles } from "@/deposit.config";

/** Opens the deposit window. Stays disabled until there is an address. */
export function DepositButton({ address }: { address?: string }) {
  const { open, ready } = useSwapperDeposit({
    ...destination,
    styles,
    depositWalletAddress: address,
  });

  return (
    <button className="button wide" disabled={!ready} onClick={() => open()}>
      Deposit
    </button>
  );
}
