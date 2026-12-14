import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, CheckCircle2 } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { BustMeasureDiagram } from '../../components/SvgDiagrams';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'FittingGuide'>;

const BAND_MATRIX = [
  { band: '28', inches: '23" - 25"', cm: '58 - 63 cm' },
  { band: '30', inches: '25.5" - 27.5"', cm: '64 - 69 cm' },
  { band: '32', inches: '28" - 29.5"', cm: '70 - 74 cm' },
  { band: '34', inches: '30" - 32"', cm: '75 - 81 cm' },
  { band: '36', inches: '32.5" - 34"', cm: '82 - 86 cm' },
  { band: '38', inches: '34.5" - 36.5"', cm: '87 - 92 cm' },
  { band: '40', inches: '37" - 39"', cm: '93 - 99 cm' },
  { band: '42', inches: '39.5" - 41.5"', cm: '100 - 105 cm' },
  { band: '44', inches: '42" - 44"', cm: '106 - 112 cm' },
];

const CUPS = [
  { diff: '1 INCH DIFFERENCE', cup: 'A Cup', badge: '+1"' },
  { diff: '2 INCH DIFFERENCE', cup: 'B Cup', badge: '+2"' },
  { diff: '3 INCH DIFFERENCE', cup: 'C Cup', badge: '+3"' },
  { diff: '4 INCH DIFFERENCE', cup: 'D Cup', badge: '+4"' },
  { diff: '5 INCH DIFFERENCE', cup: 'DD Cup', badge: '+5"' },
  { diff: '6 INCH DIFFERENCE', cup: 'E Cup', badge: '+6"' },
];

const DIAGNOSES = [
  {
    title: 'Perfect Harmony',
    tag: 'IDEAL FIT',
    desc: 'Cups contour smoothly without fabric puckering. The center gore anchors perfectly flat against the sternum, and the band rests firm and completely level along the back.',
    action: '✓ Atelier Standard Achieved',
    ideal: true,
  },
  {
    title: 'Band Too Tight',
    tag: 'DIAGNOSIS',
    desc: 'Band bites noticeably into the ribcage, leaving red impressions or restricting deep inhalations. Shoulder straps carry excessive weight tension.',
    action: 'STEP UP 1 BAND SIZE',
  },
  {
    title: 'Band Riding Up',
    tag: 'DIAGNOSIS',
    desc: 'Back clasp slides upward between the shoulder blades toward the nape of the neck. The front dips forward under bust gravity without sufficient baseline grip.',
    action: 'STEP DOWN 1 BAND SIZE',
  },
  {
    title: 'Cup Spillage',
    tag: 'DIAGNOSIS',
    desc: 'Noticeable spillage across cup-necklines or lateral edges. Underwires sit directly atop sensitive breast tissue rather than encapsulating the pectoral root.',
    action: 'STEP UP 1 CUP SIZE',
  },
  {
    title: 'Cup Gaping',
    tag: 'DIAGNOSIS',
    desc: 'Hollow voids, wrinkled lace, or curling cup borders under sheer garments. Movement causes breast tissue to shift away from inner lining.',
    action: 'STEP DOWN 1 CUP SIZE',
  },
];

export const FittingGuideScreen: React.FC<Props> = ({ navigation }) => {
  const { getGridItemWidth, contentMaxWidth, isCompact } = useResponsive();
  const cupCardWidth = getGridItemWidth(64, 10);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" subtitle="SAINT ROMAN" showSearch={false} showBell={false} showBag={false} showConcierge />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Bra Size Guide</Text>
        <Text style={styles.pageSub}>
          Understand your perfect fit. A master guide to anatomical sizing, precise measurements,
          and effortless comfort.
        </Text>

        {/* Size Architecture */}
        <View style={styles.card}>
          <Text style={styles.eyebrow}>STRUCTURAL PRINCIPLES</Text>
          <Text style={styles.cardHeading}>Size Architecture</Text>

          <View style={styles.specimenBox}>
            <Text style={styles.specimenEyebrow}>SPECIMEN RATIO</Text>
            <Text style={styles.specimenBig}>
              34<Text style={{ color: Colors.gold, fontStyle: 'italic' }}>B</Text>
            </Text>
            <View style={styles.specimenLine}>
              <View style={styles.numDark}>
                <Text style={styles.numDarkText}>34</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.specTitle}>Band Size (Underbust Frame)</Text>
                <Text style={styles.specSub}>Provides 80% of structural breast lift & posture anchor</Text>
              </View>
            </View>
            <View style={styles.specimenLine}>
              <View style={styles.numSand}>
                <Text style={styles.numSandText}>B</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.specTitle}>Cup Volume (Bust Differential)</Text>
                <Text style={styles.specSub}>Calculated from 2-inch variance between frame and apex</Text>
              </View>
            </View>
          </View>

          <View style={[styles.twoCol, isCompact && styles.twoColWrap]}>
            <View style={styles.miniCol}>
              <Text style={styles.eyebrow}>BASE ANCHOR</Text>
              <Text style={styles.miniHeading}>Band</Text>
              <Text style={styles.miniDesc}>
                Even numbers 28 through 44 calibrated to torso circumference.
              </Text>
              <View style={styles.bandDarkPill}>
                <Text style={styles.bandDarkText} numberOfLines={1} adjustsFontSizeToFit>
                  28 • 30 • 32 • 34...
                </Text>
              </View>
            </View>
            <View style={styles.miniCol}>
              <Text style={styles.eyebrow}>VOLUMETRIC</Text>
              <Text style={styles.miniHeading}>Cup</Text>
              <Text style={styles.miniDesc}>
                Cup letter represents contour depth relative to band frame.
              </Text>
              <View style={styles.cupSandPill}>
                <Text style={styles.cupSandText} numberOfLines={1} adjustsFontSizeToFit>
                  A • B • C • D • DD • E
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* How to Measure */}
        <Text style={styles.eyebrow}>CORSETIÈRE PROTOCOL</Text>
        <Text style={styles.secHeading}>How to Measure</Text>

        {[
          {
            num: '01',
            title: 'Underbust (Band Level)',
            tag: 'RIBCAGE BASE',
            mode: 'underbust' as const,
            points: [
              'Position measuring tape snug directly underneath bust tissue firmly against the ribcage.',
              'Ensure tape remains level and parallel to the floor horizontally across back clasp line.',
              'Exhale naturally to capture your relaxed, resting ribcage circumference in inches.',
            ],
          },
          {
            num: '02',
            title: 'Full Bust (Cup Level)',
            tag: 'APEX PROJECTION',
            mode: 'fullbust' as const,
            points: [
              'Wrap tape gently around the fullest apex line without indenting or compressing delicate tissue.',
              'Wear an unpadded, non-push-up bra or soft contour style to honor your natural bust silhouette.',
              'Keep arms relaxed comfortably at your sides while ensuring the tape rests straight across shoulder blades.',
            ],
          },
        ].map(step => (
          <View key={step.num} style={styles.card}>
            <View style={styles.rowBetweenWrap}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                <View style={styles.numDark}>
                  <Text style={styles.numDarkText}>{step.num}</Text>
                </View>
                <Text style={[styles.measureTitle, { flex: 1 }]}>{step.title}</Text>
              </View>
              <View style={styles.tagPill}>
                <Text style={styles.tagPillText}>{step.tag}</Text>
              </View>
            </View>
            <View style={{ marginVertical: 14 }}>
              <BustMeasureDiagram mode={step.mode} />
            </View>
            {step.points.map(pt => (
              <View key={pt} style={styles.pointRow}>
                <CheckCircle2 size={14} color={Colors.gold} />
                <Text style={styles.pointText}>{pt}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* Band Calibration Matrix */}
        <Text style={styles.eyebrow}>REFERENCE MATRIX</Text>
        <Text style={styles.secHeading}>Size Specifications</Text>
        <View style={styles.card}>
          <View style={[styles.rowBetween, { marginBottom: 10 }]}>
            <Text style={styles.matrixTitle}>BAND CALIBRATION</Text>
            <Text style={styles.matrixSub}>Inches & Centimeters</Text>
          </View>
          <View style={styles.tableHead}>
            <Text style={[styles.th, { width: 52 }]}>BAND</Text>
            <Text style={[styles.th, { flex: 1 }]}>UNDERBUST (IN)</Text>
            <Text style={[styles.th, { flex: 1, textAlign: 'right' }]}>UNDERBUST (CM)</Text>
          </View>
          {BAND_MATRIX.map(r => (
            <View key={r.band} style={styles.tableRow}>
              <Text style={[styles.tdBold, { width: 52 }]}>{r.band}</Text>
              <Text style={[styles.td, { flex: 1 }]}>{r.inches}</Text>
              <Text style={[styles.td, { flex: 1, textAlign: 'right' }]}>{r.cm}</Text>
            </View>
          ))}
        </View>

        {/* Cup Projection Legend */}
        <View style={styles.card}>
          <Text style={styles.eyebrow}>APEX DIFFERENTIAL METRIC</Text>
          <Text style={styles.cardHeading}>Cup Projection Legend</Text>
          <Text style={styles.miniDesc}>
            Subtract underbust from full bust measurement to identify your cup code.
          </Text>
          <View style={styles.cupGrid}>
            {CUPS.map(c => (
              <View key={c.cup} style={[styles.cupCard, { width: cupCardWidth }]}>
                <View style={{ flex: 1, paddingRight: 6 }}>
                  <Text style={styles.cupDiff} numberOfLines={1} adjustsFontSizeToFit>{c.diff}</Text>
                  <Text style={styles.cupName}>{c.cup}</Text>
                </View>
                <View style={styles.cupBadge}>
                  <Text style={styles.cupBadgeText}>{c.badge}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Evaluating Your Silhouette */}
        <Text style={styles.eyebrow}>FIT DIAGNOSIS</Text>
        <Text style={styles.secHeading}>Evaluating Your Silhouette</Text>
        {DIAGNOSES.map(d => (
          <View key={d.title} style={styles.card}>
            <View style={styles.rowBetweenWrap}>
              <Text style={[styles.diagTitle, { flexShrink: 1 }]}>{d.title}</Text>
              <View style={[styles.tagPill, d.ideal && { backgroundColor: Colors.surfaceSand }]}>
                <Text style={[styles.tagPillText, d.ideal && { color: Colors.gold }]}>{d.tag}</Text>
              </View>
            </View>
            <Text style={styles.diagDesc}>{d.desc}</Text>
            <View style={styles.diagActionBar}>
              <Text style={[styles.diagActionLabel, { flexShrink: 1 }]}>
                {d.ideal ? d.action : 'Recommended Adjustment'}
              </Text>
              {!d.ideal ? <Text style={styles.diagActionVal}>{d.action}</Text> : null}
            </View>
          </View>
        ))}

        {/* Virtual Atelier Consultation */}
        <View style={styles.consultCard}>
          <Text style={[styles.eyebrow, { color: Colors.goldBright }]}>HAUTE SERVICE</Text>
          <Text style={styles.consultTitle}>Virtual Atelier Consultation</Text>
          <Text style={styles.consultDesc}>
            Unsure of your measurements? Book a complimentary 1-on-1 virtual fit session with our
            Paris atelier corsetière for bespoke fitting advice.
          </Text>
          <TouchableOpacity
            style={styles.consultBtn}
            onPress={() => navigation.navigate('HelpSupport')}>
            <Text style={styles.consultBtnText}>BOOK VIRTUAL FITTING</Text>
            <Calendar size={15} color={Colors.obsidian} />
          </TouchableOpacity>
        </View>
        <AtelierFooter marginHorizontal={0} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 36 },
  pageTitle: { fontFamily: Fonts.serif, fontSize: 30, color: Colors.textPrimary, textAlign: 'center', marginTop: 6 },
  pageSub: { fontFamily: Fonts.sans, fontSize: 13, color: Colors.textSecondary, textAlign: 'center', lineHeight: 19, marginTop: 6, marginBottom: 20, paddingHorizontal: 10 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.2, fontWeight: '700', color: Colors.gold, marginBottom: 4 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary, marginBottom: 12 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  cardHeading: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, marginBottom: 12 },
  specimenBox: { backgroundColor: Colors.bg, borderRadius: Radii.lg, padding: 16, marginBottom: 14 },
  specimenEyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.2, color: Colors.textMuted, textAlign: 'center' },
  specimenBig: { fontFamily: Fonts.serif, fontSize: 40, color: Colors.textPrimary, textAlign: 'center', marginVertical: 6 },
  specimenLine: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.white, borderRadius: Radii.md, padding: 10, marginTop: 8 },
  numDark: { width: 26, height: 26, borderRadius: 13, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  numDarkText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.white },
  numSand: { width: 26, height: 26, borderRadius: 13, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  numSandText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.gold },
  specTitle: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary },
  specSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  twoCol: { flexDirection: 'row', gap: 10 },
  twoColWrap: { flexWrap: 'wrap' },
  miniCol: { flex: 1, minWidth: 130, backgroundColor: Colors.bg, borderRadius: Radii.lg, padding: 12 },
  miniHeading: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, marginBottom: 4 },
  miniDesc: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 17, marginBottom: 10 },
  bandDarkPill: { backgroundColor: Colors.obsidian, padding: 8, borderRadius: Radii.sm },
  bandDarkText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.white },
  cupSandPill: { backgroundColor: Colors.surfaceSand, padding: 8, borderRadius: Radii.sm },
  cupSandText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  measureTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  tagPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  tagPillText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.textSecondary },
  pointRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', marginBottom: 8 },
  pointText: { flex: 1, fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
  matrixTitle: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  matrixSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  tableHead: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  th: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textMuted },
  tableRow: { flexDirection: 'row', paddingVertical: 9, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border },
  tdBold: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary },
  td: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  cupGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  cupCard: {
    width: '48%',
    backgroundColor: Colors.bg,
    borderRadius: Radii.md,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cupDiff: { fontFamily: Fonts.sans, fontSize: 8.5, color: Colors.textMuted, marginBottom: 2 },
  cupName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary },
  cupBadge: { backgroundColor: Colors.obsidian, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  cupBadgeText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white },
  diagTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary },
  diagDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginVertical: 10 },
  diagActionBar: {
    backgroundColor: Colors.bg,
    borderRadius: Radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  diagActionLabel: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  diagActionVal: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  consultCard: { backgroundColor: Colors.obsidian, borderRadius: Radii.xl, padding: 20 },
  consultTitle: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.white, marginBottom: 8 },
  consultDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: '#CFC8BC', lineHeight: 18, marginBottom: 16 },
  consultBtn: {
    backgroundColor: Colors.white,
    height: 48,
    borderRadius: Radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  consultBtnText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.obsidian },
});
