"use client";

import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import {
  calculateCeilingMaterials,
  calculateDrywallMaterials,
  calculateSteelFrameMaterials,
  calculateSuspendedCeilingMaterials,
  calculateSuspendedCeiling120x60Materials,
  calculateRevestimientoMaterials,
  calculateRevestimientoOmegaMaterials,
  calculatePvcSlatsMaterials,
  type MaterialItem,
} from "@/lib/calculators";

import { CeilingCalculatorForm } from "./calculator-form";
import { DrywallCalculatorForm } from "./partition-calculator-form";
import { SteelFrameCalculatorForm } from "./steel-frame-calculator-form";
import { SuspendedCeilingCalculatorForm } from "./suspended-ceiling-calculator-form";
import { ResultsView } from "./results-view";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

type CalculatorType = "ceiling" | "suspendedCeiling" | "suspendedCeiling120x60" | "revestimiento" | "revestimientoOmega" | "pvcSlats" | "drywall" | "steelFrame";

export function CalculatorView({ activeCalculator }: { activeCalculator: CalculatorType }) {
  const [results, setResults] = React.useState<MaterialItem[] | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [area, setArea] = React.useState<number | null>(null);
  const { toast } = useToast();
  const [lastCalculatedType, setLastCalculatedType] = React.useState<CalculatorType | null>(null);

  React.useEffect(() => {
    setResults(null);
    setError(null);
    setArea(null);
  }, [activeCalculator]);


  const handleCalculate = (
    data: any,
    type: CalculatorType
  ) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setArea(null);
    setLastCalculatedType(type);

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
        } else if (type === "suspendedCeiling120x60") {
          materials = calculateSuspendedCeiling120x60Materials(data);
          calculatedArea = data.area;
        } else if (type === "revestimiento") {
          materials = calculateRevestimientoMaterials(data);
          calculatedArea = data.area;
        } else if (type === "revestimientoOmega") {
          materials = calculateRevestimientoOmegaMaterials(data);
          calculatedArea = data.area;
        } else if (type === "pvcSlats") {
            materials = calculatePvcSlatsMaterials(data);
            calculatedArea = data.area;
        } else if (type === "drywall") {
          materials = calculateDrywallMaterials(data);
          calculatedArea = data.length * data.height;
        } else if (type === "steelFrame") {
          materials = calculateSteelFrameMaterials(data);
          calculatedArea = data.length * data.height;
        }
        setResults(materials.map(m => ({
          ...m,
          quantity: Math.ceil(m.quantity),
          quantityWithoutWaste: parseFloat(m.quantityWithoutWaste?.toFixed(2) ?? '0')
        })));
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
      case "suspendedCeiling120x60":
        return "Cielo Raso Desmontable 120x60";
      case "revestimiento":
        return "Revestimiento 35mm";
      case "revestimientoOmega":
        return "Revestimiento con Omega";
      case "pvcSlats":
        return "Tablillas de PVC en Galerias";
      case "drywall":
        return "Drywall";
      case "steelFrame":
        return "Steel Frame";
      default:
        return "";
    }
  };

  const handleExport = (format: "excel" | "pdf") => {
    if (!results || area === null || lastCalculatedType === null) return;
  
    const calculatorName = getCalculatorName(lastCalculatedType);
    const hasConsumptionRate = results[0]?.consumptionRate !== undefined;
  
    const head = hasConsumptionRate
      ? [["Material", "Consumo x m²", "Cantidad sin Desperdicio", "Total con Desperdicio", "Unidad"]]
      : [["Material", "Cantidad sin Desperdicio", "Total con Desperdicio", "Unidad"]];
  
    const body = results.map((item) => {
      const baseRow = [
        item.description,
        item.quantityWithoutWaste?.toLocaleString("es-AR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }) ?? "-",
        item.quantity.toLocaleString("es-AR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
        item.unit,
      ];
      if (hasConsumptionRate) {
        baseRow.splice(1, 0, item.consumptionRate?.toLocaleString("es-AR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 3,
        }) ?? "-");
      }
      return baseRow;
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
            "Material": item.description,
            "Consumo x m²": item.consumptionRate,
            "M² del Proyecto": area,
            "Cantidad sin Desperdicio": item.quantityWithoutWaste,
            "Total con Desperdicio": item.quantity,
            "Unidad": item.unit,
          };
        }
        return {
          "Material": item.description,
          "Cantidad sin Desperdicio": item.quantityWithoutWaste,
          "Total con Desperdicio": item.quantity,
          "Unidad": item.unit,
        };
      });
  
      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Materiales");
  
      const cols = Object.keys(data[0]);
      const colWidths = cols.map((col) => ({
        wch: Math.max(
          ...data.map((row) => (row as any)[col]?.toString().length ?? 10),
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
  

  const renderForm = () => {
    switch (activeCalculator) {
      case "ceiling":
        return (
          <CeilingCalculatorForm
            onCalculate={(data) => handleCalculate(data, "ceiling")}
            isLoading={isLoading && lastCalculatedType === "ceiling"}
          />
        );
      case "suspendedCeiling":
        return (
          <SuspendedCeilingCalculatorForm
            onCalculate={(data) => handleCalculate(data, "suspendedCeiling")}
            isLoading={isLoading && lastCalculatedType === "suspendedCeiling"}
            title="Configuración del Cielo Raso Desmontable 60x60"
            placeholder="Ej: 66"
          />
        );
       case "suspendedCeiling120x60":
        return (
          <SuspendedCeilingCalculatorForm
            onCalculate={(data) => handleCalculate(data, "suspendedCeiling120x60")}
            isLoading={isLoading && lastCalculatedType === "suspendedCeiling120x60"}
            title="Configuración del Cielo Raso Desmontable 120x60"
            placeholder="Ej: 50"
          />
        );
      case "revestimiento":
        return (
          <SuspendedCeilingCalculatorForm
            onCalculate={(data) => handleCalculate(data, "revestimiento")}
            isLoading={isLoading && lastCalculatedType === "revestimiento"}
            title="Configuración del Revestimiento 35mm"
            placeholder="Ej: 30"
          />
        );
      case "revestimientoOmega":
        return (
          <SuspendedCeilingCalculatorForm
            onCalculate={(data) => handleCalculate(data, "revestimientoOmega")}
            isLoading={isLoading && lastCalculatedType === "revestimientoOmega"}
            title="Configuración del Revestimiento con Omega"
            placeholder="Ej: 16"
          />
        );
      case "pvcSlats":
        return (
          <SuspendedCeilingCalculatorForm
            onCalculate={(data) => handleCalculate(data, "pvcSlats")}
            isLoading={isLoading && lastCalculatedType === "pvcSlats"}
            title="Configuración de Tablillas de PVC"
            placeholder="Ej: 175"
          />
        );
      case "drywall":
        return (
          <DrywallCalculatorForm
            onCalculate={(data) => handleCalculate(data, "drywall")}
            isLoading={isLoading && lastCalculatedType === "drywall"}
          />
        );
      case "steelFrame":
        return (
          <SteelFrameCalculatorForm
            onCalculate={(data) => handleCalculate(data, "steelFrame")}
            isLoading={isLoading && lastCalculatedType === "steelFrame"}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      <div className="lg:col-span-2">
        {renderForm()}
      </div>
      <div className="lg:col-span-3">
        <ResultsView
          results={results}
          isLoading={isLoading}
          error={error}
          activeCalculator={lastCalculatedType || activeCalculator}
          area={area}
          onExportExcel={() => handleExport("excel")}
          onExportPDF={() => handleExport("pdf")}
        />
      </div>
    </div>
  );
}
