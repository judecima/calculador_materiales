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

    const materials: Omit<MaterialItem, 'quantity'>[] = [
        { description: "Solera de 35 mm", consumptionRate: consumptionRates.solera, unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", consumptionRate: consumptionRates.montante, unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5 mm", consumptionRate: consumptionRates.placa, unit: "un", category: "Emplacado" },
        { description: "Masilla en pasta x kg", consumptionRate: consumptionRates.masillaPasta, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo x kg", consumptionRate: consumptionRates.masillaPolvo, unit: "kg", category: "Masillado" },
        { description: "Cinta de papel x ml", consumptionRate: consumptionRates.cinta, unit: "ml", category: "Masillado" },
        { description: "Tarugos nº 8", consumptionRate: consumptionRates.tarugos8, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", consumptionRate: consumptionRates.tornillos8, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", consumptionRate: consumptionRates.tornillosT1aguja, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", consumptionRate: consumptionRates.tornillosT2aguja, unit: "un", category: "Tornillería" },
    ];
    
    return materials.map(m => ({
        ...m,
        quantity: Math.round(area * m.consumptionRate! * wasteFactor),
    }));
}

// --- CIELO RASO DESMONTABLE ---
export type SuspendedCeilingMaterialsInput = {
    area: number;
};

export function calculateSuspendedCeilingMaterials(input: SuspendedCeilingMaterialsInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;

    const consumptionRatesMl = {
        perimetrales: 0.48,
        largueros: 0.52,
        travesanos: 2.7,
        anguloAjuste: 0.48,
    };
    const consumptionRatesUn = {
        placa: 1.46,
        tarugos8: 5,
        tornillos8: 5,
        tornillosT1mecha: 2,
        tornillosT1aguja: 2,
    };

    const perimetralesMlTotal = area * consumptionRatesMl.perimetrales * wasteFactor;
    const larguerosMlTotal = area * consumptionRatesMl.largueros * wasteFactor;
    const travesanosMlTotal = area * consumptionRatesMl.travesanos * wasteFactor;
    const anguloAjusteMlTotal = area * consumptionRatesMl.anguloAjuste * wasteFactor;

    const materialsBase: Omit<MaterialItem, 'quantity' | 'consumptionRate'>[] = [
        { description: "Perimetrales de 3 mts", unit: "un", category: "Estructura" },
        { description: "Largueros de 3,66 mts", unit: "un", category: "Estructura" },
        { description: "Travesaños de 0,60 mts", unit: "un", category: "Estructura" },
        { description: "Angulo de ajuste (3 mts)", unit: "un", category: "Estructura" },
        { description: "Placa Nebula de 60x1,20", unit: "un", category: "Placas" },
        { description: "Tarugos nº 8", unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta mecha", unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", unit: "un", category: "Tornillería" },
    ];

    return materialsBase.map(m => {
        let quantity = 0;
        let consumptionRate = 0;

        switch (m.description) {
            case "Perimetrales de 3 mts":
                quantity = Math.ceil(perimetralesMlTotal / 3);
                consumptionRate = consumptionRatesMl.perimetrales / 3;
                break;
            case "Largueros de 3,66 mts":
                quantity = Math.ceil(larguerosMlTotal / 3.66);
                consumptionRate = consumptionRatesMl.largueros / 3.66;
                break;
            case "Travesaños de 0,60 mts":
                quantity = Math.ceil(travesanosMlTotal / 0.60);
                consumptionRate = consumptionRatesMl.travesanos / 0.60;
                break;
            case "Angulo de ajuste (3 mts)":
                quantity = Math.ceil(anguloAjusteMlTotal / 3);
                consumptionRate = consumptionRatesMl.anguloAjuste / 3;
                break;
            case "Placa Nebula de 60x1,20":
                quantity = Math.ceil(area * consumptionRatesUn.placa * wasteFactor);
                consumptionRate = consumptionRatesUn.placa;
                break;
            case "Tarugos nº 8":
                quantity = Math.ceil(area * consumptionRatesUn.tarugos8 * wasteFactor);
                consumptionRate = consumptionRatesUn.tarugos8;
                break;
            case "Tornillos nº 8":
                quantity = Math.ceil(area * consumptionRatesUn.tornillos8 * wasteFactor);
                consumptionRate = consumptionRatesUn.tornillos8;
                break;
            case "Tornillos T1 punta mecha":
                quantity = Math.ceil(area * consumptionRatesUn.tornillosT1mecha * wasteFactor);
                consumptionRate = consumptionRatesUn.tornillosT1mecha;
                break;
            case "Tornillos T1 punta aguja":
                quantity = Math.ceil(area * consumptionRatesUn.tornillosT1aguja * wasteFactor);
                consumptionRate = consumptionRatesUn.tornillosT1aguja;
                break;
        }
        return { ...m, quantity, consumptionRate };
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

    if (netArea <= 0) return [];
    
    const materials: MaterialItem[] = [];
    const profileLength = 2.6; // Changed to 2.6m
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
