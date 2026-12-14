import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, EyeOff, Lock, Star, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'WriteReview'>;

const DIMENSIONS = [
  'Quality: Exquisite Weave',
  'Comfort: Featherlight',
  'Fit: True to Size',
  'Design: Master Cut',
];

export const WriteReviewScreen: React.FC<Props> = ({ navigation, route }) => {
  const { productId } = route.params;
  const { products, addReview, user } = useApp();
  const { contentMaxWidth } = useResponsive();
  const product = products.find(p => p.id === productId) || products[0];

  const [rating, setRating] = useState(5);
  const [selectedDims, setSelectedDims] = useState<string[]>([
    'Quality: Exquisite Weave',
    'Comfort: Featherlight',
    'Fit: True to Size',
  ]);
  const [headline, setHeadline] = useState('Exquisite French lace and second-skin comfort');
  const [experience, setExperience] = useState(
    'The Chantilly lace feels extraordinarily delicate yet remarkably resilient. The underwire contours softly without pressure points, providing an elegant uplift under silk slip dresses. Truly atelier craftsmanship at its finest.',
  );
  const [anonymous, setAnonymous] = useState(true);
  const [photos, setPhotos] = useState<boolean[]>([true, true]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleDim = (d: string) => {
    setSelectedDims(prev => (prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]));
  };

  const expTrimmedLen = experience.trim().length;
  const meetsMinChars = expTrimmedLen >= 20;

  const handleSubmit = () => {
    if (!headline.trim()) {
      setErrorMsg('Please enter a review headline.');
      return;
    }
    if (!meetsMinChars) {
      setErrorMsg('Please share at least 20 characters about your experience.');
      return;
    }
    setErrorMsg(null);
    const userInitials =
      user.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(p => p[0].toUpperCase())
        .join('') || 'SR';
    addReview(product.id, {
      author: anonymous ? 'Patron from Mumbai' : user.name,
      initials: anonymous ? 'PM' : userInitials,
      city: 'Mumbai',
      size: product.popularSize || '34B',
      shade: product.colors[0].name,
      rating,
      headline: headline.trim(),
      text: experience.trim(),
      verified: true,
      dimensions: selectedDims,
    });
    navigation.replace('ReviewSubmitted', { productId: product.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader
        variant="back"
        title="Write a Review"
        subtitle="SAINT ROMAN"
        showSearch={false}
        showBell={false}
        showBag={false}
        showAccount
      />

      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <Text style={styles.eyebrow}>✓ VERIFIED PATRON OPINION</Text>
        <Text style={styles.heading}>Write a Review</Text>
        <Text style={styles.sub}>
          Share your intimate experience to assist fellow patrons in finding their quintessential fit.
        </Text>

        {/* Product card */}
        <View style={styles.prodCard}>
          <Image source={product.image} style={styles.prodThumb} resizeMode="cover" fadeDuration={0} />
          <View style={{ flex: 1 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.prodBrand}>{product.brand}</Text>
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>Verified ✓</Text>
              </View>
            </View>
            <Text style={styles.prodName}>{product.title}</Text>
            <Text style={styles.prodMeta}>
              Colour: {product.colors[0].name} • Size: {product.popularSize || '34B'}
            </Text>
            <Text style={styles.orderMeta}>Order #SR-84920 • Delivered 24 Nov 2026</Text>
          </View>
        </View>

        {/* Star rating */}
        <View style={styles.card}>
          <Text style={styles.ratingQ}>How would you rate this piece?</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map(n => (
              <TouchableOpacity key={n} onPress={() => setRating(n)}>
                <Star
                  size={30}
                  color={Colors.gold}
                  fill={n <= rating ? Colors.gold : 'transparent'}
                />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.ratingDesc}>{rating}.0 out of 5 — Exceptional Craftsmanship</Text>
        </View>

        {/* Dimensions */}
        <View style={styles.card}>
          <View style={[styles.rowBetweenWrap, { marginBottom: 10 }]}>
            <Text style={styles.cardLabel}>RATE KEY DIMENSIONS (OPTIONAL)</Text>
            <Text style={styles.selectAllHint}>Select all that apply</Text>
          </View>
          <View style={styles.dimWrap}>
            {DIMENSIONS.map(d => {
              const active = selectedDims.includes(d);
              return (
                <TouchableOpacity
                  key={d}
                  style={[styles.dimPill, active && styles.dimPillActive]}
                  onPress={() => toggleDim(d)}>
                  <Text style={[styles.dimText, active && styles.dimTextActive]}>
                    {d} {active ? '✓' : '+'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Review Copy */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>REVIEW HEADLINE *</Text>
          <TextInput
            value={headline}
            onChangeText={t => {
              setHeadline(t);
              if (errorMsg) setErrorMsg(null);
            }}
            style={styles.headlineInput}
            multiline
          />

          <Text style={[styles.cardLabel, { marginTop: 14 }]}>YOUR ATELIER EXPERIENCE *</Text>
          <TextInput
            value={experience}
            onChangeText={t => {
              setExperience(t);
              if (errorMsg) setErrorMsg(null);
            }}
            style={styles.expInput}
            multiline
          />
          <View style={styles.rowBetweenWrap}>
            <Text style={styles.charCount}>
              Character count: <Text style={{ fontWeight: '700' }}>{expTrimmedLen}</Text> / 1,000
            </Text>
            <Text style={[styles.minMet, !meetsMinChars && { color: Colors.danger }]}>
              {meetsMinChars
                ? 'Minimum 20 characters met ✓'
                : `${20 - expTrimmedLen} more characters needed`}
            </Text>
          </View>
        </View>

        {/* Add Photos */}
        <View style={styles.card}>
          <View style={[styles.rowBetweenWrap, { marginBottom: 8 }]}>
            <Text style={styles.cardLabel}>ADD PHOTOS (OPTIONAL)</Text>
            <Text style={styles.photoLimit}>Up to 3 photos</Text>
          </View>
          <Text style={styles.photoSub}>Share high-resolution styling or unboxing details</Text>
          <View style={styles.photosRow}>
            <TouchableOpacity
              style={styles.addPhotoTile}
              onPress={() => setPhotos(p => (p.length < 3 ? [...p, true] : p))}>
              <Camera size={20} color={Colors.textSecondary} />
              <Text style={styles.addPhotoTitle}>+ ADD PHOTO</Text>
              <Text style={styles.addPhotoMeta}>JPEG/PNG 10MB</Text>
            </TouchableOpacity>
            {photos.map((_, idx) => (
              <View key={idx} style={styles.photoPreview}>
                <Image
                  source={idx === 1 ? Images.reviewUnboxingBox : product.image}
                  style={styles.photoImg}
                  resizeMode="cover"
                  fadeDuration={0}
                />
                <TouchableOpacity
                  style={styles.removePhoto}
                  onPress={() => setPhotos(p => p.filter((__, i) => i !== idx))}>
                  <X size={11} color={Colors.white} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Anonymous Toggle */}
        <View style={[styles.card, styles.rowBetween]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, paddingRight: 10 }}>
            <View style={styles.eyeCircle}>
              <EyeOff size={16} color={Colors.textSecondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.anonTitle}>Publish as Anonymous Patron</Text>
              <Text style={styles.anonSub}>Displays as &ldquo;Patron from Mumbai&rdquo;</Text>
            </View>
          </View>
          <Switch
            value={anonymous}
            onValueChange={setAnonymous}
            trackColor={{ true: Colors.obsidian, false: Colors.borderStrong }}
            thumbColor={Colors.white}
          />
        </View>

        {errorMsg ? (
          <SmoothTransitionView transitionKey={errorMsg} animateOnMount duration={180} style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </SmoothTransitionView>
        ) : null}

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText} maxFontSizeMultiplier={1.15}>SUBMIT ATELIER REVIEW →</Text>
        </TouchableOpacity>

        <View style={styles.footerSeal}>
          <Lock size={12} color={Colors.textMuted} />
          <Text style={styles.footerSealText}>
            Verified Patron Review • Governed by Saint Roman Authenticity Charter
          </Text>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 34 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, marginTop: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 4, marginBottom: 16 },
  prodCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  prodThumb: { width: 66, height: 78, borderRadius: Radii.sm },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  prodBrand: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.8, color: Colors.gold, fontWeight: '700' },
  verifiedBadge: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  verifiedText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  prodName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 3 },
  prodMeta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3 },
  orderMeta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  ratingQ: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, textAlign: 'center', marginBottom: 12 },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginBottom: 10 },
  ratingDesc: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, textAlign: 'center' },
  cardLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.8, fontWeight: '700', color: Colors.textSecondary },
  selectAllHint: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.gold },
  dimWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dimPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 12, paddingVertical: 8, borderRadius: Radii.pill },
  dimPillActive: { backgroundColor: Colors.obsidian },
  dimText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textPrimary, fontWeight: '600' },
  dimTextActive: { color: Colors.white },
  headlineInput: {
    marginTop: 8,
    backgroundColor: Colors.bg,
    borderRadius: Radii.md,
    padding: 12,
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textPrimary,
  },
  expInput: {
    marginTop: 8,
    backgroundColor: Colors.bg,
    borderRadius: Radii.md,
    padding: 12,
    minHeight: 110,
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textPrimary,
    lineHeight: 20,
    marginBottom: 8,
  },
  charCount: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  minMet: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.gold },
  photoLimit: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  photoSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginBottom: 12 },
  photosRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  addPhotoTile: {
    width: 86,
    height: 92,
    borderRadius: Radii.md,
    backgroundColor: Colors.surfacePill,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  addPhotoTitle: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 4, textAlign: 'center' },
  addPhotoMeta: { fontFamily: Fonts.sans, fontSize: 8.5, color: Colors.textMuted, textAlign: 'center', marginTop: 2 },
  photoPreview: { width: 86, height: 92, borderRadius: Radii.md, overflow: 'hidden', position: 'relative' },
  photoImg: { width: '100%', height: '100%' },
  removePhoto: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyeCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  anonTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  anonSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  submitBtn: {
    marginTop: 6,
    backgroundColor: Colors.obsidian,
    height: 52,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.white },
  footerSeal: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14 },
  footerSealText: { flexShrink: 1, fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted, textAlign: 'center' },
  errorBanner: {
    backgroundColor: Colors.dangerBg,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.danger,
    fontWeight: '600',
    textAlign: 'center',
  },
});
