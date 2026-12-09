import ProfitCalculator from "./components/ProfitCalculator";

const CHIPS = ["Instant results", "100% in your browser", "No sign-up"];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-3xl sm:mb-14">
        <p className="font-mono text-xs tracking-[0.2em] text-lime uppercase">{"// Unit economics calculator"}</p>
        <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          Know what you{" "}
          <em className="font-serif font-normal text-lime italic">actually</em> make on every sale.
        </h1>
        <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">
          Plug in your price and costs. Get net profit, margin and break-even price per unit as you type.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {CHIPS.map((c) => (
            <li
              key={c}
              className="flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs text-muted"
            >
              <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </header>

      <ProfitCalculator />

      <footer className="mt-14 flex flex-col gap-4 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p>total_cost = product + shipping + price × fee% + ads</p>
          <p>break_even = (product + shipping + ads) ÷ (1 − fee%)</p>
        </div>
        <p>Next.js · TypeScript · Tailwind</p>
      </footer>
    </main>
  );
}
