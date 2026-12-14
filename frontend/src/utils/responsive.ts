import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  isCompact: boolean;
  isLandscape: boolean;
  isTablet: boolean;
  gridColumns: number;
  horizontalPadding: number;
  contentMaxWidth: number | undefined;
  formMaxWidth: number | undefined;
  getGridItemWidth: (horizontalPadding?: number, gap?: number, columns?: number) => number;
  getHeroHeight: (baseHeight: number, maxHeightRatio?: number) => number;
  getScaledHeight: (baseHeight: number, maxHeightRatio?: number) => number;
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
    const horizontalPadding = isTablet ? 24 : isCompact ? 12 : 16;
    const contentMaxWidth = isTablet ? 820 : undefined;
    const formMaxWidth = isTablet ? 540 : undefined;

    const getGridItemWidth = (
      pad = 32,
      gap = 12,
      columns = gridColumns,
    ): number => {
      const effectiveWidth = contentMaxWidth ? Math.min(width, contentMaxWidth) : width;
      const available = Math.max(240, effectiveWidth - pad);
      return Math.floor((available - gap * (columns - 1)) / columns);
    };

    const getHeroHeight = (baseHeight: number, maxHeightRatio = 0.56): number => {
      if (isLandscape) {
        return Math.min(baseHeight, Math.max(200, Math.round(height * 0.65)));
      }
      if (isCompact) {
        return Math.min(baseHeight, Math.max(200, Math.round(height * (maxHeightRatio * 0.92))));
      }
      const cap = Math.round(height * maxHeightRatio);
      return Math.min(baseHeight, Math.max(220, cap));
    };

    const getScaledHeight = (baseHeight: number, maxHeightRatio = 0.45): number => {
      if (isLandscape) {
        return Math.min(baseHeight, Math.max(120, Math.round(height * maxHeightRatio)));
      }
      if (isCompact) {
        return Math.round(baseHeight * 0.88);
      }
      if (isTablet) {
        return Math.round(baseHeight * 1.15);
      }
      return baseHeight;
    };

    const getSliderCardWidth = (baseWidth: number): number => {
      if (isCompact) {
        return Math.min(baseWidth, Math.round(width * 0.44));
      }
      if (isTablet) {
        return Math.round(baseWidth * 1.12);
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
      horizontalPadding,
      contentMaxWidth,
      formMaxWidth,
      getGridItemWidth,
      getHeroHeight,
      getScaledHeight,
      getSliderCardWidth,
    };
  }, [width, height]);
}
