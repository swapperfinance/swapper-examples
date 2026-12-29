import type { SwapperStyles } from "@swapper-finance/react";

/**
 * What you receive, and on which chain. Users can pay with any token on any
 * chain; it arrives as this one.
 */
export const destination = {
  dstChainId: "8453", // Base
  dstTokenAddr: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC
  // integratorId: "your-id", // needed for webhooks: https://swapper.finance/dashboard
} as const;

/**
 * How to read and show the user's balance. Must describe the token above, and
 * the token should be worth one dollar, because the stakes are in dollars. The
 * chain must also be in components/providers.tsx.
 */
export const token = { symbol: "USDC", decimals: 6 };

/** The widget in the colors of this page. Leave it out for the default look. */
export const styles = {
  themeMode: "dark",
  componentStyles: {
    backgroundColor: "#18191C",
    surfaceColor: "#202125",
    surfaceAltColor: "#2A2B30",
    primaryColor: "#E5E5E6",
    primaryButtonTextColor: "#101114",
  },
} satisfies SwapperStyles;
