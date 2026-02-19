import { AppHeader } from "@/components/header";
import { CalculatorView } from "@/components/calculator-view";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background font-body text-foreground">
      <AppHeader />
      <main className="flex-1">
        <CalculatorView />
      </main>
    </div>
  );
}
