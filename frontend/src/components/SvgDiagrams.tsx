import React from 'react';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { Colors } from '../theme/tokens';
import { useResponsive } from '../utils/responsive';

export const AtelierWaveSeal: React.FC<{ size?: number }> = ({ size = 60 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64">
    <Circle cx={32} cy={32} r={30} fill="#F5F2EB" />
    <Circle
      cx={32}
      cy={32}
      r={22}
      stroke={Colors.goldBright}
      strokeWidth={1}
      strokeDasharray="3 3"
      fill="none"
    />
    <Path
      d="M19 34 C23 26, 29 26, 33 33 C37 40, 43 38, 46 31"
      stroke={Colors.gold}
      strokeWidth={2.5}
      strokeLinecap="round"
      fill="none"
    />
    <Path
      d="M20 38 C25 30, 30 30, 34 36 C38 41, 44 39, 47 33"
      stroke={Colors.obsidian}
      strokeWidth={1.8}
      strokeLinecap="round"
      fill="none"
    />
  </Svg>
);

export const BustMeasureDiagram: React.FC<{ mode: 'underbust' | 'fullbust' }> = ({ mode }) => {
  const { width, contentMaxWidth } = useResponsive();
  const effectiveW = Math.max(240, (contentMaxWidth ? Math.min(width, contentMaxWidth) : width) - 64);
  const diagramHeight = Math.round(Math.max(100, Math.min(165, effectiveW * (116 / 280))));
  return (
    <Svg width="100%" height={diagramHeight} viewBox="0 0 280 116">
    <Rect x={0} y={0} width={280} height={116} rx={12} fill="#EFECE5" />
    {/* Torso outline */}
    <Path
      d="M104 16 C108 34, 110 52, 106 72 C102 88, 96 100, 94 112"
      stroke="#5A5349"
      strokeWidth={1.4}
      fill="none"
    />
    <Path
      d="M176 16 C172 34, 170 52, 174 72 C178 88, 184 100, 186 112"
      stroke="#5A5349"
      strokeWidth={1.4}
      fill="none"
    />
    {/* Bust contour */}
    <Path
      d="M114 54 C118 70, 134 72, 140 58 C146 72, 162 70, 166 54"
      stroke="#787064"
      strokeWidth={1.2}
      fill="none"
    />
    {/* Measuring tape */}
    {mode === 'underbust' ? (
      <>
        <Path
          d="M96 72 Q140 80 184 72"
          stroke={Colors.gold}
          strokeWidth={3.5}
          strokeDasharray="4 2"
          fill="none"
        />
        <Line x1={184} y1={72} x2={212} y2={72} stroke={Colors.textMuted} strokeDasharray="2 2" />
        <SvgText x={216} y={70} fontSize={8.5} fill={Colors.textSecondary} fontWeight="600">
          PARALLEL
        </SvgText>
      </>
    ) : (
      <>
        <Path
          d="M98 54 Q140 62 182 54"
          stroke={Colors.gold}
          strokeWidth={3.5}
          strokeDasharray="4 2"
          fill="none"
        />
        <Line x1={182} y1={54} x2={212} y2={54} stroke={Colors.textMuted} strokeDasharray="2 2" />
        <SvgText x={216} y={52} fontSize={8.5} fill={Colors.textSecondary} fontWeight="600">
          APEX
        </SvgText>
        <SvgText x={216} y={62} fontSize={8.5} fill={Colors.textSecondary} fontWeight="600">
          POINT
        </SvgText>
      </>
    )}
    </Svg>
  );
};

export const TailoringSilhouetteDiagram: React.FC = () => {
  const { isCompact } = useResponsive();
  const w = isCompact ? 114 : 150;
  const h = isCompact ? 106 : 140;
  return (
    <Svg width={w} height={h} viewBox="0 0 150 140">
    {/* Minimalist tailoring mannequin */}
    <Circle cx={75} cy={14} r={7} stroke="#6E665B" strokeWidth={1.2} fill="none" />
    <Path
      d="M52 28 L98 28 L104 62 L92 66 L90 120 L78 120 L75 78 L72 120 L60 120 L58 66 L46 62 Z"
      stroke="#5A5349"
      strokeWidth={1.3}
      fill="#EAE4D9"
    />
    <Line x1={52} y1={42} x2={98} y2={42} stroke={Colors.gold} strokeWidth={1.4} strokeDasharray="3 2" />
    <Line x1={58} y1={62} x2={92} y2={62} stroke={Colors.gold} strokeWidth={1.4} strokeDasharray="3 2" />
    <Line x1={75} y1={120} x2={75} y2={132} stroke="#5A5349" strokeWidth={1.6} />
      <Rect x={58} y={132} width={34} height={4} rx={2} fill="#5A5349" />
    </Svg>
  );
};
