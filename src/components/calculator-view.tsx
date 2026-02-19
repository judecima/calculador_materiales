"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type {
  CalculateCeilingMaterialsInput,
  MaterialItem,
} from "@/ai/flows/calculate-ceiling-materials";
import { calculateCeilingMaterials } from "@/ai/flows/calculate-ceiling-materials";
import type {
    CalculatePartitionMaterialsInput,
} from "@/ai/flows/calculate-partition-materials";
import { calculatePartitionMaterials } from "@/ai/flows/calculate-partition-materials";

import { CeilingCalculatorForm } from "./calculator-form";
import { PartitionCalculatorForm } from "./partition-calculator-form";
import { ResultsView } from "./results-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CalculatorView() {
  const [results, setResults] =
    useState<MaterialItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCeilingCalculate = async (data: CalculateCeilingMaterialsInput) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    try {
      const materials = await calculateCeilingMaterials(data);
      setResults(materials);
    } catch (e) {
      const errorMessage =
        "Ocurrió un error durante el cálculo de cielo raso. Por favor, inténtelo de nuevo.";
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

  const handlePartitionCalculate = async (data: CalculatePartitionMaterialsInput) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    try {
      const materials = await calculatePartitionMaterials(data);
      setResults(materials);
    } catch (e) {
      const errorMessage =
        "Ocurrió un error durante el cálculo de tabique. Por favor, inténtelo de nuevo.";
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
          <Tabs defaultValue="ceiling" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="ceiling">Cielo Raso</TabsTrigger>
              <TabsTrigger value="partition">Tabiquería</TabsTrigger>
            </TabsList>
            <TabsContent value="ceiling">
              <CeilingCalculatorForm onCalculate={handleCeilingCalculate} isLoading={isLoading} />
            </TabsContent>
            <TabsContent value="partition">
              <PartitionCalculatorForm onCalculate={handlePartitionCalculate} isLoading={isLoading} />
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
