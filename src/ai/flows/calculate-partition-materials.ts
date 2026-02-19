'use server';
/**
 * @fileOverview A GenAI agent that calculates materials for drywall partitions.
 *
 * - calculateDrywallMaterials - A function that handles the material calculation process.
 * - CalculateDrywallMaterialsInput - The input type for the calculateDrywallMaterials function.
 * - CalculateDrywallMaterialsOutput - The return type for the calculateDrywallMaterials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const OpeningSchema = z.object({
  width: z.coerce.number().positive("Debe ser > 0"),
  height: z.coerce.number().positive("Debe ser > 0"),
});

const CalculateDrywallMaterialsInputSchema = z.object({
  length: z.number().positive().describe('Length of the partition in meters.'),
  height: z.number().positive().describe('Height of the partition in meters.'),
  partitionType: z.enum(['simple', 'doble']).describe('Type of partition: "simple" (one row of studs) or "doble" (two rows of studs for better insulation).'),
  openings: z.array(OpeningSchema).optional().describe('List of openings to subtract from the total area.'),
  acousticBands: z.boolean().optional().describe('Whether to include acoustic bands for soundproofing.'),
});
export type CalculateDrywallMaterialsInput = z.infer<typeof CalculateDrywallMaterialsInputSchema>;

// Output Schema
const MaterialItemSchema = z.object({
  description: z.string().describe('Description of the material.'),
  quantity: z.number().positive().describe('Calculated quantity of the material.'),
  unit: z.string().describe('Unit of measurement for the quantity (e.g., "metros", "unidades", "kg", "rollos").'),
});
export type MaterialItem = z.infer<typeof MaterialItemSchema>;

const CalculateDrywallMaterialsOutputSchema = z.array(MaterialItemSchema);
export type CalculateDrywallMaterialsOutput = z.infer<typeof CalculateDrywallMaterialsOutputSchema>;


// The prompt
const prompt = ai.definePrompt({
  name: 'calculateDrywallMaterialsPrompt',
  input: {schema: CalculateDrywallMaterialsInputSchema},
  output: {schema: CalculateDrywallMaterialsOutputSchema},
  prompt: `Eres un experto calculador de materiales para construcción, especializado en tabiques de drywall. Tu tarea es calcular de forma detallada los materiales necesarios para un tabique dadas sus dimensiones y tipo.\n\n**Dimensiones del Tabique:**\n- Largo: {{{length}}} metros\n- Alto: {{{height}}} metros\n- Tipo de Tabique: {{{partitionType}}}\n- Incluir Bandas Acústicas: {{#if acousticBands}}Sí{{else}}No{{/if}}\n\n**Aberturas (Vanos):**\n{{#if openings}}\n{{#each openings}}\n- Abertura: {{this.width}}m x {{this.height}}m\n{{/each}}\n{{else}}\n- No hay aberturas.\n{{/if}}\n\n**Reglas de Cálculo:**\n\n1.  **Área Bruta:** \`AreaBruta = length * height\`.\n2.  **Área de Aberturas:** \`AreaAberturas = sum(ancho * alto)\` para cada abertura. \`TotalAreaAberturas = AreaAberturas\`.\n3.  **Perímetro de Aberturas:** \`PerimetroAberturas = sum((ancho * 2) + (alto * 2))\` para cada abertura.\n4.  **Factor de Tabique Doble:** Si \`partitionType\` es "doble", \`FactorDoble = 2\`, si no, \`FactorDoble = 1\`.\n\n**Cálculo de Materiales:**\n\n*   **Soleras (perfiles horizontales de 70mm):**\n    *   \`Cantidad = length * 2 * FactorDoble\` (para piso y techo).\n    *   Unidad: "metros lineales".\n*   **Montantes (perfiles verticales de 69mm):**\n    *   Se colocan cada 48cm. \`Cantidad de Montantes Base = (length / 0.48 + 1) * FactorDoble\`.\n    *   Añadir 3 montantes por cada abertura. \`Montantes Adicionales = 3 * cantidad_de_aberturas * FactorDoble\`.\n    *   Total de montantes en metros: \`(Cantidad de Montantes Base + Montantes Adicionales) * height\`.\n    *   Unidad: "metros lineales".\n*   **Paneles de Yeso (Placas Estándar 12.5mm de 1.20m x 2.40m):**\n    *   Área por panel = 2.88 m².\n    *   El \`partitionType\` 'doble' implica 4 caras de paneles. \`Caras = partitionType === 'doble' ? 4 : 2\`.\n    *   \`AreaTotalPaneles = (length * height - TotalAreaAberturas) * Caras\`.\n    *   \`Cantidad de Paneles = ceil((AreaTotalPaneles / 2.88) * 1.10)\` (incluye 10% de desperdicio).\n    *   Unidad: "unidades".\n*   **Tornillos T1 (Metal-Metal):**\n    *   Para unir soleras y montantes. Estimar 10 por montante.\n    *   \`Cantidad = (Cantidad de Montantes Base + Montantes Adicionales) * 10\`.\n    *   Unidad: "unidades".\n*   **Tornillos T2 (Panel-Metal):**\n    *   Para fijar los paneles a la estructura. Estimar 30 tornillos por m² de panel.\n    *   \`Cantidad = ceil(AreaTotalPaneles * 30)\`.\n    *   Unidad: "unidades".\n*   **Cinta de Papel para Juntas:**\n    *   Estimar 1.5 metros de cinta por m² de superficie de panel. \`CantidadMetrosCinta = AreaTotalPaneles * 1.5\`.\n    *   \`CantidadRollos = ceil(CantidadMetrosCinta / 150)\` (se vende en rollos de 150m).\n    *   Unidad: "rollos (150m)".\n*   **Masilla para Juntas:**\n    *   Estimar 1 kg de masilla por m² de superficie de panel. \`Cantidad = ceil(AreaTotalPaneles)\`.\n    *   Unidad: "kg".\n*   **Lana de Vidrio (Aislante):**\n    *   Solo si \`partitionType\` es "doble". El espacio a rellenar es \`length * height - TotalAreaAberturas\`.\n    *   \`Cantidad = length * height - TotalAreaAberturas\`.\n    *   Unidad: "m²".\n*   **Banda Acústica:**\n    *   Solo si \`acousticBands\` es true. Se coloca en todo el perímetro de la estructura que toca muros, piso y techo.\n    *   \`Cantidad = (length * 2 * FactorDoble) + (height * 2 * FactorDoble)\`.\n    *   Unidad: "metros lineales".\n\n**Formato de Salida:**\nDevuelve un array de objetos JSON como se especifica en el schema de salida. Asegúrate de que los valores de 'quantity' sean números y no cadenas, y que las descripciones sean claras. No incluyas materiales con cantidad 0.\n`,
});


// Flow definition
const calculateDrywallMaterialsFlow = ai.defineFlow(
  {
    name: 'calculateDrywallMaterialsFlow',
    inputSchema: CalculateDrywallMaterialsInputSchema,
    outputSchema: CalculateDrywallMaterialsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

// Export wrapper
export async function calculateDrywallMaterials(input: CalculateDrywallMaterialsInput): Promise<CalculateDrywallMaterialsOutput> {
  return calculateDrywallMaterialsFlow(input);
}
