import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, CheckCircle2, ChevronRight, Globe, HardDrive, Languages, Palette, RotateCcw, Smartphone, Sparkles, Volume2 } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'AppSettings'>;

const LANGUAGES = ['English (UK)', 'Français', 'Italiano'];
const REGIONS = ['India (INR ₹)', 'Europe (EUR €)', 'United States (USD $)'];

export const AppSettingsScreen: React.FC<Props> = () => {
  const { settings, updateSettings, resetSettings, clearRecentSearches, setActiveLegalModal } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();
  const [cacheMb, setCacheMb] = useState('42.8 MB stored locally');
  const [statusMsg, setStatusMsg] = useState('');
  const [updateSub, setUpdateSub] = useState('Latest Version 1.0.0 installed');
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const flashStatus = (msg: string) => {
    setStatusMsg(msg);
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => setStatusMsg(''), 2200);
  };

  const cycleLanguage = () => {
    const idx = LANGUAGES.indexOf(settings.language);
    const next = LANGUAGES[(idx + 1) % LANGUAGES.length];
    updateSettings({ language: next });
    flashStatus(`Display language set to ${next}`);
  };

  const cycleRegion = () => {
    const idx = REGIONS.indexOf(settings.region);
    const next = REGIONS[(idx + 1) % REGIONS.length];
    updateSettings({ region: next });
    flashStatus(`Region & currency set to ${next}`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="App Settings" subtitle="SAINT ROMAN" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.versionCard}>
          <View style={styles.phoneIcon}>
            <Smartphone size={18} color={Colors.textPrimary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.appTitle}>Saint Roman Atelier App</Text>
            <Text style={styles.appSub}>VERSION 1.0.0 (BUILD 248) • UP TO DATE</Text>
          </View>
          <View style={styles.readyPill}>
            <Text style={styles.readyText}>SYSTEM READY</Text>
          </View>
        </View>

        <SmoothTransitionView transitionKey={statusMsg || 'idle'}>
          {statusMsg ? (
            <View style={styles.statusToast}>
              <Text style={styles.statusToastText}>{statusMsg}</Text>
            </View>
          ) : null}
        </SmoothTransitionView>

        <Text style={styles.heading}>App Settings</Text>
        <Text style={styles.sub}>
          Configure device preferences, system cache, and application behavior.
        </Text>

        {/* Preferences & Interface */}
        <View style={styles.groupHead}>
          <Text style={styles.groupTitle}>App Preferences & Interface</Text>
          <Text style={styles.groupTag}>INTERFACE & DISPLAY</Text>
        </View>
        <View style={styles.card}>
          <View style={[styles.rowItem, styles.rowWrapItem]}>
            <Palette size={17} color={Colors.textSecondary} />
            <View style={{ flex: 1, minWidth: 140 }}>
              <Text style={styles.rowTitle}>Appearance Theme</Text>
              <Text style={styles.rowSub}>Light, Dark, or System mode</Text>
            </View>
            <View style={styles.themeToggle}>
              {(['LIGHT', 'DARK', 'SYSTEM'] as const).map(t => (
                <TouchableOpacity
                  key={t}
                  style={[styles.themeBtn, settings.theme === t && styles.themeBtnActive]}
                  onPress={() => updateSettings({ theme: t })}>
                  <Text style={[styles.themeBtnText, settings.theme === t && { color: Colors.textPrimary }]}>
                    {t === 'LIGHT' ? '☀ LIGHT' : t === 'DARK' ? '☾' : '⚙'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.rowItem} onPress={cycleLanguage}>
            <Languages size={17} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>App Language</Text>
              <Text style={styles.rowSub}>Display language for atelier catalogs</Text>
            </View>
            <Text style={styles.valText} numberOfLines={1}>{settings.language} {'>'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.rowItem} onPress={cycleRegion}>
            <Globe size={17} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Region & Currency</Text>
              <Text style={styles.rowSub}>Local billing and sizing standard</Text>
            </View>
            <Text style={styles.valText} numberOfLines={1}>{settings.region} {'>'}</Text>
          </TouchableOpacity>

          <View style={styles.rowItem}>
            <Sparkles size={17} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Haptic Feedback</Text>
              <Text style={styles.rowSub}>Tactile responses on scroll and actions</Text>
            </View>
            <Switch
              value={settings.haptics}
              onValueChange={v => updateSettings({ haptics: v })}
              trackColor={{ true: Colors.obsidian, false: Colors.borderStrong }}
              thumbColor={Colors.white}
            />
          </View>

          <View style={[styles.rowItem, { borderBottomWidth: 0 }]}>
            <Volume2 size={17} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Sound Effects</Text>
              <Text style={styles.rowSub}>Subtle audio on checkout and gestures</Text>
            </View>
            <Switch
              value={settings.soundEffects}
              onValueChange={v => updateSettings({ soundEffects: v })}
              trackColor={{ true: Colors.obsidian, false: Colors.borderStrong }}
              thumbColor={Colors.white}
            />
          </View>
        </View>

        {/* Notifications & Alerts */}
        <View style={styles.groupHead}>
          <Text style={styles.groupTitle}>Notifications & Alerts</Text>
          <Text style={styles.groupTag}>PUSH & IN-APP</Text>
        </View>
        <View style={styles.card}>
          {[
            { key: 'pushNotifications' as const, title: 'Push Notifications', sub: 'Master notification delivery switch' },
            { key: 'orderUpdates' as const, title: 'Order & Delivery Updates', sub: 'Real-time tracking notifications' },
            { key: 'newArrivalsAlerts' as const, title: 'New Arrivals & Runway Drops', sub: 'Curated collection and release alerts' },
            { key: 'exclusiveOffers' as const, title: 'Exclusive Atelier Offers', sub: 'Private seasonal sales and salon invites' },
          ].map((row, idx, arr) => (
            <View key={row.key} style={[styles.rowItem, idx === arr.length - 1 && { borderBottomWidth: 0 }]}>
              <Bell size={16} color={Colors.textSecondary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{row.title}</Text>
                <Text style={styles.rowSub}>{row.sub}</Text>
              </View>
              <Switch
                value={settings[row.key]}
                onValueChange={v => updateSettings({ [row.key]: v })}
                trackColor={{ true: Colors.obsidian, false: Colors.borderStrong }}
                thumbColor={Colors.white}
              />
            </View>
          ))}
        </View>

        {/* Data & Storage */}
        <View style={styles.groupHead}>
          <Text style={styles.groupTitle}>Data & Storage Management</Text>
          <Text style={styles.groupTag}>CACHE & ASSETS</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.rowItem}>
            <HardDrive size={16} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Catalog & Lookbook Cache</Text>
              <Text style={styles.rowSub}>{cacheMb}</Text>
            </View>
            <TouchableOpacity
              style={styles.clearPill}
              onPress={() => {
                setCacheMb('0 MB • Cache Cleared');
                flashStatus('Local lookbook & image cache cleared.');
              }}>
              <Text style={styles.clearPillText}>CLEAR CACHE</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[styles.rowItem, { borderBottomWidth: 0 }]}
            onPress={() => {
              clearRecentSearches();
              flashStatus('Recent search history cleared.');
            }}>
            <RotateCcw size={16} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Clear Search History</Text>
              <Text style={styles.rowSub}>Reset recent queries and collection tags</Text>
            </View>
            <ChevronRight size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* About & Legal */}
        <View style={styles.groupHead}>
          <Text style={styles.groupTitle}>About & Legal</Text>
          <Text style={styles.groupTag}>BUILD & TERMS</Text>
        </View>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.rowItem}
            onPress={() => {
              setUpdateSub('Verified • Build 248 is up to date');
              flashStatus('Saint Roman v1.0.0 is running the latest build.');
            }}>
            <CheckCircle2 size={16} color={Colors.gold} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Check for App Updates</Text>
              <Text style={styles.rowSub}>{updateSub}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.rowItem, { borderBottomWidth: 0 }]}
            onPress={() => setActiveLegalModal('terms')}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Terms of Service & Privacy Protocol</Text>
              <Text style={styles.rowSub}>Digital atelier legal agreements</Text>
            </View>
            <ChevronRight size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.resetBtn}
          onPress={() => {
            resetSettings();
            flashStatus('App settings restored to Maison defaults.');
          }}>
          <RotateCcw size={15} color={Colors.textPrimary} />
          <Text style={styles.resetText}>RESET APP SETTINGS TO DEFAULT</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.engine}>✓ SAINT ROMAN ATELIER ENGINE</Text>
          <Text style={styles.engineSub}>Maison Saint Roman • Mobile Client Systems</Text>
          <Text style={styles.engineSub}>App Version 1.0.0 (Build 248) • Production Stable</Text>
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  versionCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 14, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 18, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  phoneIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  appTitle: { fontFamily: Fonts.serif, fontSize: 15.5, color: Colors.textPrimary },
  appSub: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted, marginTop: 2 },
  readyPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  readyText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  statusToast: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.lg, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 12 },
  statusToastText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary, textAlign: 'center' },
  heading: { fontFamily: Fonts.serif, fontSize: 25, color: Colors.textPrimary },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 4, marginBottom: 18 },
  groupHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 8, marginTop: 6 },
  groupTitle: { fontFamily: Fonts.serif, fontSize: 16.5, color: Colors.textPrimary },
  groupTag: { fontFamily: Fonts.sans, fontSize: 9, letterSpacing: 0.8, color: Colors.textMuted },
  card: { backgroundColor: Colors.white, borderRadius: Radii.xl, paddingHorizontal: 14, marginBottom: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  rowItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border },
  rowWrapItem: { flexWrap: 'wrap' },
  rowTitle: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  rowSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  valText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary, maxWidth: '42%', flexShrink: 1 },
  themeToggle: { flexDirection: 'row', backgroundColor: Colors.surfacePill, borderRadius: Radii.pill, padding: 3 },
  themeBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: Radii.pill },
  themeBtnActive: { backgroundColor: Colors.white },
  themeBtnText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textMuted },
  clearPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radii.pill },
  clearPillText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  resetBtn: { backgroundColor: Colors.surfaceSand, height: 48, borderRadius: Radii.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 6 },
  resetText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 0.8, color: Colors.textPrimary },
  footer: { alignItems: 'center', marginTop: 18, gap: 3 },
  engine: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  engineSub: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted },
});
