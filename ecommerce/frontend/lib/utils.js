export const discountPercent = (p) => p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

