import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSwapperDeposit, WidgetEventName } from "@swapper-finance/react";
import { useConnection, useWalletClient } from "wagmi";
import { ConnectedWallet, ConnectWallet } from "./ConnectWallet";
import { tokens } from "./tokens";
import type { Token } from "./tokens";
import { useTokenBalance } from "./useTokenBalance";
import { styles } from "./widgetStyles";

export function Portfolio() {
  const { address } = useConnection();
  const { data: walletClient } = useWalletClient({
    // Take the wallet as it is, also when it is on a chain this app does not use.
    // The widget asks to switch the chain when it has to.
    assertChainId: false,
  });
  const queryClient = useQueryClient();

  // One hook for the whole list: every row opens the same preloaded window.
  const { open, ready, setSigner } = useSwapperDeposit({
    dstChainId: String(tokens[0].chain.id),
    dstTokenAddr: tokens[0].address,
    depositWalletAddress: address,
    styles,
    // integratorId: "your-id", // needed for webhooks: https://swapper.finance/dashboard
    onEvent: (event) => {
      // Something arrived, so read the balances again.
      if (event.type === WidgetEventName.TRANSACTION_SUCCESS) {
        void queryClient.invalidateQueries();
      }
    },
  });

  // Pay with the wallet that is already connected here.
  useEffect(() => {
    setSigner(walletClient ?? null);
  }, [walletClient, setSigner]);

  return (
    <div className="card">
      <div className="card-top">
        <h2>Your tokens</h2>
        <ConnectedWallet />
      </div>

      {!address && (
        <div className="connect-panel">
          <p>Connect a wallet to see its balances.</p>
          <ConnectWallet />
        </div>
      )}

      <ul className="tokens">
        {tokens.map((token) => (
          <TokenRow
            key={`${token.chain.id}:${token.address}`}
            token={token}
            owner={address}
            disabled={!ready}
            onGetMore={() =>
              open({
                dstChainId: String(token.chain.id),
                dstTokenAddr: token.address,
              })
            }
          />
        ))}
      </ul>
    </div>
  );
}

function TokenRow({
  token,
  owner,
  disabled,
  onGetMore,
}: {
  token: Token;
  owner: `0x${string}` | undefined;
  disabled: boolean;
  onGetMore: () => void;
}) {
  const balance = useTokenBalance(token, owner);

  return (
    <li>
      <span className="token-mark" aria-hidden="true">
        {token.symbol[0]}
      </span>
      <div>
        <strong>{token.symbol}</strong>
        <small>{token.chain.name}</small>
      </div>
      <span className="balance">{balance ?? "–"}</span>
      <button
        className="button secondary"
        disabled={disabled}
        onClick={onGetMore}
        aria-label={`Get more ${token.symbol} on ${token.chain.name}`}
      >
        Get more
      </button>
    </li>
  );
}
