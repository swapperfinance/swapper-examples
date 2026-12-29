import { DemoPage } from "./demo/DemoPage";
import { DepositForm } from "./DepositForm";

export function App() {
  return (
    <DemoPage
      folder="vite-react-deposit"
      label="Demo: embedded widget, React + Vite"
      title="The deposit form, right in your page"
      intro="This demo shows the Swapper Finance widget as a part of the page instead of a window on top of it. Use it for a Deposit page or as a step in your sign-up. Your user pays with any token, by card or from an exchange, and USDC arrives on Base."
      steps={[
        {
          title: "Paste an address",
          text: "Use a wallet you control. The widget starts loading right away.",
        },
        {
          title: "Pay in the widget",
          text: "QR code, card or wallet. You pay nothing until you confirm.",
        },
        {
          title: "See the message",
          text: "When the deposit arrives, the widget tells the page and a green message appears.",
        },
      ]}
      code={{
        file: "src/DepositForm.tsx",
        text: "has the widget, its loading state and its events.",
      }}
    >
      <DepositForm />
    </DemoPage>
  );
}
