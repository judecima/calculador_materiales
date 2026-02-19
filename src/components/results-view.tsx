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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, FileText, PackageCheck } from "lucide-react";
import type { MaterialItem } from "@/lib/calculators";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "./ui/separator";

type ResultsViewProps = {
  results: MaterialItem[] | null;
  isLoading: boolean;
  error: string | null;
  activeCalculator: string;
};

const ResultsSkeleton = () => (
  <div className="space-y-4 w-full">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="flex items-center space-x-4">
        <Skeleton className="h-8 w-full" />
      </div>
    ))}
  </div>
);

const WelcomeView = ({ activeCalculator }: { activeCalculator: string }) => {
  const imageIdMap: { [key: string]: string } = {
    ceiling: "ceiling-installation",
    drywall: "drywall-installation",
    steelFrame: "steel-frame-construction",
  };
  const placeholderImage = PlaceHolderImages.find(p => p.id === imageIdMap[activeCalculator]);
  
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

export function ResultsView({ results, isLoading, error, activeCalculator }: ResultsViewProps) {
  
  const groupedResults = React.useMemo(() => {
    if (!results) return null;
    return results.reduce((acc, item) => {
      const category = item.category || 'Materiales';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {} as Record<string, MaterialItem[]>);
  }, [results]);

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

    if (results && results.length > 0 && groupedResults) {
      const hasCategories = Object.keys(groupedResults).length > 1 || !groupedResults['Materiales'];
      
      if (hasCategories) {
        return (
           <div className="w-full space-y-6">
            {Object.entries(groupedResults).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-lg font-semibold mb-2">{category}</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Material</TableHead>
                      <TableHead className="text-right">Cantidad</TableHead>
                      <TableHead>Unidad</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.description}</TableCell>
                        <TableCell className="text-right font-mono">{item.quantity.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                        <TableCell>{item.unit}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ))}
          </div>
        );
      }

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

    return <WelcomeView activeCalculator={activeCalculator} />;
  };

  return (
    <Card className="h-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <PackageCheck className="text-primary" />
          Resumen de Materiales
        </CardTitle>
      </CardHeader>
      <CardContent className="min-h-[400px] flex items-center justify-center p-4 md:p-6">
        {renderContent()}
      </CardContent>
    </Card>
  );
}
