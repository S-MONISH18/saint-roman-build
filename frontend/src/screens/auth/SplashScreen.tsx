import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { Colors } from '../../theme/tokens';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const navigatedRef = useRef(false);
  const opacity = useRef(new Animated.Value(0.85)).current;

  const goToSignIn = useCallback(() => {
    if (navigatedRef.current) return;
    navigatedRef.current = true;
    navigation.replace('SignIn');
  }, [navigation]);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 380,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(goToSignIn, 1600);
    return () => clearTimeout(timer);
  }, [goToSignIn, opacity]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.container}
      onPress={goToSignIn}>
      <Animated.View style={[styles.inner, { opacity }]}>
        <Image
          source={Images.splashFull}
          style={styles.image}
          resizeMode="cover"
          fadeDuration={0}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  inner: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
