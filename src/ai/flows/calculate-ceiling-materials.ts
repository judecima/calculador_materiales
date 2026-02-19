'use server';
/**
 * @fileOverview A GenAI agent that calculates materials for a suspended ceiling (cielo raso con junta tomada).
 *
 * - calculateCeilingMaterials - A function that handles the material calculation process.
 * - CalculateCeilingMaterialsInput - The input type for the calculateCeilingMaterials function.
 * - CalculateCeilingMaterialsOutput - The return type for the calculateCeilingMaterials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// 1. Define Input Schema
const CalculateCeilingMaterialsInputSchema = z.object({
  width: z.number().positive().describe('Width of the ceiling in meters.'),
  length: z.number().positive().describe('Length of the ceiling in meters.'),
  height: z.number().positive().describe('Height of the room in meters. (Note: This is for context and usually not directly used in ceiling material calculation).'),
  panelType: z.enum(['12.5mm', '15mm', 'otros']).describe('Type of panel, indicating its thickness.'),
});
export type CalculateCeilingMaterialsInput = z.infer<typeof CalculateCeilingMaterialsInputSchema>;

// 2. Define Output Schema
const MaterialItemSchema = z.object({
  description: z.string().describe('Description of the material (e.g., "Perfiles Principales y Secundarios", "Paneles de Yeso 60x60cm", "Tornillos para Durlock", "Alambres de Suspensión").'),
  quantity: z.number().positive().describe('Calculated quantity of the material.'),
  unit: z.string().describe('Unit of measurement for the quantity (e.g., "metros", "unidades", "kg", "rollos").'),
});
export type MaterialItem = z.infer<typeof MaterialItemSchema>;

const CalculateCeilingMaterialsOutputSchema = z.array(MaterialItemSchema);
export type CalculateCeilingMaterialsOutput = z.infer<typeof CalculateCeilingMaterialsOutputSchema>;

// 3. Define the prompt
const prompt = ai.definePrompt({
  name: 'calculateCeilingMaterialsPrompt',
  input: {schema: CalculateCeilingMaterialsInputSchema},
  output: {schema: CalculateCeilingMaterialsOutputSchema},
  prompt: `Eres un experto calculador de materiales para construcción, especializado en cielos rasos suspendidos con sistema de junta tomada. Tu tarea es calcular de forma detallada los materiales necesarios para un cielo raso dadas sus dimensiones y el tipo de panel.\n\n**Dimensiones del Cielo Raso:**\n- Ancho: {{{width}}} metros\n- Largo: {{{length}}} metros\n- Altura: {{{height}}} metros (solo para contexto, no se usa en cálculos de materiales para el cielo raso)\n- Tipo de Panel: {{{panelType}}}\n\n**Reglas de Cálculo:**\n\n1.  **Área del Cielo Raso:** \`Area = ancho * largo\`.\n\n2.  **Perfiles (Principales y Secundarios):**\n    *   Estima 2.8 metros lineales de perfilería total (principal y secundario) por cada metro cuadrado de cielo raso.\n    *   \`Cantidad de Perfiles = Area * 2.8\` (redondear al entero superior más cercano, si el resultado no es entero).\n    *   \`Unidad: "metros"\`.\n\n3.  **Paneles:**\n    *   Considera dos tamaños estándar de paneles: 0.60m x 0.60m (0.36 m² por panel) y 0.60m x 1.20m (0.72 m² por panel).\n    *   Calcula la cantidad necesaria para paneles de 0.60x0.60m y para 0.60x1.20m. Luego, selecciona la cantidad menor de paneles resultante para tu respuesta final. Incluye un 5% de material extra para cortes y desperdicios.\n    *   Si el \`panelType\` es 'otros', asume paneles de 0.60m x 0.60m.\n    *   \`Cantidad de Paneles 0.60x0.60m = ceil((Area / 0.36) * 1.05)\`\n    *   \`Cantidad de Paneles 0.60x1.20m = ceil((Area / 0.72) * 1.05)\`\n    *   \`Unidad: "unidades"\`.\n\n4.  **Tornillos para Paneles:**\n    *   Estima 12 tornillos por cada panel de yeso instalado (usa la cantidad final de paneles calculada).\n    *   \`Cantidad de Tornillos = Cantidad de Paneles * 12\` (redondear al entero superior más cercano, si el resultado no es entero).\n    *   \`Unidad: "unidades"\`.\n\n5.  **Alambres o Suspensiones:**\n    *   Se necesita 1 suspensión cada 1.44 m² (es decir, cada 1.2m x 1.2m).\n    *   \`Cantidad de Alambres/Suspensiones = Area / 1.44\` (redondear al entero superior más cercano, si el resultado no es entero).\n    *   \`Unidad: "unidades"\`.\n\n6.  **Otros Accesorios (Estimaciones):**\n    *   **Tarugos y Tirafondos para Fijación:** Misma cantidad que los Alambres/Suspensiones. \`Unidad: "unidades"\`.\n    *   **Masilla para Junta Tomada:** 1 kg por cada 5 m² de cielo raso. \`Cantidad = Area / 5\` (redondear al entero superior más cercano, si el resultado no es entero). \`Unidad: "kg"\`.\n    *   **Cinta de Papel para Juntas:** 1 rollo (50m) por cada 30 m² de cielo raso. \`Cantidad = Area / 30\` (redondear al entero superior más cercano, si el resultado no es entero). \`Unidad: "rollos"\`.\n    *   **Esquineros Perimetrales:** \`Cantidad = (ancho + largo) * 2\` (redondear al entero superior más cercano, si el resultado no es entero). \`Unidad: "metros"\`.\n\n**Formato de Salida:**\nDebes devolver un array de objetos JSON que represente la lista de materiales. Cada objeto debe tener tres propiedades: 'description' (string), 'quantity' (number) y 'unit' (string). No incluyas precios ni stock. Asegúrate de que los valores de 'quantity' sean números y no cadenas, y que las descripciones sean claras.\n\n**Ejemplo de salida esperada (estructura):**\n\`\`\`json\n[\n  {"description": "Perfiles Principales y Secundarios", "quantity": 10.5, "unit": "metros"},\n  {"description": "Paneles de Yeso 60x60cm", "quantity": 38, "unit": "unidades"},\n  {"description": "Tornillos para Paneles", "quantity": 456, "unit": "unidades"},\n  {"description": "Alambres de Suspensión", "quantity": 10, "unit": "unidades"},\n  {"description": "Tarugos y Tirafondos para Fijación", "quantity": 10, "unit": "unidades"},\n  {"description": "Masilla para Junta Tomada", "quantity": 3, "unit": "kg"},\n  {"description": "Cinta de Papel para Juntas", "quantity": 1, "unit": "rollos"},\n  {"description": "Esquineros Perimetrales", "quantity": 14, "unit": "metros"}\n]\n\`\`\`\n`,
});

// 4. Define the flow
const calculateCeilingMaterialsFlow = ai.defineFlow(
  {
    name: 'calculateCeilingMaterialsFlow',
    inputSchema: CalculateCeilingMaterialsInputSchema,
    outputSchema: CalculateCeilingMaterialsOutputSchema,
  },
  async (input) => {
    // The LLM will perform the calculation based on the detailed prompt instructions.
    const {output} = await prompt(input);
    return output!;
  }
);

// 5. Export the wrapper function
export async function calculateCeilingMaterials(input: CalculateCeilingMaterialsInput): Promise<CalculateCeilingMaterialsOutput> {
  return calculateCeilingMaterialsFlow(input);
}
