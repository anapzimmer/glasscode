//src/hooks/useGlassCalculator.ts
import { useMemo } from 'react';
import { 
  calculateGlassPiece, 
  GlassPieceInput, 
  GlassPieceResult 
} from '@/lib/glass-calculator'

export const useGlassCalculator = ({
  widthMm,
  heightMm,
  thicknessMm,
  pricePerM2,
}: GlassPieceInput): GlassPieceResult => {
  
  const results = useMemo(() => {
      if (!widthMm || !heightMm || !thicknessMm) {
      return {
        roundedWidth: 0,
        roundedHeight: 0,
        areaM2: 0,
        weightKg: 0,
        totalPrice: 0,
      };
    }

    return calculateGlassPiece({
      widthMm,
      heightMm,
      thicknessMm,
      pricePerM2,
    });
  }, [widthMm, heightMm, thicknessMm, pricePerM2]);

  return results;
};