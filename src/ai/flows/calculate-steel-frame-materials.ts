'use server';
/**
 * @fileOverview A GenAI agent that calculates materials for Steel Frame structures.
 *
 * - calculateSteelFrameMaterials - A function that handles the material calculation process.
 * - CalculateSteelFrameMaterialsInput - The input type for the calculateSteelFrameMaterials function.
 * - CalculateSteelFrameMaterialsOutput - The return type for the calculateSteelFrameMaterials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const OpeningSchema = z.object({
  width: z.coerce.number().positive("Debe ser > 0"),
  height: z.coerce.number().positive("Debe ser > 0"),
});

const CalculateSteelFrameMaterialsInputSchema = z.object({
  length: z.number().positive().describe('Length of the structure in meters.'),
  height: z.number().positive().describe('Height of the structure in meters.'),
  openings: z.array(OpeningSchema).optional().describe('List of openings (doors, windows).'),
});
export type CalculateSteelFrameMaterialsInput = z.infer<typeof CalculateSteelFrameMaterialsInputSchema>;

// Output Schema
const MaterialItemSchema = z.object({
  description: z.string().describe('Description of the material.'),
  quantity: z.number().positive().describe('Calculated quantity of the material.'),
  unit: z.string().describe('Unit of measurement for the quantity.'),
});
export type MaterialItem = z.infer<typeof MaterialItemSchema>;

const CalculateSteelFrameMaterialsOutputSchema = z.array(MaterialItemSchema);
export type CalculateSteelFrameMaterialsOutput = z.infer<typeof CalculateSteelFrameMaterialsOutputSchema>;

// The prompt
const prompt = ai.definePrompt({
  name: 'calculateSteelFrameMaterialsPrompt',
  input: {schema: CalculateSteelFrameMaterialsInputSchema},
  output: {schema: CalculateSteelFrameMaterialsOutputSchema},
  prompt: `Eres un experto calculador de materiales para construcción, especializado en Steel Frame. Tu tarea es calcular los materiales para un panel exterior simple.\n\n**Dimensiones del Panel:**\n- Largo: {{{length}}} metros\n- Alto: {{{height}}} metros\n\n**Aberturas (Vanos):**\n{{#if openings}}\n{{#each openings}}\n- Abertura: {{this.width}}m x {{this.height}}m\n{{/each}}\n{{else}}\n- No hay aberturas.\n{{/if}}\n\n**Reglas de Cálculo:**\n\n1.  **Área Bruta:** \`AreaBruta = length * height\`.\n2.  **Área de Aberturas:** \`AreaAberturas = sum(ancho * alto)\` para cada abertura. \`TotalAreaAberturas = AreaAberturas\`.\n\n**Cálculo de Materiales (para un solo panel exterior):**\n\n*   **Soleras (PGU 100mm):**\n    *   Perfiles horizontales en piso y techo. \`Cantidad = length * 2\`.\n    *   Unidad: "metros lineales".\n*   **Montantes (PGC 100mm):**\n    *   Perfiles verticales, se colocan cada 40cm. \`Cantidad de Montantes Base = ceil(length / 0.4) + 1\`.\n    *   Añadir 3 montantes por cada abertura para refuerzos. \`Montantes Adicionales = 3 * cantidad_de_aberturas\`.\n    *   Total en metros: \`(Cantidad de Montantes Base + Montantes Adicionales) * height\`.\n    *   Unidad: "metros lineales".\n*   **Cruces de San Andrés:**\n    *   Cinta de acero para arriostramiento. Se coloca una diagonal por cada paño arriostrado. Asumir 1 paño arriostrado cada 4 metros de largo.\n    *   \`Numero de Paños Arriostrados = ceil(length / 4)\`.\n    *   Longitud de una diagonal: \`sqrt(4^2 + height^2)\` (asumiendo un paño de 4m de ancho).\n    *   \`Cantidad = Numero de Paños Arriostrados * Longitud de una diagonal\`.\n    *   Unidad: "metros lineales".\n*   **Placas de Rigidización (OSB 11.1mm):**\n    *   Para el exterior del panel. \`AreaNeta = AreaBruta - TotalAreaAberturas\`.\n    *   \`Cantidad = ceil((AreaNeta / (1.22 * 2.44)) * 1.10)\` (paneles de 1.22x2.44m, con 10% desperdicio).\n    *   Unidad: "unidades".\n*   **Barrera de Agua y Viento (Tipo Tyvek):**\n    *   Cubre toda la superficie exterior. \`Cantidad = AreaBruta * 1.05\` (con 5% solape).\n    *   Unidad: "m²".\n*   **Fijaciones a Cimiento:**\n    *   Anclajes químicos o mecánicos para la solera inferior. Uno cada 60cm.\n    *   \`Cantidad = ceil(length / 0.6)\`.\n    *   Unidad: "unidades".\n*   **Tornillos T1 (Hexagonal 1"):**\n    *   Para unir perfiles PGC y PGU. Estimar 4 por montante.\n    *   \`Cantidad = (Cantidad de Montantes Base + Montantes Adicionales) * 4\`.\n    *   Unidad: "unidades".\n*   **Tornillos para OSB (Alas, 1 5/8"):**\n    *   Para fijar las placas de OSB a la estructura. Estimar 15 por m².\n    *   \`Cantidad = ceil(AreaNeta * 15)\`.\n    *   Unidad: "unidades".\n*   **Placa de Yeso Interior (Estándar 12.5mm):**\n    *   Para el interior del panel. \`AreaNeta = AreaBruta - TotalAreaAberturas\`.\n    *   \`Cantidad = ceil((AreaNeta / (1.20 * 2.40)) * 1.10)\` (paneles de 1.20x2.40m, con 10% desperdicio).\n    *   Unidad: "unidades".\n\n**Formato de Salida:**\nDevuelve un array de objetos JSON como se especifica en el schema de salida. No incluyas materiales con cantidad 0.\n`,
});

// Flow definition
const calculateSteelFrameMaterialsFlow = ai.defineFlow(
  {
    name: 'calculateSteelFrameMaterialsFlow',
    inputSchema: CalculateSteelFrameMaterialsInputSchema,
    outputSchema: CalculateSteelFrameMaterialsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

// Export wrapper
export async function calculateSteelFrameMaterials(input: CalculateSteelFrameMaterialsInput): Promise<CalculateSteelFrameMaterialsOutput> {
  return calculateSteelFrameMaterialsFlow(input);
}
