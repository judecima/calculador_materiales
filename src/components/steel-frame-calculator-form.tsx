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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Loader2, Ruler, PlusCircle, XCircle } from "lucide-react";
import type { CalculateSteelFrameMaterialsInput } from "@/ai/flows/calculate-steel-frame-materials";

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
  openings: z.array(openingSchema).optional(),
});

type SteelFrameCalculatorFormProps = {
  onCalculate: (data: CalculateSteelFrameMaterialsInput) => void;
  isLoading: boolean;
};

export function SteelFrameCalculatorForm({
  onCalculate,
  isLoading,
}: SteelFrameCalculatorFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      length: "",
      height: 2.5,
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
          Configuración de Steel Frame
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
                        placeholder="Ej: 8.0"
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
                onClick={() => append({ width: 0.9, height: 2.1 })}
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
