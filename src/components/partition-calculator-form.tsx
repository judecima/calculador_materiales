"use client";

import { useForm, useFieldArray } from "react-hook-form";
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
import { Calculator, Loader2, Ruler, PlusCircle, XCircle } from "lucide-react";
import type { CalculatePartitionMaterialsInput } from "@/ai/flows/calculate-partition-materials";

const openingSchema = z.object({
    width: z.coerce.number().positive("Debe ser > 0"),
    height: z.coerce.number().positive("Debe ser > 0"),
});

const formSchema = z.object({
  length: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  height: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  partitionType: z.enum(["simple", "doble"], {
    required_error: "Seleccione un tipo de tabique",
  }),
  openings: z.array(openingSchema).optional(),
});

type PartitionCalculatorFormProps = {
  onCalculate: (data: CalculatePartitionMaterialsInput) => void;
  isLoading: boolean;
};

export function PartitionCalculatorForm({
  onCalculate,
  isLoading,
}: PartitionCalculatorFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      length: undefined,
      height: 2.5,
      partitionType: "simple",
      openings: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "openings"
  });

  return (
    <Card className="h-full shadow-lg border-t-0 rounded-t-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Ruler className="text-primary" />
          Configuración del Tabique
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onCalculate)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="length"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Largo (m)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Ej: 5.0"
                        {...field}
                        step="0.01"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="height"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alto (m)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Ej: 2.5"
                        {...field}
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
              name="partitionType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Tabique</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="simple">Simple (70mm)</SelectItem>
                      <SelectItem value="doble">Doble (aislado)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel>Aberturas (puertas/ventanas)</FormLabel>
              <div className="space-y-2 mt-2">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-2">
                    <FormField
                      control={form.control}
                      name={`openings.${index}.width`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                           <FormControl>
                            <Input type="number" placeholder="Ancho (m)" {...field} step="0.01" />
                           </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`openings.${index}.height`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                           <FormControl>
                            <Input type="number" placeholder="Alto (m)" {...field} step="0.01" />
                           </FormControl>
                           <FormMessage/>
                        </FormItem>
                      )}
                    />
                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                      <XCircle className="text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => append({ width: 0.8, height: 2.0 })}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Añadir Abertura
              </Button>
            </div>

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
