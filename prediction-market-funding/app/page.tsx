import { DemoPage } from "@/components/demo/demo-page";
import { Market } from "@/components/market";

export default function Page() {
  return (
    <DemoPage
      folder="prediction-market-funding"
      label="Demo: prediction market, Next.js + wagmi"
      title="Let traders use their Polymarket money"
      intro="Imagine that this is your prediction market. A trader wants to place a bet, but has no money here yet. The money is on Polymarket. This demo moves it to your market in one step, with no separate withdrawal."
      steps={[
        {
          title: "Connect your wallet",
          text: "Take the one you use on Polymarket. Connecting is free and moves nothing.",
        },
        {
          title: "Add funds",
          text: "Is your balance too low for the bet? Bring the missing part from Polymarket.",
        },
        {
          title: "Place the bet",
          text: "The balance updates and the bet button appears. The bet itself is pretend.",
        },
      ]}
      code={{
        file: "components/use-deposit.ts",
        text: "opens the window and hands it the connected wallet.",
      }}
    >
      <Market />
    </DemoPage>
  );
}
