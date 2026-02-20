"use client";

import * as React from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/icons";
import { CalculatorView } from "@/components/calculator-view";
import { Layers3, Grid3x3, SquareStack } from "lucide-react";

type CalculatorType = "ceiling" | "suspendedCeiling" | "suspendedCeiling120x60" | "revestimiento" | "revestimientoOmega" | "pvcSlats" | "tabique";

const calculatorOptions: {
  id: CalculatorType;
  label: string;
  icon: React.ElementType;
}[] = [
  { id: "ceiling", label: "Junta Tomada", icon: Layers3 },
  { id: "suspendedCeiling", label: "Desmontable 60x60", icon: Grid3x3 },
  { id: "suspendedCeiling120x60", label: "Desmontable 120x60", icon: Grid3x3 },
  { id: "revestimiento", label: "Revestimiento 35mm", icon: SquareStack },
  { id: "revestimientoOmega", label: "Revestimiento con Omega", icon: SquareStack },
  { id: "pvcSlats", label: "Tablillas PVC", icon: SquareStack },
  { id: "tabique", label: "Tabique Junta Tomada", icon: Layers3 },
];

export default function DashboardPage() {
  const [activeCalculator, setActiveCalculator] = React.useState<CalculatorType>("ceiling");

  const activeCalculatorLabel = calculatorOptions.find(opt => opt.id === activeCalculator)?.label || "";

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {calculatorOptions.map((option) => (
              <SidebarMenuItem key={option.id}>
                <SidebarMenuButton
                  onClick={() => setActiveCalculator(option.id)}
                  isActive={activeCalculator === option.id}
                  tooltip={option.label}
                >
                  <option.icon />
                  <span>{option.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <p className="text-xs text-sidebar-foreground/70 p-2 group-data-[collapsible=icon]:hidden">
            by Redarquimax
          </p>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center gap-2 border-b p-2 h-14 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
          <SidebarTrigger />
          <h2 className="text-lg font-semibold">{activeCalculatorLabel}</h2>
        </header>
        <main className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <CalculatorView activeCalculator={activeCalculator} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
