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
import type { SteelFrameMaterialsInput } from "@/lib/calculators";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const openingSchema = z.object({
    width: z.coerce.number().positive("Debe ser > 0").default(0.9),
    height: z.coerce.number().positive("Debe ser > 0").default(2.1),
});

const formSchema = z.object({
  length: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  height: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
  insulation: z.boolean().default(false),
  exteriorFinish: z.enum(['osb', 'osb_eps']),
  openings: z.array(openingSchema).optional(),
});

type SteelFrameCalculatorFormProps = {
  onCalculate: (data: SteelFrameMaterialsInput) => void;
  isLoading: boolean;
};

export function SteelFrameCalculatorForm({
  onCalculate,
  isLoading,
}: SteelFrameCalculatorFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      length: undefined,
      height: 2.5,
      insulation: true,
      exteriorFinish: 'osb_eps',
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
          Configuración de Panel Steel Frame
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
              name="exteriorFinish"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Acabado Exterior</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un acabado" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="osb">Placa OSB</SelectItem>
                      <SelectItem value="osb_eps">Placa OSB + EPS</SelectItem>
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
                        Incluir Aislante Interior (Lana de Vidrio)
                      </FormLabel>
                    </div>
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
