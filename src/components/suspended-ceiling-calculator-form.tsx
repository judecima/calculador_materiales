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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Loader2, Ruler } from "lucide-react";
import type { SuspendedCeilingMaterialsInput } from "@/lib/calculators";

const formSchema = z.object({
  area: z.coerce
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("Debe ser un número positivo"),
});

type SuspendedCeilingCalculatorFormProps = {
  onCalculate: (data: SuspendedCeilingMaterialsInput) => void;
  isLoading: boolean;
  title: string;
  placeholder?: string;
  note?: React.ReactNode;
};

export function SuspendedCeilingCalculatorForm({
  onCalculate,
  isLoading,
  title,
  placeholder = "Ej: 66",
  note,
}: SuspendedCeilingCalculatorFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      area: undefined,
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
          {title}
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
                      placeholder={placeholder}
                      {...field}
                      value={field.value ?? ""}
                      step="0.01"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {note}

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
