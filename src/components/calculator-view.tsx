"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  calculateCeilingMaterials,
  calculateDrywallMaterials,
  calculateSteelFrameMaterials,
  calculateSuspendedCeilingMaterials,
  type MaterialItem,
} from "@/lib/calculators";

import { CeilingCalculatorForm } from "./calculator-form";
import { DrywallCalculatorForm } from "./partition-calculator-form";
import { SteelFrameCalculatorForm } from "./steel-frame-calculator-form";
import { SuspendedCeilingCalculatorForm } from "./suspended-ceiling-calculator-form";
import { ResultsView } from "./results-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export function CalculatorView() {
  const [results, setResults] = useState<MaterialItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [area, setArea] = useState<number | null>(null);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ceiling");

  const handleCalculate = (
    data: any,
    type: "ceiling" | "drywall" | "steelFrame" | "suspendedCeiling"
  ) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setArea(null);
    setActiveTab(type);

    setTimeout(() => {
      try {
        let materials: MaterialItem[] = [];
        let calculatedArea = 0;
        if (type === "ceiling") {
          materials = calculateCeilingMaterials(data);
          calculatedArea = data.area;
        } else if (type === "suspendedCeiling") {
          materials = calculateSuspendedCeilingMaterials(data);
          calculatedArea = data.area;
        } else if (type === "drywall") {
          materials = calculateDrywallMaterials(data);
          calculatedArea = data.length * data.height;
        } else if (type === "steelFrame") {
          materials = calculateSteelFrameMaterials(data);
          calculatedArea = data.length * data.height;
        }
        setResults(materials);
        setArea(calculatedArea);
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

  const getCalculatorName = (tab: string) => {
    switch (tab) {
      case "ceiling":
        return "Cielo Raso Junta Tomada";
      case "suspendedCeiling":
        return "Cielo Raso Desmontable 60x60";
      case "drywall":
        return "Drywall";
      case "steelFrame":
        return "Steel Frame";
      default:
        return "";
    }
  };

  const handleExport = (format: "excel" | "pdf") => {
    if (!results || area === null) return;

    const calculatorName = getCalculatorName(activeTab);
    const hasConsumptionRate =
      (activeTab === "ceiling" || activeTab === "suspendedCeiling") &&
      results[0]?.consumptionRate !== undefined;

    const head = hasConsumptionRate
      ? [["Material", "Consumo x m²", "Total con Desperdicio", "Unidad"]]
      : [["Material", "Cantidad", "Unidad"]];

    const body = results.map((item) => {
      if (hasConsumptionRate) {
        return [
          item.description,
          item.consumptionRate?.toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 3,
          }) ?? "-",
          item.quantity.toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          item.unit,
        ];
      }
      return [
        item.description,
        item.quantity.toLocaleString("es-AR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
        item.unit,
      ];
    });

    if (format === "pdf") {
      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.text(`Resumen de Materiales - ${calculatorName}`, 14, 22);
      doc.setFontSize(11);
      doc.text(`Superficie del Proyecto: ${area.toFixed(2)} m²`, 14, 30);

      autoTable(doc, {
        startY: 35,
        head: head,
        body: body,
        theme: "grid",
        headStyles: { fillColor: [255, 0, 0] },
      });

      doc.save(`Calculo_Materiales_${calculatorName.replace(/ /g, "_")}.pdf`);
    } else {
      // Excel
      const data = results.map((item) => {
        if (hasConsumptionRate) {
          return {
            Material: item.description,
            "Consumo x m²": item.consumptionRate,
            "M² del Proyecto": area,
            "Total con Desperdicio": item.quantity,
            Unidad: item.unit,
          };
        }
        return {
          Material: item.description,
          Cantidad: item.quantity,
          Unidad: item.unit,
        };
      });

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Materiales");

      const cols = Object.keys(data[0]);
      const colWidths = cols.map((col) => ({
        wch: Math.max(
          ...data.map((row) => row[col]?.toString().length ?? 10),
          col.length
        ),
      }));
      worksheet["!cols"] = colWidths;

      XLSX.writeFile(
        workbook,
        `Calculo_Materiales_${calculatorName.replace(/ /g, "_")}.xlsx`
      );
    }
  };

  const onTabChange = (value: string) => {
    setActiveTab(value);
    setResults(null);
    setError(null);
    setArea(null);
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2">
          <Tabs
            defaultValue="ceiling"
            className="w-full"
            onValueChange={onTabChange}
            value={activeTab}
          >
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="ceiling">Junta Tomada</TabsTrigger>
              <TabsTrigger value="suspendedCeiling">Desmontable 60x60</TabsTrigger>
              <TabsTrigger value="drywall">Drywall</TabsTrigger>
              <TabsTrigger value="steelFrame">Steel Frame</TabsTrigger>
            </TabsList>
            <TabsContent value="ceiling">
              <CeilingCalculatorForm
                onCalculate={(data) => handleCalculate(data, "ceiling")}
                isLoading={isLoading && activeTab === "ceiling"}
              />
            </TabsContent>
            <TabsContent value="suspendedCeiling">
              <SuspendedCeilingCalculatorForm
                onCalculate={(data) => handleCalculate(data, "suspendedCeiling")}
                isLoading={isLoading && activeTab === "suspendedCeiling"}
              />
            </TabsContent>
            <TabsContent value="drywall">
              <DrywallCalculatorForm
                onCalculate={(data) => handleCalculate(data, "drywall")}
                isLoading={isLoading && activeTab === "drywall"}
              />
            </TabsContent>
            <TabsContent value="steelFrame">
              <SteelFrameCalculatorForm
                onCalculate={(data) => handleCalculate(data, "steelFrame")}
                isLoading={isLoading && activeTab === "steelFrame"}
              />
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
            onExportExcel={() => handleExport("excel")}
            onExportPDF={() => handleExport("pdf")}
          />
        </div>
      </div>
    </div>
  );
}
