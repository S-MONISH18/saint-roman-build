import React, { useEffect, useRef, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Ruler } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { TailoringSilhouetteDiagram } from '../../components/SvgDiagrams';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { FitProfile, RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'FitProfile'>;

const LENGTH_KEYS: (keyof FitProfile)[] = [
  'height',
  'chest',
  'underBust',
  'shoulder',
  'sleeve',
  'neck',
  'acrossBack',
  'waist',
  'hips',
  'inseam',
  'thigh',
  'outseam',
];

function convertMeasurement(val: string, toUnit: 'CM' | 'IN'): string {
  const num = parseFloat(val);
  if (Number.isNaN(num)) return val;
  if (toUnit === 'IN') {
    return (num / 2.54).toFixed(1);
  }
  return Math.round(num * 2.54).toString();
}

export const FitProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { fitProfile, updateFitProfile, resetFitProfile, user } = useApp();
  const { getGridItemWidth, gridColumns, contentMaxWidth, horizontalPadding } = useResponsive();
  const [saved, setSaved] = useState(false);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    };
  }, []);

  const metricBoxWidth = getGridItemWidth(horizontalPadding * 2, 10, gridColumns);
  const unit = fitProfile.unit;
  const isWomen = fitProfile.gender === 'WOMEN';

  const handleGenderChange = (g: 'WOMEN' | 'MEN') => {
    if (fitProfile.gender === g) return;
    updateFitProfile({ gender: g });
  };

  const handleUnitChange = (u: 'CM' | 'IN') => {
    if (fitProfile.unit === u) return;
    const converted: Partial<FitProfile> = { unit: u };
    LENGTH_KEYS.forEach(k => {
      converted[k] = convertMeasurement(String(fitProfile[k]), u) as any;
    });
    updateFitProfile(converted);
  };

  const renderField = (label: string, key: keyof FitProfile, unitLabel: string) => (
    <View style={[styles.metricBox, { width: metricBoxWidth }]} key={key}>
      <Text style={styles.metricLabel}>{label}</Text>
      <View style={styles.metricInputRow}>
        <TextInput
          value={String(fitProfile[key])}
          onChangeText={v => updateFitProfile({ [key]: v })}
          keyboardType="decimal-pad"
          returnKeyType="done"
          style={styles.metricValInput}
        />
        <Text style={styles.unitTag}>{unitLabel}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="My Measurements / Fit Profile" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.rowBetween}>
          <Text style={styles.eyebrow}>MAISON SAINT ROMAN</Text>
          <TouchableOpacity
            style={styles.guidePill}
            onPress={() => navigation.navigate('FittingGuide')}>
            <Ruler size={12} color={Colors.gold} />
            <Text style={styles.guideText}>HOW TO MEASURE</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.heading}>Fit Dossier</Text>
        <Text style={styles.sub}>
          Your bespoke silhouette parameters. Calibrated for seamless atelier tailoring and
          ready-to-wear perfection.
        </Text>

        {/* Client Card */}
        <View style={styles.clientCard}>
          <Image source={Images.avatarAadhavanBw} style={styles.avatar} resizeMode="cover" fadeDuration={0} />
          <View style={styles.flexOne}>
            <Text style={styles.clientName}>{user.name}</Text>
            <Text style={styles.clientMeta}>HAUTE TIER MEMBER • BESPOKE #8492</Text>
          </View>
        </View>

        {/* Gender & Unit Toggles */}
        <View style={styles.togglesRow}>
          <View style={styles.toggleGroup}>
            {(['WOMEN', 'MEN'] as const).map(g => {
              const active = fitProfile.gender === g;
              return (
                <TouchableOpacity
                  key={g}
                  style={[styles.toggleBtn, active && styles.toggleBtnActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => handleGenderChange(g)}>
                  <Text style={[styles.toggleText, active && styles.activeWhiteText]}>
                    {active ? `✓ ${g}` : g}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.toggleGroup}>
            {(['CM', 'IN'] as const).map(u => {
              const active = fitProfile.unit === u;
              return (
                <TouchableOpacity
                  key={u}
                  style={[styles.toggleBtn, active && styles.toggleBtnActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => handleUnitChange(u)}>
                  <Text style={[styles.toggleText, active && styles.activeWhiteText]}>
                    {u}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <SmoothTransitionView transitionKey={`${fitProfile.gender}-${fitProfile.unit}`}>
          <View style={styles.twoCol}>
            {renderField('STATURE (HEIGHT)', 'height', unit)}
            {renderField('MASS (WEIGHT)', 'weight', 'KG')}
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.secHeading}>• Upper Anatomy</Text>
            <Text style={styles.calCount}>{isWomen ? '6 CALIBRATIONS' : '5 CALIBRATIONS'}</Text>
          </View>
          <View style={styles.twoCol}>
            {renderField(isWomen ? 'CHEST / BUST' : 'CHEST', 'chest', unit)}
            {isWomen ? renderField('UNDER BUST', 'underBust', unit) : null}
            {renderField('SHOULDER SPAN', 'shoulder', unit)}
            {renderField('SLEEVE / ARM', 'sleeve', unit)}
            {renderField('NECK COLLAR', 'neck', unit)}
            {renderField('ACROSS BACK', 'acrossBack', unit)}
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.secHeading}>• Lower Anatomy</Text>
            <Text style={styles.calCount}>5 CALIBRATIONS</Text>
          </View>
          <View style={styles.twoCol}>
            {renderField('NATURAL WAIST', 'waist', unit)}
            {renderField('FULL HIPS', 'hips', unit)}
            {renderField('INSIDE INSEAM', 'inseam', unit)}
            {renderField('UPPER THIGH', 'thigh', unit)}
          </View>
          <View style={styles.outseamWrap}>
            {renderField('FULL OUTSEAM (WAIST TO FLOOR)', 'outseam', unit)}
          </View>
        </SmoothTransitionView>

        {/* Sizing Concierge */}
        <View style={styles.conciergeCard}>
          <Text style={styles.conciergeTitle}>⚒ Atelier Sizing Concierge</Text>
          <Text style={styles.conciergeCopy}>
            Unsure about your exact fit? View our illustrated body measurement guide or request
            complimentary concierge sizing assistance.
          </Text>
          <View style={styles.conciergeLinksRow}>
            <TouchableOpacity onPress={() => navigation.navigate('FittingGuide')}>
              <Text style={styles.conciergeLink}>OPEN MEASUREMENT GUIDE ↗</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('HelpSupport')}>
              <Text style={styles.conciergeLink}>BOOK STYLIST</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Fit Tendencies */}
        <Text style={styles.secHeading}>• Fit Tendencies & Proportions</Text>
        <Text style={styles.subLabel}>PREFERRED SILHOUETTE</Text>
        <View style={styles.chipRow}>
          {(['Slim', 'Regular', 'Relaxed'] as const).map(s => {
            const active = fitProfile.preferredSilhouette === s;
            return (
              <TouchableOpacity
                key={s}
                style={[styles.chipBtn, active && styles.chipBtnActive]}
                onPress={() => updateFitProfile({ preferredSilhouette: s })}>
                <Text style={[styles.chipText, active && styles.activeWhiteText]}>
                  {s}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.subLabel}>OFF-THE-RACK REFERENCE</Text>
        <View style={styles.chipRow}>
          {(['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const).map(sz => {
            const active = fitProfile.offTheRackSize === sz;
            return (
              <TouchableOpacity
                key={sz}
                style={[styles.sizePill, active && styles.chipBtnActive]}
                onPress={() => updateFitProfile({ offTheRackSize: sz })}>
                <Text style={[styles.chipText, active && styles.activeWhiteText]}>
                  {sz}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.subLabel}>DRAPE & TENSION FEEL</Text>
        <View style={styles.chipRow}>
          {(['Tailored Snug', 'Comfort Drape', 'Flowing Free'] as const).map(d => {
            const active = fitProfile.drapeFeel === d;
            return (
              <TouchableOpacity
                key={d}
                style={[styles.chipBtn, active && styles.chipBtnActive]}
                onPress={() => updateFitProfile({ drapeFeel: d })}>
                <Text style={[styles.chipText, active && styles.activeWhiteText]}>
                  {d}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Pattern Reference */}
        <SmoothTransitionView transitionKey={`${fitProfile.gender}-${fitProfile.unit}-pattern`}>
          <View style={styles.patternCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.calCount}>ATELIER PATTERN REFERENCE</Text>
              <Text style={styles.modelRef}>
                {isWomen ? 'Model Ref: Female No. 4' : 'Model Ref: Male No. 4'}
              </Text>
            </View>
            <View style={styles.patternBody}>
              <TailoringSilhouetteDiagram />
              <View style={styles.patternStatsCol}>
                <Text style={styles.patternStat}>Neck: {fitProfile.neck} {unit.toLowerCase()}</Text>
                <Text style={styles.patternStat}>
                  {isWomen ? 'Bust' : 'Chest'}: {fitProfile.chest} {unit.toLowerCase()}
                </Text>
                {isWomen ? (
                  <Text style={styles.patternStat}>
                    Under Bust: {fitProfile.underBust} {unit.toLowerCase()}
                  </Text>
                ) : null}
                <Text style={styles.patternStat}>Waist: {fitProfile.waist} {unit.toLowerCase()}</Text>
                <Text style={styles.patternStat}>Hips: {fitProfile.hips} {unit.toLowerCase()}</Text>
                <Text style={styles.patternStat}>Sleeve: {fitProfile.sleeve} {unit.toLowerCase()}</Text>
                <View style={styles.syncedPill}>
                  <Text style={styles.syncedText}>• AUTO-SYNCHED</Text>
                </View>
              </View>
            </View>
          </View>
        </SmoothTransitionView>

        <SmoothTransitionView transitionKey={saved ? 'saved' : 'idle'}>
          {saved ? (
            <View style={styles.savedRow}>
              <Check size={14} color={Colors.success} />
              <Text style={styles.savedText}>Measurements synchronized to Atelier Dossier</Text>
            </View>
          ) : null}
        </SmoothTransitionView>

        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => {
            setSaved(true);
            if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
            savedTimerRef.current = setTimeout(() => setSaved(false), 1800);
          }}>
          <Text style={styles.saveBtnText}>⚙ SAVE MEASUREMENTS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetLink}
          onPress={resetFitProfile}>
          <Text style={styles.resetText}>RESET TO ATELIER DEFAULT</Text>
        </TouchableOpacity>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  flexOne: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 34 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  guidePill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill },
  guideText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 27, color: Colors.textPrimary },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 4, marginBottom: 16 },
  clientCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  avatar: { width: 46, height: 46, borderRadius: 23 },
  clientName: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  clientMeta: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold, marginTop: 2 },
  togglesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
  toggleGroup: { flex: 1, minWidth: 130, flexDirection: 'row', backgroundColor: Colors.white, borderRadius: Radii.pill, padding: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: Radii.pill, alignItems: 'center' },
  toggleBtnActive: { backgroundColor: Colors.obsidian },
  toggleText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  activeWhiteText: { color: Colors.white },
  twoCol: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  metricBox: { backgroundColor: Colors.white, borderRadius: Radii.lg, padding: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  metricLabel: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.7, color: Colors.textMuted, marginBottom: 6 },
  metricInputRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  metricValInput: { fontFamily: Fonts.serif, fontSize: 21, color: Colors.textPrimary, padding: 0, paddingVertical: 0, minWidth: 50 },
  unitTag: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  outseamWrap: { marginBottom: 14 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  calCount: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted, fontWeight: '600' },
  conciergeCard: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.xl, padding: 16, marginBottom: 20 },
  conciergeTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginBottom: 6 },
  conciergeCopy: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginBottom: 12 },
  conciergeLinksRow: { flexDirection: 'row', gap: 16, flexWrap: 'wrap' },
  conciergeLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  subLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.9, fontWeight: '700', color: Colors.textSecondary, marginTop: 12, marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chipBtn: { backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 10, borderRadius: Radii.pill, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  sizePill: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  chipBtnActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  chipText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  patternCard: { marginTop: 20, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  modelRef: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textPrimary, fontWeight: '600' },
  patternBody: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginTop: 12 },
  patternStatsCol: { flex: 1, minWidth: 140, gap: 4 },
  patternStat: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  syncedPill: { alignSelf: 'flex-start', backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill, marginTop: 8 },
  syncedText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  savedRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14 },
  savedText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.success },
  saveBtn: { marginTop: 16, backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  saveBtnText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  resetLink: { alignItems: 'center', paddingVertical: 14 },
  resetText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textSecondary },
});
