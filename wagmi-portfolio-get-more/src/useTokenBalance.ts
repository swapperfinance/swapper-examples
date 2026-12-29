import { erc20Abi, formatUnits } from "viem";
import type { Address } from "viem";
import { useBalance, useReadContract } from "wagmi";
import { NATIVE } from "./tokens";
import type { Token } from "./tokens";

/** Balance as text, or `undefined` while it loads or when the RPC fails. */
export function useTokenBalance(token: Token, owner: Address | undefined) {
  const isNative = token.address === NATIVE;
  const native = useBalance({
    address: owner,
    chainId: token.chain.id,
    query: { enabled: Boolean(owner) && isNative },
  });
  const erc20 = useReadContract({
    abi: erc20Abi,
    address: token.address,
    chainId: token.chain.id,
    functionName: "balanceOf",
    args: owner && [owner],
    query: { enabled: Boolean(owner) && !isNative },
  });

  const amount = isNative ? native.data?.value : erc20.data;
  if (amount === undefined) return undefined;
  return Number(formatUnits(amount, token.decimals)).toLocaleString("en-US", {
    maximumFractionDigits: 6,
  });
}
