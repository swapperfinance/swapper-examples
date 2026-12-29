import { useState } from "react";
import { SwapperDepositWidget, WidgetEventName } from "@swapper-finance/react";
import type {
  SwapperEvent,
  TransactionSuccessPayload,
} from "@swapper-finance/react";
import { AddressField } from "./AddressField";
import { WidgetPlaceholder } from "./WidgetPlaceholder";
import { destination, styles } from "./config";

export function DepositForm() {
  const [address, setAddress] = useState<string>();
  const [ready, setReady] = useState(false);
  const [received, setReceived] = useState<TransactionSuccessPayload>();

  const handleAddress = (next: string | undefined) => {
    setAddress(next);
    // Without an address the widget is removed, so the next one loads again.
    if (!next) setReady(false);
  };

  const handleEvent = (event: SwapperEvent) => {
    // The widget reports where it is as soon as it runs, also when it shows an error.
    if (event.type === WidgetEventName.NAVIGATION_STATE) setReady(true);

    // For the UI only. To credit a balance, use the transaction.completed webhook:
    // https://docs.swapper.finance/tracking-deposits/webhooks
    if (event.type === WidgetEventName.TRANSACTION_SUCCESS) {
      setReceived(event.data as TransactionSuccessPayload);
    }
  };

  return (
    <>
      <div className="card">
        <AddressField onChange={handleAddress} />
      </div>

      {received && (
        <p className="received" role="status">
          Deposit received
          {received.amountReceived &&
            `: ${received.amountReceived} ${received.tokenSymbol ?? ""}`}
        </p>
      )}

      <div className={ready ? "widget-slot" : "widget-slot loading"}>
        {/* Renders nothing until there is an address. */}
        <SwapperDepositWidget
          {...destination}
          styles={styles}
          depositWalletAddress={address}
          onEvent={handleEvent}
          className="widget"
        />
        {!ready && <WidgetPlaceholder loading={Boolean(address)} />}
      </div>
    </>
  );
}
