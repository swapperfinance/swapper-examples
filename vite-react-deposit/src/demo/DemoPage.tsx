import type { ReactNode } from "react";
import "@fontsource-variable/inter/opsz.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./demo.css";

const EXAMPLES = "https://github.com/swapperfinance/swapper-examples/tree/main";

/**
 * The page around the demo: the header and the text that explains it. It is only
 * decoration, so leave this folder out when you copy the code to your own app.
 */
export function DemoPage({
  folder,
  label,
  title,
  intro,
  steps,
  code,
  children,
}: {
  /** Folder of this example in the repository. */
  folder: string;
  label: string;
  title: string;
  intro: string;
  steps: { title: string; text: string }[];
  /** Where to look in the code. */
  code: { file: string; text: string };
  children: ReactNode;
}) {
  return (
    <div className="demo-page">
      <header className="demo-header">
        <a href="https://swapper.finance">
          <img
            src="/swapper.svg"
            alt="Swapper Finance"
            width={101}
            height={32}
          />
        </a>
        <nav>
          <a href="https://docs.swapper.finance/widget-integration/react-and-nextjs">
            Docs
          </a>
          <a href={`${EXAMPLES}/${folder}`}>Source code</a>
        </nav>
      </header>

      <main className="demo-main">
        <section className="demo-copy">
          <p className="demo-chip">{label}</p>
          <h1>{title}</h1>
          <p className="demo-intro">{intro}</p>
        </section>

        <section className="demo-stage" aria-label="Demo">
          {children}
          <p className="demo-real">
            Deposits in this demo are real. Start with a small amount.
          </p>
        </section>

        <section className="demo-how">
          <h2>Try it</h2>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="demo-code">
            In the code: <code>{code.file}</code> {code.text}
          </p>
        </section>
      </main>
    </div>
  );
}
