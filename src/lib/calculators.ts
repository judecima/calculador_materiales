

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

// --- CIELO RASO JUNTA TOMADA ---
export type CeilingMaterialsInput = {
    area: number;
};

export function calculateCeilingMaterials(input: CeilingMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];
    
    const wasteFactor = 1.08;

    const consumptionRates = {
        solera: 0.55,
        montante: 1.34,
        placa: 0.36,
        masillaPasta: 0.5,
        masillaPolvo: 0.6,
        cinta: 2.01,
        tarugos8: 5,
        tornillos8: 5,
        tornillosT1aguja: 12,
        tornillosT2aguja: 24,
    };

    const materials: Omit<MaterialItem, 'quantity' | 'consumptionRate'>[] = [
        { description: "Solera de 35 mm", unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5 mm", unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", unit: "un", category: "Tornillería" },
    ];
    
    return [
        { description: "Solera de 35 mm", consumptionRate: consumptionRates.solera, quantity: Math.round(area * consumptionRates.solera * wasteFactor), unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", consumptionRate: consumptionRates.montante, quantity: Math.round(area * consumptionRates.montante * wasteFactor), unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5 mm", consumptionRate: consumptionRates.placa, quantity: Math.round(area * consumptionRates.placa * wasteFactor), unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", consumptionRate: consumptionRates.masillaPasta, quantity: Math.round(area * consumptionRates.masillaPasta * wasteFactor), unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", consumptionRate: consumptionRates.masillaPolvo, quantity: Math.round(area * consumptionRates.masillaPolvo * wasteFactor), unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", consumptionRate: consumptionRates.cinta, quantity: Math.round(area * consumptionRates.cinta * wasteFactor), unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", consumptionRate: consumptionRates.tarugos8, quantity: Math.round(area * consumptionRates.tarugos8 * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", consumptionRate: consumptionRates.tornillos8, quantity: Math.round(area * consumptionRates.tornillos8 * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", consumptionRate: consumptionRates.tornillosT1aguja, quantity: Math.round(area * consumptionRates.tornillosT1aguja * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", consumptionRate: consumptionRates.tornillosT2aguja, quantity: Math.round(area * consumptionRates.tornillosT2aguja * wasteFactor), unit: "un", category: "Tornillería" },
    ];
}

// --- CIELO RASO DESMONTABLE 60x60 ---
export type SuspendedCeilingMaterialsInput = {
    area: number;
};

export function calculateSuspendedCeilingMaterials(input: SuspendedCeilingMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;

    const materialsData = [
        { description: "Perimetrales de 3 mts", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Largueros de 3,66", rate: 0.84, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 1,22", rate: 0.84, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 0,61", rate: 1.68, unit: "ml", category: "Estructura" },
        { description: "Placa Fissurada 60x60", rate: 2.78, unit: "un", category: "Placas" },
        { description: "Alambre galvanizado", rate: 0.7, unit: "kg", category: "Fijaciones" },
        { description: "Fijaciones (Tarugo y Tornillo del 8)", rate: 0.7, unit: "un", category: "Fijaciones" },
    ];
    
    return materialsData.map(m => ({
        description: m.description,
        consumptionRate: m.rate,
        quantity: Math.round(area * m.rate * wasteFactor),
        unit: m.unit,
        category: m.category
    }));
}

// --- CIELO RASO DESMONTABLE 120x60 ---
export type SuspendedCeiling120x60MaterialsInput = {
    area: number;
};

export function calculateSuspendedCeiling120x60Materials(input: SuspendedCeiling120x60MaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;

    const materialsData = [
        { description: "Perimetrales de 3 mts", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Largueros de 3,66", rate: 0.84, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 1,22", rate: 1.68, unit: "ml", category: "Estructura" },
        { description: "Placa Fissurada 60x120", rate: 1.39, unit: "un", category: "Placas" },
        { description: "Alambre galvanizado", rate: 0.7, unit: "kg", category: "Fijaciones" },
        { description: "Fijaciones (Tarugo y Tornillo del 8)", rate: 0.7, unit: "un", category: "Fijaciones" },
    ];
    
    return materialsData.map(m => ({
        description: m.description,
        consumptionRate: m.rate,
        quantity: Math.round(area * m.rate * wasteFactor),
        unit: m.unit,
        category: m.category
    }));
}

// --- REVESTIMIENTO 35mm ---
export type RevestimientoMaterialsInput = {
    area: number;
};

export function calculateRevestimientoMaterials(input: RevestimientoMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;

    const consumptionRates = {
        solera: 0.7,
        montante: 2.08,
        placa: 0.36,
        masilla: 0.9,
        cinta: 1.7,
        fijaciones: 5,
        tornillosT1: 2,
        tornillosT2: 15,
    };

    return [
        { description: "Solera de 35 mm", consumptionRate: consumptionRates.solera, quantity: Math.round(area * consumptionRates.solera * wasteFactor), unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", consumptionRate: consumptionRates.montante, quantity: Math.round(area * consumptionRates.montante * wasteFactor), unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5 mm", consumptionRate: consumptionRates.placa, quantity: Math.round(area * consumptionRates.placa * wasteFactor), unit: "un", category: "Emplacado" },
        { description: "Masilla x kg", consumptionRate: consumptionRates.masilla, quantity: Math.round(area * consumptionRates.masilla * wasteFactor), unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", consumptionRate: consumptionRates.cinta, quantity: Math.round(area * consumptionRates.cinta * wasteFactor), unit: "ml", category: "Masillado" },
        { description: "Fijaciones (Tarugo y Tornillo del 8)", consumptionRate: consumptionRates.fijaciones, quantity: Math.round(area * consumptionRates.fijaciones * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", consumptionRate: consumptionRates.tornillosT1, quantity: Math.round(area * consumptionRates.tornillosT1 * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", consumptionRate: consumptionRates.tornillosT2, quantity: Math.round(area * consumptionRates.tornillosT2 * wasteFactor), unit: "un", category: "Tornillería" },
    ];
}


// --- REVESTIMIENTO CON OMEGA ---
export type RevestimientoOmegaMaterialsInput = {
    area: number;
};

export function calculateRevestimientoOmegaMaterials(input: RevestimientoOmegaMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;

    const consumptionRates = {
        perfilOmega: 0.88,
        placa: 0.39,
        masillaPasta: 0.5,
        masillaPolvo: 0.6,
        cinta: 2.01,
        tarugos8: 9,
        tornillos8: 9,
        tornillosT1: 3,
        tornillosT2: 24,
    };

    return [
        { description: "Perfil Omega", consumptionRate: consumptionRates.perfilOmega, quantity: Math.round(area * consumptionRates.perfilOmega * wasteFactor), unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5 mm", consumptionRate: consumptionRates.placa, quantity: Math.round(area * consumptionRates.placa * wasteFactor), unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", consumptionRate: consumptionRates.masillaPasta, quantity: Math.round(area * consumptionRates.masillaPasta * wasteFactor), unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", consumptionRate: consumptionRates.masillaPolvo, quantity: Math.round(area * consumptionRates.masillaPolvo * wasteFactor), unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", consumptionRate: consumptionRates.cinta, quantity: Math.round(area * consumptionRates.cinta * wasteFactor), unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", consumptionRate: consumptionRates.tarugos8, quantity: Math.round(area * consumptionRates.tarugos8 * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", consumptionRate: consumptionRates.tornillos8, quantity: Math.round(area * consumptionRates.tornillos8 * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", consumptionRate: consumptionRates.tornillosT1, quantity: Math.round(area * consumptionRates.tornillosT1 * wasteFactor), unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", consumptionRate: consumptionRates.tornillosT2, quantity: Math.round(area * consumptionRates.tornillosT2 * wasteFactor), unit: "un", category: "Tornillería" },
    ];
}

// --- TABLILLAS DE PVC ---
export type PvcSlatsMaterialsInput = {
    area: number;
};

export function calculatePvcSlatsMaterials(input: PvcSlatsMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.02;

    const consumptionRates = {
        solera35: 0.715,
        montante34: 0.89,
        machPvc: 1.78,
        bordeJ: 0.22,
        tarugo8: 2.97,
        tornillo8: 2.97,
        t1Mecha: 2.97,
        t1Aguja: 20.05,
        t2Aguja: 3.71,
    };

    const materials = [
        { description: "Solera 35 mm", consumptionRate: consumptionRates.solera35, unit: "perfil", category: "Estructura" },
        { description: "Montante 34 mm", consumptionRate: consumptionRates.montante34, unit: "perfil", category: "Estructura" },
        { description: "Mach PVC 14 mm 20*200*3,00 Mts", consumptionRate: consumptionRates.machPvc, unit: "placa", category: "Emplacado" },
        { description: 'Borde "J"', consumptionRate: consumptionRates.bordeJ, unit: "ml", category: "Estructura" },
        { description: "Tarugo 8 mm", consumptionRate: consumptionRates.tarugo8, unit: "unidad", category: "Tornillería" },
        { description: "Tornillo 8 mm", consumptionRate: consumptionRates.tornillo8, unit: "unidad", category: "Tornillería" },
        { description: "Tornillo T1 punta mecha", consumptionRate: consumptionRates.t1Mecha, unit: "unidad", category: "Tornillería" },
        { description: "Tornillo T1 punta aguja", consumptionRate: consumptionRates.t1Aguja, unit: "unidad", category: "Tornillería" },
        { description: "Tornillo T2 punta aguja", consumptionRate: consumptionRates.t2Aguja, unit: "unidad", category: "Tornillería" },
    ];
    
    return materials.map(m => ({
        ...m,
        quantity: Math.round(area * m.consumptionRate * wasteFactor),
    }));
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
    const profileLength = 2.6;
    const panelLength = 2.4;
    const panelWidth = 1.2;
    const panelArea = panelWidth * panelLength;

    // Estructura
    const solerasCount = Math.ceil((length * (isDouble ? 4 : 2)) / profileLength);
    const numStuds = Math.ceil(length / 0.48) + 1;
    const openingStuds = openings.length * 2;
    const totalStuds = (numStuds + openingStuds) * (isDouble ? 2 : 1);
    const montantesCount = Math.ceil((totalStuds * height) / profileLength);


    materials.push({ description: `Soleras 70mm (tira ${profileLength}m)`, quantity: solerasCount, unit: "un", category: "Estructura" });
    materials.push({ description: `Montantes 69mm (tira ${profileLength}m)`, quantity: montantesCount, unit: "un", category: "Estructura" });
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

    