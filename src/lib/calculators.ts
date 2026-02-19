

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
    
    const materials = [
        { key: 'solera', description: "Solera de 35 mm", unit: "ml", category: "Estructura" },
        { key: 'montante', description: "Montante de 35 mm", unit: "ml", category: "Estructura" },
        { key: 'placa', description: "Placa de 9,5 mm", unit: "un", category: "Emplacado" },
        { key: 'masillaPasta', description: "Masilla en pasta x kg", unit: "kg", category: "Masillado" },
        { key: 'masillaPolvo', description: "Masilla en polvo x kg", unit: "kg", category: "Masillado" },
        { key: 'cinta', description: "Cinta de papel x ml", unit: "ml", category: "Masillado" },
        { key: 'tarugos8', description: "Tarugos nº 8", unit: "un", category: "Tornillería" },
        { key: 'tornillos8', description: "Tornillos nº 8", unit: "un", category: "Tornillería" },
        { key: 'tornillosT1aguja', description: "Tornillos T1 punta aguja", unit: "un", category: "Tornillería" },
        { key: 'tornillosT2aguja', description: "Tornillos T2 punta aguja", unit: "un", category: "Tornillería" },
    ];
    
    return materials.map(m => {
        const rate = consumptionRates[m.key as keyof typeof consumptionRates];
        const quantityWithoutWaste = area * rate;
        return {
            description: m.description,
            consumptionRate: rate,
            quantity: Math.round(quantityWithoutWaste * wasteFactor),
            quantityWithoutWaste,
            unit: m.unit,
            category: m.category,
        }
    });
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
        { description: "Largueros de 3,66", rate: 0.52, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 0,60", rate: 2.7, unit: "ml", category: "Estructura" },
        { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Placa Nebula de 60x1,20", rate: 1.46, unit: "un", category: "Placas" },
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Fijaciones" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Fijaciones" },
        { description: "Tornillos T1 punta mecha", rate: 2, unit: "un", category: "Fijaciones" },
        { description: "Tornillos T1 punta aguja", rate: 2, unit: "un", category: "Fijaciones" },
    ];
    
    return materialsData.map(m => {
        const quantityWithoutWaste = area * m.rate;
        return {
            description: m.description,
            consumptionRate: m.rate,
            quantity: Math.round(quantityWithoutWaste * wasteFactor),
            quantityWithoutWaste: quantityWithoutWaste,
            unit: m.unit,
            category: m.category
        }
    });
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
    
    return materialsData.map(m => {
        const quantityWithoutWaste = area * m.rate;
        return {
            description: m.description,
            consumptionRate: m.rate,
            quantity: Math.round(quantityWithoutWaste * wasteFactor),
            quantityWithoutWaste: quantityWithoutWaste,
            unit: m.unit,
            category: m.category
        }
    });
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
    
    const materials = [
        { key: 'solera', description: "Solera de 35 mm", unit: "ml", category: "Estructura" },
        { key: 'montante', description: "Montante de 35 mm", unit: "ml", category: "Estructura" },
        { key: 'placa', description: "Placa de 12,5 mm", unit: "un", category: "Emplacado" },
        { key: 'masilla', description: "Masilla x kg", unit: "kg", category: "Masillado" },
        { key: 'cinta', description: "Cinta de papel x ml", unit: "ml", category: "Masillado" },
        { key: 'fijaciones', description: "Fijaciones (Tarugo y Tornillo del 8)", unit: "un", category: "Tornillería" },
        { key: 'tornillosT1', description: "Tornillos T1 punta aguja", unit: "un", category: "Tornillería" },
        { key: 'tornillosT2', description: "Tornillos T2 punta aguja", unit: "un", category: "Tornillería" },
    ];

    return materials.map(m => {
        const rate = consumptionRates[m.key as keyof typeof consumptionRates];
        const quantityWithoutWaste = area * rate;
        return {
            description: m.description,
            consumptionRate: rate,
            quantity: Math.round(quantityWithoutWaste * wasteFactor),
            quantityWithoutWaste,
            unit: m.unit,
            category: m.category,
        }
    });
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

    const materials = [
        { key: 'perfilOmega', description: "Perfil Omega", unit: "ml", category: "Estructura" },
        { key: 'placa', description: "Placa de 12,5 mm", unit: "un", category: "Emplacado" },
        { key: 'masillaPasta', description: "Masilla en pasta x kg", unit: "kg", category: "Masillado" },
        { key: 'masillaPolvo', description: "Masilla en polvo x kg", unit: "kg", category: "Masillado" },
        { key: 'cinta', description: "Cinta de papel x ml", unit: "ml", category: "Masillado" },
        { key: 'tarugos8', description: "Tarugos nº 8", unit: "un", category: "Tornillería" },
        { key: 'tornillos8', description: "Tornillos nº 8", unit: "un", category: "Tornillería" },
        { key: 'tornillosT1', description: "Tornillos T1 punta aguja", unit: "un", category: "Tornillería" },
        { key: 'tornillosT2', description: "Tornillos T2 punta aguja", unit: "un", category: "Tornillería" },
    ];
    
    return materials.map(m => {
        const rate = consumptionRates[m.key as keyof typeof consumptionRates];
        const quantityWithoutWaste = area * rate;
        return {
            description: m.description,
            consumptionRate: rate,
            quantity: Math.round(quantityWithoutWaste * wasteFactor),
            quantityWithoutWaste,
            unit: m.unit,
            category: m.category,
        }
    });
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
        { key: 'solera35', description: "Solera 35 mm", unit: "perfil", category: "Estructura" },
        { key: 'montante34', description: "Montante 34 mm", unit: "perfil", category: "Estructura" },
        { key: 'machPvc', description: "Mach PVC 14 mm 20*200*3,00 Mts", unit: "placa", category: "Emplacado" },
        { key: 'bordeJ', description: 'Borde "J"', unit: "ml", category: "Estructura" },
        { key: 'tarugo8', description: "Tarugo 8 mm", unit: "unidad", category: "Tornillería" },
        { key: 'tornillo8', description: "Tornillo 8 mm", unit: "unidad", category: "Tornillería" },
        { key: 't1Mecha', description: "Tornillo T1 punta mecha", unit: "unidad", category: "Tornillería" },
        { key: 't1Aguja', description: "Tornillo T1 punta aguja", unit: "unidad", category: "Tornillería" },
        { key: 't2Aguja', description: "Tornillo T2 punta aguja", unit: "unidad", category: "Tornillería" },
    ];
    
    return materials.map(m => {
        const rate = consumptionRates[m.key as keyof typeof consumptionRates];
        const quantityWithoutWaste = area * rate;
        return {
            description: m.description,
            consumptionRate: rate,
            quantity: Math.round(quantityWithoutWaste * wasteFactor),
            quantityWithoutWaste,
            unit: m.unit,
            category: m.category,
        }
    });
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
    const wasteFactor = 1.10; // 10% waste

    if (netArea <= 0) return [];
    
    const materials: Omit<MaterialItem, 'quantity' | 'quantityWithoutWaste'>[] = [];
    const calculatedQuantities: {description: string, quantity: number, quantityWithoutWaste: number, unit: string, category: string}[] = [];
    
    const profileLength = 2.6;
    const panelLength = 2.4;
    const panelWidth = 1.2;
    const panelArea = panelWidth * panelLength;

    // Estructura
    const solerasQty = (length * (isDouble ? 4 : 2)) / profileLength;
    calculatedQuantities.push({ description: `Soleras 70mm (tira ${profileLength}m)`, quantity: Math.ceil(solerasQty * wasteFactor), quantityWithoutWaste: solerasQty, unit: "un", category: "Estructura" });
    
    const numStuds = Math.ceil(length / 0.48) + 1;
    const openingStuds = openings.length * 2;
    const totalStuds = (numStuds + openingStuds) * (isDouble ? 2 : 1);
    const montantesQty = (totalStuds * height) / profileLength;
    calculatedQuantities.push({ description: `Montantes 69mm (tira ${profileLength}m)`, quantity: Math.ceil(montantesQty * wasteFactor), quantityWithoutWaste: montantesQty, unit: "un", category: "Estructura" });
    
    const fijacionesQty = length / 0.6 * (isDouble ? 4 : 2);
    calculatedQuantities.push({ description: "Fijaciones (Tarugo y Tornillo del 8)", quantity: Math.ceil(fijacionesQty * wasteFactor), quantityWithoutWaste: fijacionesQty, unit: "un", category: "Estructura" });
    
    if (acousticBands) {
        const bandasQty = length * (isDouble ? 4 : 2);
        calculatedQuantities.push({ description: "Banda Acústica", quantity: bandasQty * wasteFactor, quantityWithoutWaste: bandasQty, unit: "ml", category: "Estructura" });
    }

    const totalPanelArea = netArea * (isDouble ? 4 : 2);

    // Tornillería
    const t1Qty = totalStuds * 10;
    calculatedQuantities.push({ description: "Tornillos T1 (punta aguja)", quantity: Math.ceil(t1Qty * wasteFactor), quantityWithoutWaste: t1Qty, unit: "un", category: "Tornillería" });
    const t2Qty = totalPanelArea * 15;
    calculatedQuantities.push({ description: "Tornillos T2 (punta aguja)", quantity: Math.ceil(t2Qty * wasteFactor), quantityWithoutWaste: t2Qty, unit: "un", category: "Tornillería" });

    // Aislación
    if (insulation) {
        const lanaQty = netArea;
        calculatedQuantities.push({ description: "Lana de Vidrio 70mm", quantity: lanaQty * wasteFactor, quantityWithoutWaste: lanaQty, unit: "m²", category: "Aislación" });
    }

    // Emplacado
    const panelsQty = totalPanelArea / panelArea;
    calculatedQuantities.push({ description: `Placa de Yeso 12.5mm (${panelWidth}x${panelLength}m)`, quantity: Math.ceil(panelsQty * wasteFactor), quantityWithoutWaste: panelsQty, unit: "un", category: "Emplacado" });

    // Masillado
    const jointLength = totalPanelArea * 1.7;
    const cintaQty = jointLength / 150;
    calculatedQuantities.push({ description: "Cinta de Papel (rollo 150m)", quantity: Math.ceil(cintaQty * wasteFactor), quantityWithoutWaste: cintaQty, unit: "un", category: "Masillado" });
    const masillaQty = (jointLength * 1) / 32;
    calculatedQuantities.push({ description: "Masilla para Juntas (balde 32kg)", quantity: Math.ceil(masillaQty * wasteFactor), quantityWithoutWaste: masillaQty, unit: "un", category: "Masillado" });
    
    return calculatedQuantities.map(m => ({ ...m, quantity: parseFloat(m.quantity.toFixed(2)), quantityWithoutWaste: m.quantityWithoutWaste ? parseFloat(m.quantityWithoutWaste.toFixed(2)) : undefined })).filter(m => m.quantity > 0);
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
    const wasteFactor = 1.10;

    if (netArea <= 0) return [];
    
    const calculatedQuantities: {description: string, quantity: number, quantityWithoutWaste: number, unit: string, category: string}[] = [];
    const profileLength = 6;

    // Estructura
    const soleraQty = (length * 2) / profileLength;
    calculatedQuantities.push({ description: "Solera PGU 100x0.9mm (tira 6m)", quantity: Math.ceil(soleraQty * wasteFactor), quantityWithoutWaste: soleraQty, unit: "un", category: "Estructura" });
    
    const numStuds = Math.ceil(length / 0.40) + 1;
    const openingStuds = openings.length * 3; // dintel, jamba x2
    const totalStuds = numStuds + openingStuds;
    const montanteQty = (totalStuds * height) / profileLength;
    calculatedQuantities.push({ description: "Montante PGC 100x0.9mm (tira 6m)", quantity: Math.ceil(montanteQty * wasteFactor), quantityWithoutWaste: montanteQty, unit: "un", category: "Estructura" });
    
    // Arriostramiento
    const numBraces = Math.ceil(length / 4);
    const braceLength = Math.sqrt(Math.pow(4, 2) + Math.pow(height, 2));
    const braceQty = numBraces * braceLength;
    calculatedQuantities.push({ description: "Cruz de San Andrés (fleje 1.5')", quantity: braceQty * wasteFactor, quantityWithoutWaste: braceQty, unit: "ml", category: "Estructura" });

    // Anclajes
    const anclajeQty = Math.ceil(length / 0.6);
    calculatedQuantities.push({ description: "Anclaje Químico con Varilla", quantity: Math.ceil(anclajeQty * wasteFactor), quantityWithoutWaste: anclajeQty, unit: "un", category: "Anclajes y Tornillería" });
    const hexQty = totalStuds * 4;
    calculatedQuantities.push({ description: "Tornillos Hexagonales (10x3/4)", quantity: Math.ceil(hexQty * wasteFactor), quantityWithoutWaste: hexQty, unit: "un", category: "Anclajes y Tornillería" });
    
    // Capa Exterior
    const osbPanelArea = 1.22 * 2.44;
    const osbQty = (netArea / osbPanelArea);
    calculatedQuantities.push({ description: "Placa OSB 11.1mm (1.22x2.44m)", quantity: Math.ceil(osbQty * wasteFactor), quantityWithoutWaste: osbQty, unit: "un", category: "Capa Exterior" });

    const barreraQty = (grossArea) / 50;
    calculatedQuantities.push({ description: "Barrera de Agua y Viento (rollo 50m²)", quantity: Math.ceil(barreraQty * wasteFactor), quantityWithoutWaste: barreraQty, unit: "un", category: "Capa Exterior" });

    const tornillosOsbQty = netArea * 25;
    calculatedQuantities.push({ description: "Tornillos para OSB (10x1 5/8)", quantity: Math.ceil(tornillosOsbQty * wasteFactor), quantityWithoutWaste: tornillosOsbQty, unit: "un", category: "Anclajes y Tornillería" });
    
    if (exteriorFinish === 'osb_eps') {
        const epsQty = netArea;
        calculatedQuantities.push({ description: "Placa EPS 20kg/m³ (espesor 50mm)", quantity: epsQty * wasteFactor, quantityWithoutWaste: epsQty, unit: "m²", category: "Capa Exterior" });
        const baseCoatQty = (netArea * 5) / 25;
        calculatedQuantities.push({ description: "Base Coat (bolsa 25kg)", quantity: Math.ceil(baseCoatQty * wasteFactor), quantityWithoutWaste: baseCoatQty, unit: "un", category: "Capa Exterior" });
        const mallaQty = (netArea) / 50;
        calculatedQuantities.push({ description: "Malla de Fibra de Vidrio (rollo 50m²)", quantity: Math.ceil(mallaQty * wasteFactor), quantityWithoutWaste: mallaQty, unit: "un", category: "Capa Exterior" });
    }

    // Aislación Interior
    if (insulation) {
        const lanaQty = netArea;
        calculatedQuantities.push({ description: "Lana de Vidrio 100mm", quantity: lanaQty * wasteFactor, quantityWithoutWaste: lanaQty, unit: "m²", category: "Aislación y Capa Interior" });
    }
    
    // Capa Interior
    const gypsumPanelArea = 1.2 * 2.4;
    const gypsumQty = netArea / gypsumPanelArea;
    calculatedQuantities.push({ description: "Placa de Yeso 12.5mm (1.20x2.40m)", quantity: Math.ceil(gypsumQty * wasteFactor), quantityWithoutWaste: gypsumQty, unit: "un", category: "Aislación y Capa Interior" });
    
    const t2Qty = netArea * 15;
    calculatedQuantities.push({ description: "Tornillos T2 (6x1)", quantity: Math.ceil(t2Qty * wasteFactor), quantityWithoutWaste: t2Qty, unit: "un", category: "Anclajes y Tornillería" });

    const jointLength = netArea * 1.7;
    const cintaQty = jointLength / 150;
    calculatedQuantities.push({ description: "Cinta de Papel (rollo 150m)", quantity: Math.ceil(cintaQty * wasteFactor), quantityWithoutWaste: cintaQty, unit: "un", category: "Aislación y Capa Interior" });
    
    const masillaQty = (netArea * 1.7) / 32;
    calculatedQuantities.push({ description: "Masilla para Juntas (balde 32kg)", quantity: Math.ceil(masillaQty * wasteFactor), quantityWithoutWaste: masillaQty, unit: "un", category: "Aislación y Capa Interior" });

    return calculatedQuantities.map(m => ({ ...m, quantity: parseFloat(m.quantity.toFixed(2)), quantityWithoutWaste: m.quantityWithoutWaste ? parseFloat(m.quantityWithoutWaste.toFixed(2)) : undefined })).filter(m => m.quantity > 0);
}
