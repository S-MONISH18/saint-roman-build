import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  isCompact: boolean;
  isLandscape: boolean;
  isTablet: boolean;
  gridColumns: number;
  getGridItemWidth: (horizontalPadding?: number, gap?: number, columns?: number) => number;
  getHeroHeight: (baseHeight: number, maxHeightRatio?: number) => number;
  getSliderCardWidth: (baseWidth: number) => number;
}

/**
 * Provides reactive viewport metrics via useWindowDimensions so layouts
 * adapt cleanly across small phones, standard devices, landscape, and tablets.
 */
export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const isCompact = width < 360;
    const isLandscape = width > height;
    const isTablet = width >= 720;
    const gridColumns = isTablet ? 3 : 2;

    const getGridItemWidth = (
      horizontalPadding = 32,
      gap = 12,
      columns = gridColumns,
    ): number => {
      const available = Math.max(240, width - horizontalPadding);
      return Math.floor((available - gap * (columns - 1)) / columns);
    };

    const getHeroHeight = (baseHeight: number, maxHeightRatio = 0.56): number => {
      if (isLandscape) {
        return Math.min(baseHeight, Math.max(220, Math.round(height * 0.65)));
      }
      const cap = Math.round(height * maxHeightRatio);
      return Math.min(baseHeight, Math.max(240, cap));
    };

    const getSliderCardWidth = (baseWidth: number): number => {
      if (isCompact) {
        return Math.min(baseWidth, Math.round(width * 0.44));
      }
      return baseWidth;
    };

    return {
      width,
      height,
      isCompact,
      isLandscape,
      isTablet,
      gridColumns,
      getGridItemWidth,
      getHeroHeight,
      getSliderCardWidth,
    };
  }, [width, height]);
}
