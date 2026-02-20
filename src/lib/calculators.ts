
export type MaterialItem = {
    description: string;
    quantity: number; // Final CEILED quantity WITH waste
    unit: string;
    category?: string;
    consumptionRate?: number;
    quantityWithoutWaste: number; // Original decimal quantity WITHOUT waste
};

export type Opening = {
    width: number;
    height: number;
};

// --- INPUT TYPES ---
export type AreaInput = {
    area: number;
};

/**
 * Reusable helper to calculate material quantities exactly like the Excel formula.
 * base = area × rate
 * withWaste = base × wasteFactor
 * final = CEILING(withWaste)
 * @param area The project area (m²).
 * @param rate The consumption rate of the material per m².
 * @param wasteFactor The waste factor (e.g., 1.05 for 5% waste).
 * @returns An object with the original decimal `quantityWithoutWaste` and the final `quantity` rounded up.
 */
function calculateMaterial(area: number, rate: number, wasteFactor: number) {
    const quantityWithoutWaste = area * rate;
    const quantityWithWaste = quantityWithoutWaste * wasteFactor;

    return {
        quantityWithoutWaste: quantityWithoutWaste,
        quantity: quantityWithWaste,
    };
}


/**
 * 1. Calculates materials for "Cielo Raso Junta Tomada".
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
        { description: "Tornillos T1 punta mecha", rate: 0, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 12, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    }).filter(m => m.quantity > 0 || m.quantityWithoutWaste > 0);
}


/**
 * 2. Calculates materials for "Cielo Raso Desmontable 60x60".
 */
export function calculateSuspendedCeilingMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Perimetrales de 3 mts", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Largueros de 3,66", rate: 0.52, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 0.60", rate: 2.7, unit: "ml", category: "Estructura" },
        { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Placa Nebula de 60x1,20", rate: 1.46, unit: "placa", category: "Estructura" },
        {description: "Tarugos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 2, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 2, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 3. Calculates materials for "Cielo Raso Desmontable 120x60".
 */
export function calculateSuspendedCeiling120x60Materials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Perimetrales de 3 mts", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Largueros de 3,66", rate: 0.52, unit: "ml", category: "Estructura" },
        { description: "Travesaños de 0.60", rate: 1.4, unit: "ml", category: "Estructura" },
        { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Placa Nebula de 60x1,20", rate: 1.46, unit: "placa", category: "Estructura" },
        {description: "Tarugos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 2, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 2, unit: "un", category: "Tornillería" },
    ];


    return materialsData.map(material => {
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 4. Calculates materials for "Revestimiento de 35 mm".
 */
export function calculateRevestimientoMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];

    const wasteFactor = 1.02;
    const materialsData = [
        { description: "Solera de 35 mm", rate: 0.6, unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", rate: 1.25, unit: "ml", category: "Estructura" },
        { description: "Placa de 9,5", rate: 0.36, unit: "un", category: "Emplacado" },
        { description: "Cinta de papel", rate: 2.01, unit: "ml", category: "Masillado" },
        { description: "Masilla en pasta", rate: 0.5, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo", rate: 0.6, unit: "kg", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 12, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 5. Calculates materials for "Revestimiento con Omega".
 */
export function calculateRevestimientoOmegaMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];
    
    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Perfil Omega", rate: 0.88, unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5", rate: 0.39, unit: "un", category: "Emplacado" },
        { description: "Cinta de papel", rate: 2.01, unit: "ml", category: "Masillado" },
        { description: "Masilla en pasta", rate: 0.5, unit: "kg", category: "Masillado" },
        { description: "Masilla en polvo", rate: 0.6, unit: "kg", category: "Masillado" },
        { description: "Tarugos nº 8", rate: 9, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 9, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 3, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 24, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 6. Calculates materials for "Tablillas de PVC".
 */
export function calculatePvcSlatsMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
    if (area <= 0) return [];
    
    const wasteFactor = 1.02;
    const materialsData = [
        { description: 'Solera 35 mm', rate: 0.715, unit: 'perfil', category: 'Estructura' },
        { description: 'Montante 34 mm', rate: 0.89, unit: 'perfil', category: 'Estructura' },
        { description: 'Mach PVC 14 mm 20*200*3,00 Mts', rate: 1.78, unit: 'm2', category: 'Emplacado' },
        { description: 'Borde "J"', rate: 0.22, unit: 'ml', category: 'Estructura' },
        { description: "Tarugos nº 8", rate: 2.97, unit: "un", category: "Tornillería" },
        { description: "Tornillos nº 8", rate: 2.97, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta mecha", rate: 2.97, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1 punta aguja", rate: 20.05, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2 punta aguja", rate: 3.71, unit: "un", category: "Tornillería" },
    ];

    return materialsData.map(material => {
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    });
}

/**
 * 7. Calculates materials for "Tabique Junta Tomada".
 */
export function calculateTabiqueMaterials(input: AreaInput): MaterialItem[] {
    const { area } = input;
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
        const { quantity, quantityWithoutWaste } = calculateMaterial(area, material.rate, wasteFactor);
        return {
            description: material.description,
            consumptionRate: material.rate,
            quantity,
            quantityWithoutWaste,
            unit: material.unit,
            category: material.category,
        };
    }).filter(m => m.quantity > 0 || m.quantityWithoutWaste > 0);
}
