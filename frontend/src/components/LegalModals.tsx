import React, { useEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check, X } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { Colors, Fonts, Radii } from '../theme/tokens';
import { useResponsive } from '../utils/responsive';
import { AtelierWaveSeal } from './SvgDiagrams';

export const LegalModals: React.FC = () => {
  const { activeLegalModal, setActiveLegalModal, signOut } = useApp();
  const [agreed, setAgreed] = useState(false);
  const [returnToCharter, setReturnToCharter] = useState(false);
  const insets = useSafeAreaInsets();
  const { height, isCompact } = useResponsive();

  useEffect(() => {
    if (activeLegalModal === 'none') {
      setAgreed(false);
      setReturnToCharter(false);
    } else if (activeLegalModal === 'charterGate') {
      setAgreed(false);
    }
  }, [activeLegalModal]);

  if (activeLegalModal === 'none') {
    return null;
  }

  const closeDocModal = () => {
    if (returnToCharter) {
      setReturnToCharter(false);
      setActiveLegalModal('charterGate');
    } else {
      setActiveLegalModal('none');
    }
  };

  if (activeLegalModal === 'charterGate') {
    return (
      <Modal
        visible
        transparent
        statusBarTranslucent
        animationType="fade"
        onRequestClose={() => setActiveLegalModal('none')}>
        <View style={styles.backdrop}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.centerScroll,
              {
                paddingTop: Math.max(18, insets.top + 8),
                paddingBottom: Math.max(18, insets.bottom + 8),
                paddingLeft: Math.max(18, insets.left + 8),
                paddingRight: Math.max(18, insets.right + 8),
              },
            ]}>
            <View style={[styles.centerCard, isCompact && styles.centerCardCompact]}>
              <Text style={styles.centerBrand} maxFontSizeMultiplier={1.15}>
                SAINT ROMAN
              </Text>
              <Text style={styles.centerSub} maxFontSizeMultiplier={1.15}>
                HAUTE ATELIER
              </Text>
              <View style={styles.sealWrap}>
                <AtelierWaveSeal size={isCompact ? 50 : 60} />
              </View>
              <Text style={styles.centerHeading} maxFontSizeMultiplier={1.2}>
                Terms & Conditions
              </Text>
              <View style={styles.versionPill}>
                <Text style={styles.versionText} maxFontSizeMultiplier={1.15}>
                  EFFECTIVE 30 NOV 2026 • V2.4
                </Text>
              </View>
              <Text style={styles.centerBody} maxFontSizeMultiplier={1.25}>
                Our Terms & Conditions and Privacy Policy have recently been updated to enhance
                privacy safeguards and client privilege.
              </Text>

              <View style={styles.linksRow}>
                <TouchableOpacity
                  onPress={() => {
                    setReturnToCharter(true);
                    setActiveLegalModal('terms');
                  }}>
                  <Text style={styles.linkLabel} maxFontSizeMultiplier={1.15}>
                    TERMS & CONDITIONS
                  </Text>
                </TouchableOpacity>
                <Text style={styles.dot}>•</Text>
                <TouchableOpacity
                  onPress={() => {
                    setReturnToCharter(true);
                    setActiveLegalModal('privacy');
                  }}>
                  <Text style={styles.linkLabel} maxFontSizeMultiplier={1.15}>
                    PRIVACY POLICY
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.agreeBox}
                onPress={() => setAgreed(prev => !prev)}
                activeOpacity={0.8}>
                <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                  {agreed ? <Check size={13} color={Colors.white} strokeWidth={2.5} /> : null}
                </View>
                <Text style={styles.agreeText} maxFontSizeMultiplier={1.2}>
                  I have read and agree to the updated Terms & Conditions and Privacy Charter.
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.continueBtn, agreed && styles.continueBtnActive]}
                onPress={() => {
                  if (agreed) {
                    setActiveLegalModal('none');
                  }
                }}
                activeOpacity={0.85}>
                <Text
                  style={[styles.continueText, agreed && styles.continueTextActive]}
                  maxFontSizeMultiplier={1.15}>
                  CONTINUE →
                </Text>
              </TouchableOpacity>

              <View style={styles.footerLinks}>
                <TouchableOpacity
                  onPress={() => {
                    setActiveLegalModal('none');
                    signOut();
                  }}>
                  <Text style={styles.footerAction} maxFontSizeMultiplier={1.15}>
                    DECLINE & SIGN OUT
                  </Text>
                </TouchableOpacity>
                <Text style={styles.dot}>•</Text>
                <TouchableOpacity
                  onPress={() => {
                    setReturnToCharter(true);
                    setActiveLegalModal('terms');
                  }}>
                  <Text style={styles.footerAction} maxFontSizeMultiplier={1.15}>
                    REVIEW CHARTER
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    );
  }

  const isPrivacy = activeLegalModal === 'privacy';

  return (
    <Modal
      visible
      transparent
      statusBarTranslucent
      animationType="slide"
      onRequestClose={closeDocModal}>
      <View
        style={[
          styles.sheetBackdrop,
          {
            paddingLeft: insets.left,
            paddingRight: insets.right,
          },
        ]}>
        <View
          style={[
            styles.sheetCard,
            {
              maxHeight: Math.min(Math.round(height * 0.84), Math.max(240, height - Math.max(insets.top, 20) - 12)),
              paddingBottom: Math.max(22, insets.bottom + 12),
            },
          ]}>
          <View style={styles.sheetHeader}>
            <View style={styles.sheetTitleWrap}>
              <Text style={styles.sheetEyebrow} maxFontSizeMultiplier={1.15}>
                SAINT ROMAN HAUTE ATELIER
              </Text>
              <Text style={styles.sheetTitle} maxFontSizeMultiplier={1.2}>
                {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
              </Text>
            </View>
            <TouchableOpacity style={styles.closeCircle} onPress={closeDocModal} hitSlop={8}>
              <X size={18} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={styles.sheetScroll}>
            <Text style={styles.clauseTitle}>1. Atelier Membership & Private Orders</Text>
            <Text style={styles.clauseBody}>
              Saint Roman grants accredited clients an exclusive, revocable license to access our
              bespoke runway showcases and commission made-to-order couture items.
            </Text>

            <Text style={styles.clauseTitle}>2. Data Confidentiality & Client Vault</Text>
            <Text style={styles.clauseBody}>
              Personal biometric sizing, tailoring archives, and payment instruments are protected
              using end-to-end hardware-level encryption under our revised 2026 Data Protection
              Standard.
            </Text>

            <Text style={styles.clauseTitle}>3. Handcrafted Delivery & Inspection</Text>
            <Text style={styles.clauseBody}>
              Bespoke pieces are accompanied by white-glove courier personnel. Discretionary returns
              for customized garments are handled directly via your dedicated atelier curator.
            </Text>
          </ScrollView>

          <TouchableOpacity style={styles.closeDocBtn} onPress={closeDocModal}>
            <Text style={styles.closeDocText} maxFontSizeMultiplier={1.15}>
              {returnToCharter ? 'BACK TO CHARTER' : 'CLOSE DOCUMENT'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 18, 15, 0.72)',
  },
  centerScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  centerCard: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  centerCardCompact: {
    padding: 18,
  },
  sealWrap: {
    marginVertical: 12,
  },
  centerBrand: {
    fontFamily: Fonts.serif,
    fontSize: 17,
    letterSpacing: 1.6,
    color: Colors.textPrimary,
  },
  centerSub: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    letterSpacing: 2.4,
    color: Colors.gold,
    marginTop: 2,
  },
  centerHeading: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  versionPill: {
    backgroundColor: Colors.surfaceSand,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    marginBottom: 14,
  },
  versionText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.textSecondary,
  },
  centerBody: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  linkLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.textPrimary,
  },
  dot: {
    color: Colors.textMuted,
  },
  agreeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bg,
    borderRadius: Radii.md,
    padding: 12,
    gap: 10,
    marginBottom: 16,
    width: '100%',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.2,
    borderColor: Colors.borderStrong,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.obsidian,
    borderColor: Colors.obsidian,
  },
  agreeText: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.textPrimary,
    lineHeight: 17,
  },
  continueBtn: {
    width: '100%',
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  continueBtnActive: {
    backgroundColor: Colors.obsidian,
  },
  continueText: {
    fontFamily: Fonts.sans,
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.textMuted,
  },
  continueTextActive: {
    color: Colors.white,
  },
  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  footerAction: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: Colors.textSecondary,
  },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 16, 13, 0.72)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheetCard: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 22,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  sheetTitleWrap: {
    flex: 1,
  },
  sheetEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    letterSpacing: 1.3,
    color: Colors.gold,
    fontWeight: '600',
    marginBottom: 4,
  },
  sheetTitle: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    color: Colors.textPrimary,
  },
  closeCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetScroll: {
    marginBottom: 18,
  },
  clauseTitle: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
    marginTop: 10,
  },
  clauseBody: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 6,
  },
  closeDocBtn: {
    backgroundColor: Colors.obsidian,
    height: 48,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeDocText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: Colors.white,
  },
});
