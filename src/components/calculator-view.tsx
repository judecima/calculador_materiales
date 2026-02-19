"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type {
  CalculateCeilingMaterialsInput,
  MaterialItem,
} from "@/ai/flows/calculate-ceiling-materials";
import { calculateCeilingMaterials } from "@/ai/flows/calculate-ceiling-materials";
import type {
    CalculateDrywallMaterialsInput,
} from "@/ai/flows/calculate-partition-materials";
import { calculateDrywallMaterials } from "@/ai/flows/calculate-partition-materials";
import type { CalculateSteelFrameMaterialsInput } from "@/ai/flows/calculate-steel-frame-materials";
import { calculateSteelFrameMaterials } from "@/ai/flows/calculate-steel-frame-materials";

import { CeilingCalculatorForm } from "./calculator-form";
import { DrywallCalculatorForm } from "./partition-calculator-form";
import { SteelFrameCalculatorForm } from "./steel-frame-calculator-form";
import { ResultsView } from "./results-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CalculatorView() {
  const [results, setResults] =
    useState<MaterialItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ceiling");


  const handleCalculate = async (
    data: any, 
    calculatorFn: (data: any) => Promise<any>, 
    type: string
  ) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setActiveTab(type);

    try {
      const materials = await calculatorFn(data);
      setResults(materials);
    } catch (e) {
      const errorMessage =
        `Ocurrió un error durante el cálculo de ${type}. Por favor, inténtelo de nuevo.`;
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error de Cálculo",
        description: errorMessage,
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2">
          <Tabs defaultValue="ceiling" className="w-full" onValueChange={val => setResults(null)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="ceiling">Cielo Raso</TabsTrigger>
              <TabsTrigger value="drywall">Drywall</TabsTrigger>
              <TabsTrigger value="steelFrame">Steel Frame</TabsTrigger>
            </TabsList>
            <TabsContent value="ceiling">
              <CeilingCalculatorForm onCalculate={(data) => handleCalculate(data, calculateCeilingMaterials, 'cielo raso')} isLoading={isLoading && activeTab === 'ceiling'} />
            </TabsContent>
            <TabsContent value="drywall">
              <DrywallCalculatorForm onCalculate={(data) => handleCalculate(data, calculateDrywallMaterials, 'drywall')} isLoading={isLoading && activeTab === 'drywall'} />
            </TabsContent>
            <TabsContent value="steelFrame">
              <SteelFrameCalculatorForm onCalculate={(data) => handleCalculate(data, calculateSteelFrameMaterials, 'steel frame')} isLoading={isLoading && activeTab === 'steelFrame'} />
            </TabsContent>
          </Tabs>
        </div>
        <div className="lg:col-span-3">
          <ResultsView
            results={results}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
