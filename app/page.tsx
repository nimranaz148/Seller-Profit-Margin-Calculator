import ProfitCalculator from "./components/ProfitCalculator";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:py-16">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">E-commerce Profit Calculator</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          See your profit, margin and break-even price per unit instantly. Everything runs in your browser.
        </p>
      </header>
      <ProfitCalculator />
      <footer className="mt-8 text-center text-xs text-muted">
        Total cost = product + shipping + (price × fee%) + ads · Break-even = (product + shipping + ads) ÷ (1 − fee%)
      </footer>
    </main>
  );
}
