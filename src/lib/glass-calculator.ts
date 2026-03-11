//src/lib/glass-calculator.ts
const GLASS_DENSITY_FACTOR = 2.5;

export interface GlassPieceInput {
  widthMm: number;
  heightMm: number;
  thicknessMm: number;
  pricePerM2: number;
}

export interface GlassPieceResult {
  roundedWidth: number;
  roundedHeight: number;
  areaM2: number;
  weightKg: number;
  totalPrice: number;
}

export const roundToIndustrialStandard = (measureInMm: number): number => {
  const step = 50;
  return Math.ceil(measureInMm / step) * step;
};

export const calculateGlassPiece = ({
  widthMm,
  heightMm,
  thicknessMm,
  pricePerM2,
}: GlassPieceInput): GlassPieceResult => {
  const roundedW = roundToIndustrialStandard(widthMm);
  const roundedH = roundToIndustrialStandard(heightMm);

  const areaM2 = (roundedW * roundedH) / 1_000_000;
  const weightKg = areaM2 * thicknessMm * GLASS_DENSITY_FACTOR;
  const totalPrice = areaM2 * pricePerM2;

  return {
    roundedWidth: roundedW,
    roundedHeight: roundedH,
    areaM2: Number(areaM2.toFixed(4)),
    weightKg: Number(weightKg.toFixed(2)),
    totalPrice: Number(totalPrice.toFixed(2)),
  };
};