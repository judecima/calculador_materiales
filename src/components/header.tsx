import { Logo } from "@/components/icons";

export function AppHeader() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
      <div className="container mx-auto max-w-7xl flex items-center justify-between">
        <Logo />
        <p className="text-sm text-muted-foreground font-medium">by Redarquimax</p>
      </div>
    </header>
  );
}
