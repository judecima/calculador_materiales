"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  calculateCeilingMaterials,
  calculateDrywallMaterials,
  calculateSteelFrameMaterials,
  type MaterialItem
} from "@/lib/calculators";

import { CeilingCalculatorForm } from "./calculator-form";
import { DrywallCalculatorForm } from "./partition-calculator-form";
import { SteelFrameCalculatorForm } from "./steel-frame-calculator-form";
import { ResultsView } from "./results-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CalculatorView() {
  const [results, setResults] = useState<MaterialItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [area, setArea] = useState<number | null>(null);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ceiling");


  const handleCalculate = (
    data: any,
    type: 'ceiling' | 'drywall' | 'steelFrame'
  ) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setArea(null);
    setActiveTab(type);

    // Simulate calculation time
    setTimeout(() => {
        try {
            let materials: MaterialItem[] = [];
            if (type === 'ceiling') {
                materials = calculateCeilingMaterials(data);
                setArea(data.area);
            } else if (type === 'drywall') {
                materials = calculateDrywallMaterials(data);
                setArea(data.length * data.height);
            } else if (type === 'steelFrame') {
                materials = calculateSteelFrameMaterials(data);
                 setArea(data.length * data.height);
            }
            setResults(materials);
        } catch (e: any) {
            const errorMessage = `Ocurrió un error durante el cálculo. Por favor, revise los valores ingresados.`;
            setError(errorMessage);
            toast({
                variant: "destructive",
                title: "Error de Cálculo",
                description: e.message || errorMessage,
            });
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, 500);
  };
  
  const onTabChange = (value: string) => {
    setActiveTab(value);
    setResults(null);
    setError(null);
    setArea(null);
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2">
          <Tabs defaultValue="ceiling" className="w-full" onValueChange={onTabChange} value={activeTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="ceiling">Cielo Raso</TabsTrigger>
              <TabsTrigger value="drywall">Drywall</TabsTrigger>
              <TabsTrigger value="steelFrame">Steel Frame</TabsTrigger>
            </TabsList>
            <TabsContent value="ceiling">
              <CeilingCalculatorForm onCalculate={(data) => handleCalculate(data, 'ceiling')} isLoading={isLoading && activeTab === 'ceiling'} />
            </TabsContent>
            <TabsContent value="drywall">
              <DrywallCalculatorForm onCalculate={(data) => handleCalculate(data, 'drywall')} isLoading={isLoading && activeTab === 'drywall'} />
            </TabsContent>
            <TabsContent value="steelFrame">
              <SteelFrameCalculatorForm onCalculate={(data) => handleCalculate(data, 'steelFrame')} isLoading={isLoading && activeTab === 'steelFrame'} />
            </TabsContent>
          </Tabs>
        </div>
        <div className="lg:col-span-3">
          <ResultsView
            results={results}
            isLoading={isLoading}
            error={error}
            activeCalculator={activeTab}
            area={area}
          />
        </div>
      </div>
    </div>
  );
}
