
export type MaterialItem = {
    description: string;
    quantity: number; // Final quantity WITH waste
    unit: string;
    category?: string;
    consumptionRate?: number;
    quantityWithoutWaste?: number; // Quantity WITHOUT waste
};

export type Opening = {
    width: number;
    height: number;
};

// --- INPUT TYPES ---
export type AreaInput = {
    area: number;
};

// This is the input for the Drywall form, which is more complex
export type DrywallMaterialsInput = {
    length: number;
    height: number;
    partitionType: 'simple' | 'doble';
    insulation: boolean;
    acousticBands: boolean;
    openings?: Opening[];
};

// This input type remains for the Steel Frame calculator, which is not in the Excel.
export type SteelFrameMaterialsInput = {
    length: number;
    height: number;
    exteriorFinish: 'osb' | 'osb_eps';
    insulation: boolean;
    openings?: Opening[];
};

// --- INDEPENDENT CALCULATION FUNCTIONS ---
// Each function is self-contained and uses rates only from the Excel sheet.

/**
 * 1. Calculates materials for "Cielo Raso Junta Tomada".
 * Logic is based exclusively on the provided Excel sheet.
 */
export function calculateCeilingMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.08;
    const materialsData = [
        { description: "Solera de 35 mm", rate: 0.55, unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", rate: 1.34, unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5", rate: 0.36, unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", rate: 0.5, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", rate: 0.6, unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", rate: 2.01, unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 12, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 2. Calculates materials for "Cielo Raso Desmontable 60x60".
 * Logic is based exclusively on the provided Excel sheet.
 * Note: Plate type is inferred as Excel is ambiguous for this specific table.
 */
export function calculateSuspendedCeilingMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Perimetrales de 3 mts", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Largueros de 3,66", rate: 0.52, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 0,60", rate: 2.7, unit: "ml", category: "Estructura" },
        { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Placa Desmontable 60x60", rate: 2.78, unit: "un", category: "Placas" }, // Rate of 1/(0.6*0.6) = 2.777...
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Fijaciones" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Fijaciones" },
        { description: "Tornillos T1 punta mecha", rate: 2, unit: "un", category: "Fijaciones" },
        { description: "Tornillos T1 punta aguja", rate: 2, unit: "un", category: "Fijaciones" },
    ];

    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 3. Calculates materials for "Cielo Raso Desmontable 120x60".
 * Logic is based exclusively on the provided Excel sheet.
 */
export function calculateSuspendedCeiling120x60Materials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Perimetrales de 3 mts", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Largueros de 3,66", rate: 0.52, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 0,60", rate: 1.4, unit: "ml", category: "Estructura" }, // Note: Excel shows this as Travesaños de 0.60
        { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Placa Nebula de 60x1,20", rate: 1.46, unit: "un", category: "Placas" },
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Fijaciones" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Fijaciones" },
        { description: "Tornillos T1 punta mecha", rate: 2, unit: "un", category: "Fijaciones" },
        { description: "Tornillos T1 punta aguja", rate: 2, unit: "un", category: "Fijaciones" },
    ];

    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 4. Calculates materials for "Revestimiento de 35 mm".
 * Logic is based exclusively on the provided Excel sheet.
 */
export function calculateRevestimientoMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.02;
    const materialsData = [
        { description: "Solera de 35 mm", rate: 0.6, unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", rate: 1.25, unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5", rate: 0.36, unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", rate: 0.5, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", rate: 0.6, unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", rate: 2.01, unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 12, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 5. Calculates materials for "Revestimiento con Omega".
 * Logic is based exclusively on the provided Excel sheet.
 */
export function calculateRevestimientoOmegaMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];
    
    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Perfil Omega", rate: 0.88, unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5", rate: 0.39, unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", rate: 0.5, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", rate: 0.6, unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", rate: 2.01, unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 9, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 9, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 3, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 6. Calculates materials for "Tablillas de PVC".
 * Logic is based exclusively on the provided Excel sheet.
 */
export function calculatePvcSlatsMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];
    
    const wasteFactor = 1.02;
    const materialsData = [
        { description: 'Solera 35 mm', rate: 0.715, unit: 'perfil', category: 'Estructura' },
        { description: 'Montante 34 mm', rate: 0.89, unit: 'perfil', category: 'Estructura' },
        { description: 'Mach PVC 14 mm 20*200*3,00 Mts', rate: 1.78, unit: 'placa', category: 'Emplacado' },
        { description: 'Borde "J"', rate: 0.22, unit: 'ml', category: 'Estructura' },
        { description: 'Tarugo 8 mm', rate: 2.97, unit: 'unidad', category: 'Tornillería' },
        { description: 'Tornillo 8 mm', rate: 2.97, unit: 'unidad', category: 'Tornillería' },
        { description: 'Tornillo T1 punta mecha', rate: 2.97, unit: 'unidad', category: 'Tornillería' },
        { description: 'Tornillo T1 punta aguja', rate: 20.05, unit: 'unidad', category: 'Tornillería' },
        { description: 'Tornillo T2 punta aguja', rate: 3.71, unit: 'unidad', category: 'Tornillería' }
    ];

    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 7. Calculates materials for Drywall ("Tabique Junta Tomada").
 * This function now uses the simple area-based rates from the Excel sheet,
 * ignoring the more complex parameters from the form that are not in the Excel logic.
 */
export function calculateDrywallMaterials(input: DrywallMaterialsInput): MaterialItem[] {
    const { length, height, openings = [] } = input;
    
    const grossArea = length * height;
    const openingsArea = openings.reduce((sum, op) => sum + (op.width * op.height), 0);
    const area = grossArea - openingsArea;

    if (area <= 0) return [];
    
    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Solera de 70 mm", rate: 0.6, unit: "ml", category: "Estructura" },
        { description: "Montante de 70 mm", rate: 0.95, unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5", rate: 0.7, unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", rate: 1, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", rate: 1.2, unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", rate: 4.16, unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 3.5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 3.5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 7.5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 47, unit: "un", category: "Tornillería" },
    ];
    
    return materialsData.map(material => {
        const quantityWithoutWaste = area * material.rate;
        const totalQuantity = quantityWithoutWaste * wasteFactor;
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity: Math.ceil(totalQuantity),
            quantityWithoutWaste: Math.ceil(quantityWithoutWaste),
            unit: material.unit,
            category: material.category,
        };
    });
}


// --- UNCHANGED FUNCTION ---
// The Excel sheet does not provide data for Steel Frame.
// This function is left as-is to avoid breaking existing functionality.
export function calculateSteelFrameMaterials(input: SteelFrameMaterialsInput): MaterialItem[] {
    const { length, height, exteriorFinish, insulation, openings = [] } = input;
    const grossArea = length * height;
    const openingsArea = openings.reduce((sum, op) => sum + (op.width * op.height), 0);
    const netArea = grossArea - openingsArea;
    const wasteFactor = 1.10;

    if (netArea <= 0) return [];
    
    const calculatedQuantities: {description: string, quantityWithoutWaste: number, unit: string, category: string}[] = [];
    const profileLength = 6;

    // Estructura
    const soleraQty = (length * 2) / profileLength;
    calculatedQuantities.push({ description: "Solera PGU 100x0.9mm (tira 6m)", quantityWithoutWaste: soleraQty, unit: "un", category: "Estructura"});
    
    const numStuds = Math.ceil(length / 0.40) + 1;
    const openingStuds = openings.length * 3; // dintel, jamba x2
    const totalStuds = numStuds + openingStuds;
    const montanteQty = (totalStuds * height) / profileLength;
    calculatedQuantities.push({ description: "Montante PGC 100x0.9mm (tira 6m)", quantityWithoutWaste: montanteQty, unit: "un", category: "Estructura"});
    
    // Arriostramiento
    const numBraces = Math.ceil(length / 4);
    const braceLength = Math.sqrt(Math.pow(4, 2) + Math.pow(height, 2));
    const braceQty = numBraces * braceLength;
    calculatedQuantities.push({ description: "Cruz de San Andrés (fleje 1.5')", quantityWithoutWaste: braceQty, unit: "ml", category: "Estructura"});

    // Anclajes
    const anclajeQty = Math.ceil(length / 0.6);
    calculatedQuantities.push({ description: "Anclaje Químico con Varilla", quantityWithoutWaste: anclajeQty, unit: "un", category: "Anclajes y Tornillería"});
    const hexQty = totalStuds * 4;
    calculatedQuantities.push({ description: "Tornillos Hexagonales (10x3/4)", quantityWithoutWaste: hexQty, unit: "un", category: "Anclajes y Tornillería"});
    
    // Capa Exterior
    const osbPanelArea = 1.22 * 2.44;
    const osbQty = (netArea / osbPanelArea);
    calculatedQuantities.push({ description: "Placa OSB 11.1mm (1.22x2.44m)", quantityWithoutWaste: osbQty, unit: "un", category: "Capa Exterior"});

    const barreraQty = (grossArea) / 50;
    calculatedQuantities.push({ description: "Barrera de Agua y Viento (rollo 50m²)", quantityWithoutWaste: barreraQty, unit: "un", category: "Capa Exterior"});

    const tornillosOsbQty = netArea * 25;
    calculatedQuantities.push({ description: "Tornillos para OSB (10x1 5/8)", quantityWithoutWaste: tornillosOsbQty, unit: "un", category: "Anclajes y Tornillería"});
    
    if (exteriorFinish === 'osb_eps') {
        const epsQty = netArea;
        calculatedQuantities.push({ description: "Placa EPS 20kg/m³ (espesor 50mm)", quantityWithoutWaste: epsQty, unit: "m²", category: "Capa Exterior"});
        const baseCoatQty = (netArea * 5) / 25;
        calculatedQuantities.push({ description: "Base Coat (bolsa 25kg)", quantityWithoutWaste: baseCoatQty, unit: "un", category: "Capa Exterior"});
        const mallaQty = (netArea) / 50;
        calculatedQuantities.push({ description: "Malla de Fibra de Vidrio (rollo 50m²)", quantityWithoutWaste: mallaQty, unit: "un", category: "Capa Exterior"});
    }

    // Aislación Interior
    if (insulation) {
        const lanaQty = netArea;
        calculatedQuantities.push({ description: "Lana de Vidrio 100mm", quantityWithoutWaste: lanaQty, unit: "m²", category: "Aislación y Capa Interior"});
    }
    
    // Capa Interior
    const gypsumPanelArea = 1.2 * 2.4;
    const gypsumQty = netArea / gypsumPanelArea;
    calculatedQuantities.push({ description: "Placa de Yeso 12.5mm (1.20x2.40m)", quantityWithoutWaste: gypsumQty, unit: "un", category: "Aislación y Capa Interior"});
    
    const t2Qty = netArea * 15;
    calculatedQuantities.push({ description: "Tornillos T2 (6x1)", quantityWithoutWaste: t2Qty, unit: "un", category: "Anclajes y Tornillería"});

    const jointLength = netArea * 1.7;
    const cintaQty = jointLength / 150;
    calculatedQuantities.push({ description: "Cinta de Papel (rollo 150m)", quantityWithoutWaste: cintaQty, unit: "un", category: "Aislación y Capa Interior"});
    
    const masillaQty = (netArea * 1.7) / 32;
    calculatedQuantities.push({ description: "Masilla para Juntas (balde 32kg)", quantityWithoutWaste: masillaQty, unit: "un", category: "Aislación y Capa Interior"});

    return calculatedQuantities.map(m => {
        const quantityWithWaste = m.quantityWithoutWaste * wasteFactor;
        return {
            description: m.description,
            unit: m.unit,
            category: m.category,
            quantity: Math.ceil(quantityWithWaste),
            quantityWithoutWaste: Math.ceil(m.quantityWithoutWaste),
            consumptionRate: m.quantityWithoutWaste / grossArea
        }
    }).filter(m => m.quantity > 0);
}

    