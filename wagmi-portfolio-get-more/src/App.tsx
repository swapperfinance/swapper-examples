import { DemoPage } from "./demo/DemoPage";
import { Portfolio } from "./Portfolio";

export function App() {
  return (
    <DemoPage
      folder="wagmi-portfolio-get-more"
      label="Demo: portfolio, React + wagmi"
      title="“Get more” next to every token"
      intro="This demo shows how a wallet or a portfolio app can let people top up any token on the list. Every button opens the same payment window, already set to that token. They pay with any other token, by card or from an exchange."
      steps={[
        {
          title: "Connect a wallet",
          text: "The page reads your balances. Connecting is free and moves nothing.",
        },
        {
          title: "Click Get more",
          text: "The window knows the token, the chain and your wallet.",
        },
        {
          title: "Watch the balance",
          text: "After a deposit the list reads the balances again on its own.",
        },
      ]}
      code={{
        file: "src/Portfolio.tsx",
        text: "has one hook for the whole list.",
      }}
    >
      <Portfolio />
    </DemoPage>
  );
}
