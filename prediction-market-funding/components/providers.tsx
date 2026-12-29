"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createConfig, http, injected, WagmiProvider } from "wagmi";
import { base, polygon } from "wagmi/chains";

// Polymarket accounts live on Polygon, the deposit arrives on Base.
const config = createConfig({
  chains: [base, polygon],
  connectors: [injected()],
  ssr: true,
  // Public RPCs are fine for a demo. Use your own RPC URLs in production.
  transports: { [base.id]: http(), [polygon.id]: http() },
});

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
