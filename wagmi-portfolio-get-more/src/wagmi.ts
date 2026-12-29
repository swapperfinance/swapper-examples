import { createConfig, http, injected } from "wagmi";
import { arbitrum, base, polygon } from "wagmi/chains";

export const wagmiConfig = createConfig({
  chains: [base, arbitrum, polygon],
  connectors: [injected()],
  // Public RPCs are fine for a demo. Use your own RPC URLs in production.
  transports: {
    [base.id]: http(),
    [arbitrum.id]: http(),
    [polygon.id]: http(),
  },
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}
