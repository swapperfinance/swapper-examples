import { DemoPage } from "@/components/demo/demo-page";
import { DepositCard } from "@/components/deposit-card";

export default function Page() {
  return (
    <DemoPage
      folder="nextjs-deposit-button"
      label="Demo: deposit button, Next.js"
      title="One button to accept deposits"
      intro="This demo shows the shortest way to take deposits in your app. A button opens the Swapper Finance window, your user pays with any token, by card or from an exchange, and USDC arrives on Base."
      steps={[
        {
          title: "Paste an address",
          text: "Use a wallet you control. In your app this is the address of the signed-in user.",
        },
        {
          title: "Click Deposit",
          text: "The payment window opens on top of the page, already loaded.",
        },
        {
          title: "Choose how to pay",
          text: "QR code, card or wallet. You pay nothing until you confirm.",
        },
      ]}
      code={{
        file: "components/deposit-button.tsx",
        text: "is the whole integration: one hook and one button.",
      }}
    >
      <DepositCard />
    </DemoPage>
  );
}
