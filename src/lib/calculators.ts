
export type MaterialItem = {
    description: string;
    quantity: number;
    unit: string;
    category?: string;
    consumptionRate?: number;
    quantityWithoutWaste?: number;
};

export type Opening = {
    width: number;
    height: number;
};

type AreaInput = {
    area: number;
};

// Generic calculator for area-based calculations
function generateAreaBasedCalculator(
    materialsData: { description: string; rate: number; unit: string; category: string; waste?: number }[],
    wasteFactor: number
) {
    return function(input: AreaInput): MaterialItem[] {
        const { area } = input;
        if (area <= 0) return [];

        return materialsData.map(material => {
            const quantityWithoutWaste = area * material.rate;
            const finalWasteFactor = material.waste ?? wasteFactor;
            return {
                description: material.description,
                consumptionRate: material.rate,
                quantity: quantityWithoutWaste * finalWasteFactor,
                quantityWithoutWaste: quantityWithoutWaste,
                unit: material.unit,
                category: material.category,
            };
        }).filter(m => m.quantity > 0);
    };
}


// --- CONFIGURATIONS FOR EACH AREA-BASED CALCULATOR ---

// 1. Cielo Raso Junta Tomada
export type CeilingMaterialsInput = AreaInput;
export function calculateCeilingMaterials(input: CeilingMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.08;
    const materials = [
        { description: "Solera de 35 mm", rate: 0.55, unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", rate: 1.34, unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5 mm", rate: 0.36, unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", rate: 0.5, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", rate: 0.6, unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", rate: 2.01, unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 12, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materials.map(material => {
        const quantityWithoutWaste = area * material.rate;
        return {
            ...material,
            quantity: quantityWithoutWaste * wasteFactor,
            quantityWithoutWaste,
            consumptionRate: material.rate,
        };
    });
}


// 2. Cielo Raso Desmontable 60x60
const suspendedCeiling60x60Data = [
    { description: "Perimetrales de 3 mts", rate: 0.6, unit: "ml", category: "Estructura" },
    { description: "Largueros de 3,66", rate: 0.84, unit: "ml", category: "Estructura" },
    { description: "Travesaños de 1,22", rate: 1.68, unit: "ml", category: "Estructura" },
    { description: "Travesaños de 0,61", rate: 0.84, unit: "ml", category: "Estructura" },
    { description: "Angulo de ajuste", rate: 0.6, unit: "ml", category: "Estructura" },
    { description: "Placa Desmontable 60x60", rate: 2.78, unit: "un", category: "Placas" },
    { description: "Alambre galvanizado", rate: 0.6, unit: "kg", category: "Fijaciones" },
    { description: "Fijaciones (Tarugo y Tornillo del 8)", rate: 0.7, unit: "un", category: "Fijaciones" },
];
export type SuspendedCeilingMaterialsInput = AreaInput;
export const calculateSuspendedCeilingMaterials = generateAreaBasedCalculator(suspendedCeiling60x60Data, 1.05);

// 3. Cielo Raso Desmontable 120x60
const suspendedCeiling120x60Data = [
    { description: "Perimetrales de 3 mts", rate: 0.6, unit: "ml", category: "Estructura" },
    { description: "Largueros de 3,66", rate: 0.84, unit: "ml", category: "Estructura" },
    { description: "Travesaños de 1,22", rate: 0.84, unit: "ml", category: "Estructura" },
    { description: "Travesaños de 0,61", rate: 1.68, unit: "ml", category: "Estructura" },
    { description: "Angulo de ajuste", rate: 0.6, unit: "ml", category: "Estructura" },
    { description: "Placa Desmontable 120x60", rate: 1.39, unit: "un", category: "Placas" },
    { description: "Alambre galvanizado", rate: 0.6, unit: "kg", category: "Fijaciones" },
    { description: "Fijaciones (Tarugo y Tornillo del 8)", rate: 0.7, unit: "un", category: "Fijaciones" },
];
export type SuspendedCeiling120x60MaterialsInput = AreaInput;
export const calculateSuspendedCeiling120x60Materials = generateAreaBasedCalculator(suspendedCeiling120x60Data, 1.05);

// 4. Revestimiento 35mm
const revestimiento35mmData = [
    { description: "Solera de 35 mm", rate: 0.84, unit: "ml", category: "Estructura" },
    { description: "Montante de 35 mm", rate: 2.1, unit: "ml", category: "Estructura" },
    { description: "Placa de 12,5 mm", rate: 0.35, unit: "un", category: "Emplacado" },
    { description: "Masilla en pasta x kg", rate: 0.9, unit: "kg", category: "Masillado" },
    { description: "Cinta de papel x ml", rate: 1.6, unit: "ml", category: "Masillado" },
    { description: "Tarugos nº 8", rate: 6.3, unit: "un", category: "Tornillería" },
    { description: "Tornillos nº 8", rate: 6.3, unit: "un", category: "Tornillería" },
    { description: "Tornillos T1 punta aguja", rate: 1, unit: "un", category: "Tornillería" },
    { description: "Tornillos T2 punta aguja", rate: 15, unit: "un", category: "Tornillería" },
];
export type RevestimientoMaterialsInput = AreaInput;
export const calculateRevestimientoMaterials = generateAreaBasedCalculator(revestimiento35mmData, 1.05);

// 5. Revestimiento con Omega
const revestimientoOmegaData = [
    { description: "Perfil Omega", rate: 2.1, unit: "ml", category: "Estructura" },
    { description: "Placa de 12,5 mm", rate: 0.35, unit: "un", category: "Emplacado" },
    { description: "Masilla en pasta x kg", rate: 0.9, unit: "kg", category: "Masillado" },
    { description: "Cinta de papel x ml", rate: 1.6, unit: "ml", category: "Masillado" },
    { description: "Tarugos nº 8", rate: 6.3, unit: "un", category: "Tornillería" },
    { description: "Tornillos nº 8", rate: 6.3, unit: "un", category: "Tornillería" },
    { description: "Tornillos T2 punta aguja", rate: 15, unit: "un", category: "Tornillería" },
];
export type RevestimientoOmegaMaterialsInput = AreaInput;
export const calculateRevestimientoOmegaMaterials = generateAreaBasedCalculator(revestimientoOmegaData, 1.05);

// 6. Tablillas de PVC
const pvcSlatsData = [
    { description: 'Solera 35 mm', rate: 0.7, unit: 'perfil', category: 'Estructura' },
    { description: 'Montante 34 mm', rate: 0.88, unit: 'perfil', category: 'Estructura' },
    { description: 'Mach PVC 14 mm 20*200*3,00 Mts', rate: 1.75, unit: 'placa', category: 'Emplacado' },
    { description: 'Borde "J"', rate: 0.22, unit: 'ml', category: 'Estructura' },
    { description: 'Tarugo 8 mm', rate: 2.9, unit: 'unidad', category: 'Tornillería' },
    { description: 'Tornillo 8 mm', rate: 2.9, unit: 'unidad', category: 'Tornillería' },
    { description: 'Tornillo T1 punta mecha', rate: 2.9, unit: 'unidad', category: 'Tornillería' },
    { description: 'Tornillo T1 punta aguja', rate: 19.5, unit: 'unidad', category: 'Tornillería' },
    { description: 'Tornillo T2 punta aguja', rate: 3.6, unit: 'unidad', category: 'Tornillería' }
];
export type PvcSlatsMaterialsInput = AreaInput;
export const calculatePvcSlatsMaterials = generateAreaBasedCalculator(pvcSlatsData, 1.02);


// --- DRYWALL & STEEL FRAME (COMPLEX CALCULATORS) ---

// DRYWALL
export type DrywallMaterialsInput = {
    length: number;
    height: number;
    partitionType: 'simple' | 'doble';
    insulation: boolean;
    acousticBands: boolean;
    openings?: Opening[];
};

export function calculateDrywallMaterials(input: DrywallMaterialsInput): MaterialItem[] {
    const { length, height, partitionType, insulation, acousticBands, openings = [] } = input;
    
    const grossArea = length * height;
    const openingsArea = openings.reduce((sum, op) => sum + (op.width * op.height), 0);
    const netArea = grossArea - openingsArea;
    const isDouble = partitionType === 'doble';
    const wasteFactor = 1.10; // 10% waste

    if (netArea <= 0) return [];
    
    const calculatedQuantities: {description: string, quantity: number, quantityWithoutWaste: number, unit: string, category: string}[] = [];
    
    const profileLength = 2.6;
    const panelLength = 2.4;
    const panelWidth = 1.2;
    const panelArea = panelWidth * panelLength;

    // Estructura
    const solerasQty = (length * (isDouble ? 4 : 2)) / profileLength;
    calculatedQuantities.push({ description: `Soleras 70mm (tira ${profileLength}m)`, quantity: solerasQty, unit: "un", category: "Estructura", quantityWithoutWaste: solerasQty });
    
    const numStuds = Math.ceil(length / 0.48) + 1;
    const openingStuds = openings.length * 2;
    const totalStuds = (numStuds + openingStuds) * (isDouble ? 2 : 1);
    const montantesQty = (totalStuds * height) / profileLength;
    calculatedQuantities.push({ description: `Montantes 69mm (tira ${profileLength}m)`, quantity: montantesQty, unit: "un", category: "Estructura", quantityWithoutWaste: montantesQty });
    
    const fijacionesQty = length / 0.6 * (isDouble ? 4 : 2);
    calculatedQuantities.push({ description: "Fijaciones (Tarugo y Tornillo del 8)", quantity: fijacionesQty, unit: "un", category: "Estructura", quantityWithoutWaste: fijacionesQty });
    
    if (acousticBands) {
        const bandasQty = length * (isDouble ? 4 : 2);
        calculatedQuantities.push({ description: "Banda Acústica", quantity: bandasQty, unit: "ml", category: "Estructura", quantityWithoutWaste: bandasQty });
    }

    const totalPanelArea = netArea * (isDouble ? 4 : 2);

    // Tornillería
    const t1Qty = totalStuds * 10;
    calculatedQuantities.push({ description: "Tornillos T1 (punta aguja)", quantity: t1Qty, unit: "un", category: "Tornillería", quantityWithoutWaste: t1Qty });
    const t2Qty = totalPanelArea * 15;
    calculatedQuantities.push({ description: "Tornillos T2 (punta aguja)", quantity: t2Qty, unit: "un", category: "Tornillería", quantityWithoutWaste: t2Qty });

    // Aislación
    if (insulation) {
        const lanaQty = netArea;
        calculatedQuantities.push({ description: "Lana de Vidrio 70mm", quantity: lanaQty, unit: "m²", category: "Aislación", quantityWithoutWaste: lanaQty });
    }

    // Emplacado
    const panelsQty = totalPanelArea / panelArea;
    calculatedQuantities.push({ description: `Placa de Yeso 12.5mm (${panelWidth}x${panelLength}m)`, quantity: panelsQty, unit: "un", category: "Emplacado", quantityWithoutWaste: panelsQty });

    // Masillado
    const jointLength = totalPanelArea * 1.7;
    const cintaQty = jointLength / 150;
    calculatedQuantities.push({ description: "Cinta de Papel (rollo 150m)", quantity: cintaQty, unit: "un", category: "Masillado", quantityWithoutWaste: cintaQty });
    const masillaQty = (jointLength * 1) / 32;
    calculatedQuantities.push({ description: "Masilla para Juntas (balde 32kg)", quantity: masillaQty, unit: "un", category: "Masillado", quantityWithoutWaste: masillaQty });
    
    return calculatedQuantities.map(m => ({ ...m, quantity: m.quantity * wasteFactor, consumptionRate: m.quantity / grossArea })).filter(m => m.quantity > 0);
}


// STEEL FRAME
export type SteelFrameMaterialsInput = {
    length: number;
    height: number;
    exteriorFinish: 'osb' | 'osb_eps';
    insulation: boolean;
    openings?: Opening[];
};

export function calculateSteelFrameMaterials(input: SteelFrameMaterialsInput): MaterialItem[] {
    const { length, height, exteriorFinish, insulation, openings = [] } = input;
    const grossArea = length * height;
    const openingsArea = openings.reduce((sum, op) => sum + (op.width * op.height), 0);
    const netArea = grossArea - openingsArea;
    const wasteFactor = 1.10;

    if (netArea <= 0) return [];
    
    const calculatedQuantities: {description: string, quantity: number, quantityWithoutWaste: number, unit: string, category: string}[] = [];
    const profileLength = 6;

    // Estructura
    const soleraQty = (length * 2) / profileLength;
    calculatedQuantities.push({ description: "Solera PGU 100x0.9mm (tira 6m)", quantity: soleraQty, unit: "un", category: "Estructura", quantityWithoutWaste: soleraQty });
    
    const numStuds = Math.ceil(length / 0.40) + 1;
    const openingStuds = openings.length * 3; // dintel, jamba x2
    const totalStuds = numStuds + openingStuds;
    const montanteQty = (totalStuds * height) / profileLength;
    calculatedQuantities.push({ description: "Montante PGC 100x0.9mm (tira 6m)", quantity: montanteQty, unit: "un", category: "Estructura", quantityWithoutWaste: montanteQty });
    
    // Arriostramiento
    const numBraces = Math.ceil(length / 4);
    const braceLength = Math.sqrt(Math.pow(4, 2) + Math.pow(height, 2));
    const braceQty = numBraces * braceLength;
    calculatedQuantities.push({ description: "Cruz de San Andrés (fleje 1.5')", quantity: braceQty, unit: "ml", category: "Estructura", quantityWithoutWaste: braceQty });

    // Anclajes
    const anclajeQty = Math.ceil(length / 0.6);
    calculatedQuantities.push({ description: "Anclaje Químico con Varilla", quantity: anclajeQty, unit: "un", category: "Anclajes y Tornillería", quantityWithoutWaste: anclajeQty });
    const hexQty = totalStuds * 4;
    calculatedQuantities.push({ description: "Tornillos Hexagonales (10x3/4)", quantity: hexQty, unit: "un", category: "Anclajes y Tornillería", quantityWithoutWaste: hexQty });
    
    // Capa Exterior
    const osbPanelArea = 1.22 * 2.44;
    const osbQty = (netArea / osbPanelArea);
    calculatedQuantities.push({ description: "Placa OSB 11.1mm (1.22x2.44m)", quantity: osbQty, unit: "un", category: "Capa Exterior", quantityWithoutWaste: osbQty });

    const barreraQty = (grossArea) / 50;
    calculatedQuantities.push({ description: "Barrera de Agua y Viento (rollo 50m²)", quantity: barreraQty, unit: "un", category: "Capa Exterior", quantityWithoutWaste: barreraQty });

    const tornillosOsbQty = netArea * 25;
    calculatedQuantities.push({ description: "Tornillos para OSB (10x1 5/8)", quantity: tornillosOsbQty, unit: "un", category: "Anclajes y Tornillería", quantityWithoutWaste: tornillosOsbQty });
    
    if (exteriorFinish === 'osb_eps') {
        const epsQty = netArea;
        calculatedQuantities.push({ description: "Placa EPS 20kg/m³ (espesor 50mm)", quantity: epsQty, unit: "m²", category: "Capa Exterior", quantityWithoutWaste: epsQty });
        const baseCoatQty = (netArea * 5) / 25;
        calculatedQuantities.push({ description: "Base Coat (bolsa 25kg)", quantity: baseCoatQty, unit: "un", category: "Capa Exterior", quantityWithoutWaste: baseCoatQty });
        const mallaQty = (netArea) / 50;
        calculatedQuantities.push({ description: "Malla de Fibra de Vidrio (rollo 50m²)", quantity: mallaQty, unit: "un", category: "Capa Exterior", quantityWithoutWaste: mallaQty });
    }

    // Aislación Interior
    if (insulation) {
        const lanaQty = netArea;
        calculatedQuantities.push({ description: "Lana de Vidrio 100mm", quantity: lanaQty, unit: "m²", category: "Aislación y Capa Interior", quantityWithoutWaste: lanaQty });
    }
    
    // Capa Interior
    const gypsumPanelArea = 1.2 * 2.4;
    const gypsumQty = netArea / gypsumPanelArea;
    calculatedQuantities.push({ description: "Placa de Yeso 12.5mm (1.20x2.40m)", quantity: gypsumQty, unit: "un", category: "Aislación y Capa Interior", quantityWithoutWaste: gypsumQty });
    
    const t2Qty = netArea * 15;
    calculatedQuantities.push({ description: "Tornillos T2 (6x1)", quantity: t2Qty, unit: "un", category: "Anclajes y Tornillería", quantityWithoutWaste: t2Qty });

    const jointLength = netArea * 1.7;
    const cintaQty = jointLength / 150;
    calculatedQuantities.push({ description: "Cinta de Papel (rollo 150m)", quantity: cintaQty, unit: "un", category: "Aislación y Capa Interior", quantityWithoutWaste: cintaQty });
    
    const masillaQty = (netArea * 1.7) / 32;
    calculatedQuantities.push({ description: "Masilla para Juntas (balde 32kg)", quantity: masillaQty, unit: "un", category: "Aislación y Capa Interior", quantityWithoutWaste: masillaQty });

    return calculatedQuantities.map(m => ({ ...m, quantity: m.quantity * wasteFactor, consumptionRate: m.quantity / grossArea })).filter(m => m.quantity > 0);
}
