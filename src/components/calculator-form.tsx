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
import { Checkbox } from "./ui/checkbox";

const formSchema = z.object({
  width: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  length: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  panelType: z.enum(["12.5mm", "15mm", "otros"], {
    required_error: "Seleccione un tipo de panel",
  }),
  insulation: z.boolean().default(false),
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
      width: undefined,
      length: undefined,
      panelType: "12.5mm",
      insulation: false,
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="width"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ancho (m)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Ej: 3.5"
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
                name="length"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Largo (m)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Ej: 4.2"
                        {...field}
                        value={field.value ?? ""}
                        step="0.01"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="panelType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Placa de Yeso</FormLabel>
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
                      <SelectItem value="12.5mm">Estándar (12.5 mm)</SelectItem>
                      <SelectItem value="15mm">Resistente al Fuego (15 mm)</SelectItem>
                      <SelectItem value="otros">Resistente a la Humedad (12.5 mm)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="insulation"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Incluir Aislante Térmico/Acústico (Lana de Vidrio)
                      </FormLabel>
                    </div>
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
