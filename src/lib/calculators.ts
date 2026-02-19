export type MaterialItem = {
    description: string;
    quantity: number;
    unit: string;
    category?: string;
    consumptionRate?: number;
};

export type Opening = {
    width: number;
    height: number;
};

// --- CIELO RASO ---
export type CeilingMaterialsInput = {
    area: number;
    panelType: string;
};

export function calculateCeilingMaterials(input: CeilingMaterialsInput): MaterialItem[] {
    const { area, panelType } = input;
    if (area <= 0) return [];
    
    const wasteFactor = 1.08;

    const consumptionRates = {
        solera: 0.55,
        montante: 1.34,
        placa: 0.36,
        masillaPasta: 0.5,
        masillaPolvo: 0.6,
        cinta: 2.01,
        tornillos: 16.5,
        alambre: 0.695,
    };

    const materials: MaterialItem[] = [];

    materials.push({
        description: "Solera 35mm",
        consumptionRate: consumptionRates.solera,
        quantity: area * consumptionRates.solera * wasteFactor,
        unit: "ml",
        category: "Estructura",
    });
    materials.push({
        description: "Montante 35mm",
        consumptionRate: consumptionRates.montante,
        quantity: area * consumptionRates.montante * wasteFactor,
        unit: "ml",
        category: "Estructura",
    });
     materials.push({
        description: "Alambre Galvanizado o Suspensión",
        consumptionRate: consumptionRates.alambre,
        quantity: Math.ceil(area * consumptionRates.alambre * wasteFactor),
        unit: "un",
        category: "Estructura",
    });
    materials.push({
        description: `Placas ${panelType}`,
        consumptionRate: consumptionRates.placa,
        quantity: Math.ceil(area * consumptionRates.placa * wasteFactor),
        unit: "un",
        category: "Emplacado",
    });
    materials.push({
        description: "Tornillos (T1, T2, Fijaciones)",
        consumptionRate: consumptionRates.tornillos,
        quantity: Math.ceil(area * consumptionRates.tornillos * wasteFactor),
        unit: "un",
        category: "Tornillería",
    });
    materials.push({
        description: "Masilla en Pasta",
        consumptionRate: consumptionRates.masillaPasta,
        quantity: area * consumptionRates.masillaPasta * wasteFactor,
        unit: "kg",
        category: "Masillado",
    });
     materials.push({
        description: "Masilla en Polvo",
        consumptionRate: consumptionRates.masillaPolvo,
        quantity: area * consumptionRates.masillaPolvo * wasteFactor,
        unit: "kg",
        category: "Masillado",
    });
    materials.push({
        description: "Cinta de Papel para Juntas",
        consumptionRate: consumptionRates.cinta,
        quantity: area * consumptionRates.cinta * wasteFactor,
        unit: "ml",
        category: "Masillado",
    });

    return materials.map(m => ({ ...m, quantity: parseFloat(m.quantity.toFixed(2)) }));
}


// --- DRYWALL ---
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

    if (netArea <= 0) return [];
    
    const materials: MaterialItem[] = [];
    const profileLength = 6;
    const panelLength = 2.4;
    const panelWidth = 1.2;
    const panelArea = panelWidth * panelLength;

    // Estructura
    const solerasCount = Math.ceil((length * (isDouble ? 4 : 2)) / profileLength);
    const numStuds = Math.ceil(length / 0.48) + 1;
    const openingStuds = openings.length * 2;
    const totalStuds = (numStuds + openingStuds) * (isDouble ? 2 : 1);
    const montantesCount = Math.ceil((totalStuds * height) / profileLength);


    materials.push({ description: `Soleras 70mm (tira 6m)`, quantity: solerasCount, unit: "un", category: "Estructura" });
    materials.push({ description: `Montantes 69mm (tira 6m)`, quantity: montantesCount, unit: "un", category: "Estructura" });
    materials.push({ description: "Fijaciones (Tarugo y Tornillo del 8)", quantity: Math.ceil(length / 0.6 * (isDouble ? 4 : 2)), unit: "un", category: "Estructura" });
    
    if (acousticBands) {
        materials.push({ description: "Banda Acústica", quantity: length * (isDouble ? 4 : 2), unit: "ml", category: "Estructura" });
    }

    const totalPanelArea = netArea * (isDouble ? 4 : 2);

    // Tornillería
    materials.push({ description: "Tornillos T1 (punta aguja)", quantity: Math.ceil(totalStuds * 10), unit: "un", category: "Tornillería" });
    materials.push({ description: "Tornillos T2 (punta aguja)", quantity: Math.ceil(totalPanelArea * 15), unit: "un", category: "Tornillería" });

    // Aislación
    if (insulation) {
        materials.push({ description: "Lana de Vidrio 70mm", quantity: netArea, unit: "m²", category: "Aislación" });
    }

    // Emplacado
    const numPanels = Math.ceil((totalPanelArea / panelArea) * 1.1);
    materials.push({ description: `Placa de Yeso 12.5mm (${panelWidth}x${panelLength}m)`, quantity: numPanels, unit: "un", category: "Emplacado" });

    // Masillado
    const jointLength = totalPanelArea * 1.7;
    materials.push({ description: "Cinta de Papel (rollo 150m)", quantity: Math.ceil(jointLength / 150), unit: "un", category: "Masillado" });
    materials.push({ description: "Masilla para Juntas (balde 32kg)", quantity: Math.ceil((jointLength * 1) / 32), unit: "un", category: "Masillado" });
    
    return materials.map(m => ({ ...m, quantity: parseFloat(m.quantity.toFixed(2)) })).filter(m => m.quantity > 0);
}


// --- STEEL FRAME ---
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

    if (netArea <= 0) return [];
    
    const materials: MaterialItem[] = [];
    const profileLength = 6;

    // Estructura
    materials.push({ description: "Solera PGU 100x0.9mm (tira 6m)", quantity: Math.ceil((length * 2) / profileLength), unit: "un", category: "Estructura" });
    const numStuds = Math.ceil(length / 0.40) + 1;
    const openingStuds = openings.length * 3; // dintel, jamba x2
    const totalStuds = numStuds + openingStuds;
    materials.push({ description: "Montante PGC 100x0.9mm (tira 6m)", quantity: Math.ceil((totalStuds * height) / profileLength), unit: "un", category: "Estructura" });
    
    // Arriostramiento
    const numBraces = Math.ceil(length / 4);
    const braceLength = Math.sqrt(Math.pow(4, 2) + Math.pow(height, 2));
    materials.push({ description: "Cruz de San Andrés (fleje 1.5')", quantity: numBraces * braceLength, unit: "ml", category: "Estructura" });

    // Anclajes
    materials.push({ description: "Anclaje Químico con Varilla", quantity: Math.ceil(length / 0.6), unit: "un", category: "Anclajes y Tornillería" });
    materials.push({ description: "Tornillos Hexagonales (10x3/4)", quantity: Math.ceil(totalStuds * 4), unit: "un", category: "Anclajes y Tornillería" });
    
    // Capa Exterior
    const osbPanelArea = 1.22 * 2.44;
    const numOsbPanels = Math.ceil((netArea / osbPanelArea) * 1.1);
    materials.push({ description: "Placa OSB 11.1mm (1.22x2.44m)", quantity: numOsbPanels, unit: "un", category: "Capa Exterior" });
    materials.push({ description: "Barrera de Agua y Viento (rollo 50m²)", quantity: Math.ceil((grossArea * 1.1) / 50), unit: "un", category: "Capa Exterior" });
    materials.push({ description: "Tornillos para OSB (10x1 5/8)", quantity: Math.ceil(netArea * 25), unit: "un", category: "Anclajes y Tornillería" });
    if (exteriorFinish === 'osb_eps') {
        materials.push({ description: "Placa EPS 20kg/m³ (espesor 50mm)", quantity: netArea, unit: "m²", category: "Capa Exterior" });
        materials.push({ description: "Base Coat (bolsa 25kg)", quantity: Math.ceil((netArea * 5) / 25), unit: "un", category: "Capa Exterior" });
        materials.push({ description: "Malla de Fibra de Vidrio (rollo 50m²)", quantity: Math.ceil((netArea * 1.1) / 50), unit: "un", category: "Capa Exterior" });
    }

    // Aislación Interior
    if (insulation) {
        materials.push({ description: "Lana de Vidrio 100mm", quantity: netArea, unit: "m²", category: "Aislación y Capa Interior" });
    }
    
    // Capa Interior
    const gypsumPanelArea = 1.2 * 2.4;
    const numGypsumPanels = Math.ceil((netArea / gypsumPanelArea) * 1.1);
    materials.push({ description: "Placa de Yeso 12.5mm (1.20x2.40m)", quantity: numGypsumPanels, unit: "un", category: "Aislación y Capa Interior" });
    materials.push({ description: "Tornillos T2 (6x1)", quantity: Math.ceil(netArea * 15), unit: "un", category: "Anclajes y Tornillería" });
    const jointLength = netArea * 1.7;
    materials.push({ description: "Cinta de Papel (rollo 150m)", quantity: Math.ceil(jointLength / 150), unit: "un", category: "Aislación y Capa Interior" });
    materials.push({ description: "Masilla para Juntas (balde 32kg)", quantity: Math.ceil((netArea * 1.7) / 32), unit: "un", category: "Aislación y Capa Interior" });

    return materials.map(m => ({ ...m, quantity: parseFloat(m.quantity.toFixed(2)) })).filter(m => m.quantity > 0);
}
