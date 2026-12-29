"use client";

import { useEffect } from "react";
import { useSwapperDeposit, WidgetEventName } from "@swapper-finance/react";
import type { SupportedDepositOption } from "@swapper-finance/react";
import { useConnection, useWalletClient } from "wagmi";
import { destination, styles } from "@/deposit.config";

/** A deposit window for the connected wallet, with a fixed set of payment methods. */
export function useDeposit(
  supportedDepositOptions: SupportedDepositOption[],
  onDeposit: () => void,
) {
  const { address } = useConnection();
  const { data: walletClient } = useWalletClient({
    // Take the wallet as it is, also when it is on a chain this app does not use.
    // The widget asks to switch the chain when it has to.
    assertChainId: false,
  });
  const { open, ready, setSigner } = useSwapperDeposit({
    ...destination,
    styles,
    depositWalletAddress: address,
    supportedDepositOptions,
    onEvent: (event) => {
      if (event.type === WidgetEventName.TRANSACTION_SUCCESS) onDeposit();
    },
  });

  // Payments are approved in the wallet that is already connected here.
  // Taking money out of a Polymarket account needs its signature.
  useEffect(() => {
    setSigner(walletClient ?? null);
  }, [walletClient, setSigner]);

  return { open, ready };
}
