import type { Address } from "viem";
import { arbitrum, base, polygon } from "wagmi/chains";

/** Swapper Finance uses this address for a chain's native token. */
export const NATIVE: Address = "0x0000000000000000000000000000000000000000";

/** The tokens on the list. Add your own; the chain must also be in wagmi.ts. */
export const tokens = [
  { symbol: "ETH", chain: base, address: NATIVE, decimals: 18 },
  {
    symbol: "USDC",
    chain: base,
    address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    decimals: 6,
  },
  {
    symbol: "cbBTC",
    chain: base,
    address: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
    decimals: 8,
  },
  {
    symbol: "ARB",
    chain: arbitrum,
    address: "0x912CE59144191C1204E64559FE8253a0e49E6548",
    decimals: 18,
  },
  { symbol: "POL", chain: polygon, address: NATIVE, decimals: 18 },
] as const;

export type Token = (typeof tokens)[number];
