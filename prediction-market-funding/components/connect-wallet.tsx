"use client";

import { useConnect, useConnection, useConnectors, useDisconnect } from "wagmi";

/** Lists the wallets found in the browser. No WalletConnect project id needed. */
export function ConnectWallet() {
  const connectors = useConnectors();
  const connect = useConnect();

  // The generic "Injected" entry is only for wallets that don't announce themselves.
  const named = connectors.filter((connector) => connector.id !== "injected");
  const wallets = named.length > 0 ? named : connectors;

  return (
    <div className="wallets">
      {wallets.map((connector) => (
        <button
          key={connector.uid}
          className="button wide"
          disabled={connect.isPending}
          onClick={() => connect.mutate({ connector })}
        >
          {connector.icon && (
            <img src={connector.icon} alt="" width={20} height={20} />
          )}
          Connect {connector.name === "Injected" ? "wallet" : connector.name}
        </button>
      ))}
      {connect.error && (
        <p className="error" role="alert">
          {connect.error.name === "UserRejectedRequestError"
            ? "You declined the connection."
            : "Could not connect. Install or unlock a browser wallet, then reload the page."}
        </p>
      )}
    </div>
  );
}

/** The connected address with a way to disconnect it. */
export function ConnectedWallet() {
  const { address } = useConnection();
  const disconnect = useDisconnect();
  if (!address) return null;

  return (
    <p className="connected">
      {address.slice(0, 6)}…{address.slice(-4)}
      <button onClick={() => disconnect.mutate()}>Disconnect</button>
    </p>
  );
}
