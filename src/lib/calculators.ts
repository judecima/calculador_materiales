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
 * @param wasteFactor The waste factor (e.g., 1.08 for 8% waste).
 * @returns An object with the original decimal `quantityWithoutWaste` and the final `quantity` rounded up.
 */
function calculateMaterial(area: number, rate: number, wasteFactor: number) {
    const quantityWithoutWaste = area * rate;
    const quantityWithWaste = quantityWithoutWaste * wasteFactor;
    const finalQuantity = Math.ceil(quantityWithWaste);

    return {
        quantityWithoutWaste,
        quantity: finalQuantity,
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
        { description: "Travesaños de 1,22", rate: 1.35, unit: "ml", category: "Estructura" },
        { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
        { description: "Placa Desmontable 60x60", rate: 2.78, unit: "un", category: "Placas" },
        { description: "Alambre", rate: 1, unit: "ml", category: "Fijaciones" },
        { description: "Fijaciones", rate: 2, unit: "un", category: "Fijaciones" },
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
      { description: "Perimetrales", rate: 0.48, unit: "ml", category: "Estructura" },
      { description: "Largueros", rate: 0.84, unit: "ml", category: "Estructura" },
      { description: "Travesaños de 0,61", rate: 1.38, unit: "ml", category: "Estructura" },
      { description: "Angulo de ajuste", rate: 0.48, unit: "ml", category: "Estructura" },
      { description: "Placa 610x1220", rate: 1.4, unit: "un", category: "Placas" },
      { description: "Alambre", rate: 1, unit: "ml", category: "Fijaciones" },
      { description: "Fijaciones", rate: 2, unit: "un", category: "Fijaciones" },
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

    const wasteFactor = 1.05;
    const materialsData = [
        { description: "Solera de 35 mm", rate: 0.8, unit: "ml", category: "Estructura" },
        { description: "Montante de 35 mm", rate: 2.08, unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5", rate: 0.35, unit: "un", category: "Emplacado" },
        { description: "Cinta de papel", rate: 1.7, unit: "ml", category: "Masillado" },
        { description: "Masilla", rate: 0.9, unit: "kg", category: "Masillado" },
        { description: "Fijaciones", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T1", rate: 3, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2", rate: 16, unit: "un", category: "Tornillería" },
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
        { description: "Perfil Omega", rate: 2.5, unit: "ml", category: "Estructura" },
        { description: "Placa de 12,5", rate: 0.35, unit: "un", category: "Emplacado" },
        { description: "Cinta de papel", rate: 1.7, unit: "ml", category: "Masillado" },
        { description: "Masilla", rate: 0.9, unit: "kg", category: "Masillado" },
        { description: "Fijaciones", rate: 5, unit: "un", category: "Tornillería" },
        { description: "Tornillos T2", rate: 16, unit: "un", category: "Tornillería" },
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
    
    const wasteFactor = 1.08;
    const materialsData = [
        { description: 'Solera 35 mm', rate: 0.7, unit: 'ml', category: 'Estructura' },
        { description: 'Montante 34 mm', rate: 0.89, unit: 'ml', category: 'Estructura' },
        { description: 'Machimbre de PVC 200x10 mm', rate: 1, unit: 'm²', category: 'Emplacado' },
        { description: 'Borde "J"', rate: 0.22, unit: 'ml', category: 'Estructura' },
        { description: 'Tornillo T1 punta aguja', rate: 18, unit: 'un', category: 'Tornillería' },
        { description: 'Fijaciones', rate: 3, unit: 'un', category: 'Tornillería' },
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
