export const discountPercent = (p) => p.price > p.discountPrice ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0;

