"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type {
  CalculateCeilingMaterialsInput,
  CalculateCeilingMaterialsOutput,
} from "@/ai/flows/calculate-ceiling-materials";
import { calculateCeilingMaterials } from "@/ai/flows/calculate-ceiling-materials";

import { CalculatorForm } from "./calculator-form";
import { ResultsView } from "./results-view";

export function CalculatorView() {
  const [results, setResults] =
    useState<CalculateCeilingMaterialsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCalculate = async (data: CalculateCeilingMaterialsInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const materials = await calculateCeilingMaterials(data);
      setResults(materials);
    } catch (e) {
      const errorMessage =
        "Ocurrió un error durante el cálculo. Por favor, inténtelo de nuevo.";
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
          <CalculatorForm onCalculate={handleCalculate} isLoading={isLoading} />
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
