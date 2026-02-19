"use client";

import * as React from "react";
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Download, FileText, PackageCheck } from "lucide-react";
import type { MaterialItem } from "@/lib/calculators";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "./ui/button";

type ResultsViewProps = {
  results: MaterialItem[] | null;
  isLoading: boolean;
  error: string | null;
  activeCalculator: string;
  area: number | null;
  onExportExcel: () => void;
  onExportPDF: () => void;
};

const ResultsSkeleton = () => (
  <div className="space-y-4 w-full">
    {[...Array(8)].map((_, i) => (
      <div key={i} className="flex items-center space-x-4">
        <Skeleton className="h-8 w-full" />
      </div>
    ))}
  </div>
);

const WelcomeView = () => {
  const placeholderImage = PlaceHolderImages.find(p => p.id === 'steel-frame-construction');
  
  return (
    <div className="text-center">
       {placeholderImage && (
        <div className="mb-6 overflow-hidden rounded-lg aspect-video">
          <Image
            src={placeholderImage.imageUrl}
            alt={placeholderImage.description}
            width={1200}
            height={800}
            className="object-cover w-full h-full"
            data-ai-hint={placeholderImage.imageHint}
            priority
          />
        </div>
      )}
      <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-medium font-headline">Resultados del Cálculo</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Complete el formulario para calcular los materiales necesarios para su
        proyecto.
      </p>
    </div>
  );
};

export function ResultsView({ results, isLoading, error, activeCalculator, area, onExportExcel, onExportPDF }: ResultsViewProps) {

  const renderContent = () => {
    if (isLoading) {
      return <ResultsSkeleton />;
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }

    const isNewFormat = (activeCalculator === 'ceiling' || activeCalculator === 'suspendedCeiling' || activeCalculator === 'suspendedCeiling120x60' || activeCalculator === 'revestimiento' || activeCalculator === 'revestimientoOmega' || activeCalculator === 'pvcSlats') && results && results.length > 0 && results[0].consumptionRate !== undefined;

    if (results && results.length > 0) {
        if (isNewFormat && area) {
             return (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Material</TableHead>
                      <TableHead className="text-right">Consumo x m²</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead>Unidad</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.description}</TableCell>
                        <TableCell className="text-right font-mono">{item.consumptionRate?.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}</TableCell>
                        <TableCell className="text-right font-mono">{item.quantity.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                        <TableCell>{item.unit}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
            );
        }

        // Fallback for old calculators
        return (
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Material</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead>Unidad</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {results.map((item, index) => (
                <TableRow key={index}>
                    <TableCell className="font-medium">{item.description}</TableCell>
                    <TableCell className="text-right font-mono">{item.quantity.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        );
    }

    return <WelcomeView />;
  };

  const showExportButtons = results && results.length > 0;

  return (
    <Card className="h-full shadow-lg flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <PackageCheck className="text-primary" />
          Resumen de Materiales
        </CardTitle>
      </CardHeader>
      <CardContent className="min-h-[400px] flex-1 flex items-center justify-center p-4 md:p-6">
        {renderContent()}
      </CardContent>
       {showExportButtons && (
        <CardFooter className="p-4 md:p-6 pt-0 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button onClick={onExportExcel} className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Exportar a Excel
            </Button>
            <Button onClick={onExportPDF} className="w-full">
                <FileText className="mr-2 h-4 w-4" />
                Exportar a PDF
            </Button>
        </CardFooter>
      )}
    </Card>
  );
}
