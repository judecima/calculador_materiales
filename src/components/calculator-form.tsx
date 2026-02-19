"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Loader2, Ruler } from "lucide-react";
import type { CeilingMaterialsInput } from "@/lib/calculators";

const formSchema = z.object({
  area: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  panelType: z.enum(
    ["Durlock 12.5mm", "Durlock Antihumedad", "Placas de PVC", "Durlock 9.5mm"], 
    { required_error: "Seleccione un tipo de panel" }
  ),
});

type CeilingCalculatorFormProps = {
  onCalculate: (data: CeilingMaterialsInput) => void;
  isLoading: boolean;
};

export function CeilingCalculatorForm({
  onCalculate,
  isLoading,
}: CeilingCalculatorFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      area: undefined,
      panelType: "Durlock 12.5mm",
    },
  });

  function handleSubmit(values: z.infer<typeof formSchema>) {
    onCalculate(values);
  }

  return (
    <Card className="h-full shadow-lg border-t-0 rounded-t-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Ruler className="text-primary" />
          Configuración del Cielo Raso
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="area"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Superficie (m²)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Ej: 20"
                      {...field}
                      value={field.value ?? ""}
                      step="0.01"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="panelType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Placa</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un tipo de panel" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Durlock 9.5mm">Durlock 9.5 mm</SelectItem>
                      <SelectItem value="Durlock 12.5mm">Durlock 12.5 mm</SelectItem>
                      <SelectItem value="Durlock Antihumedad">Durlock Antihumedad</SelectItem>
                      <SelectItem value="Placas de PVC">Placas de PVC</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Calculator />
              )}
              Calcular Materiales
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
