import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';
import { Colors } from '../constants/theme';
import { CosmicBackground } from './CosmicBackground';

interface Atom3DLoaderProps {
  size?: number;
}

export function Atom3DLoader({ size = 188 }: Atom3DLoaderProps) {
  const [spinSlow] = useState(() => new Animated.Value(0));
  const [spinOrbit1] = useState(() => new Animated.Value(0));
  const [spinOrbit2] = useState(() => new Animated.Value(0));
  const [spinOrbit3] = useState(() => new Animated.Value(0));
  const [pulse] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loopSlow = Animated.loop(
      Animated.timing(spinSlow, {
        toValue: 1,
        duration: 4200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    const loopOrbit1 = Animated.loop(
      Animated.timing(spinOrbit1, {
        toValue: 1,
        duration: 2400,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    const loopOrbit2 = Animated.loop(
      Animated.timing(spinOrbit2, {
        toValue: 1,
        duration: 2900,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    const loopOrbit3 = Animated.loop(
      Animated.timing(spinOrbit3, {
        toValue: 1,
        duration: 3300,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    const loopPulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    loopSlow.start();
    loopOrbit1.start();
    loopOrbit2.start();
    loopOrbit3.start();
    loopPulse.start();

    return () => {
      loopSlow.stop();
      loopOrbit1.stop();
      loopOrbit2.stop();
      loopOrbit3.stop();
      loopPulse.stop();
    };
  }, [spinSlow, spinOrbit1, spinOrbit2, spinOrbit3, pulse]);

  const masterRotateY = spinSlow.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  const masterRotateX = spinSlow.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['14deg', '-14deg', '14deg'],
  });

  const orbit1Rotate = spinOrbit1.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  const orbit2Rotate = spinOrbit2.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  });
  const orbit3RotateY = spinOrbit3.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const nucleusScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1.07],
  });
  const glowOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.45, 0.85],
  });

  return (
    <View style={[styles.atomStage, { width: size, height: size }]}>
      {/* Soft radial aura */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: glowOpacity }]}>
        <Svg width={size} height={size} viewBox="0 0 200 200">
          <Defs>
            <RadialGradient id="loaderAura" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.55" />
              <Stop offset="55%" stopColor="#FACC15" stopOpacity="0.16" />
              <Stop offset="100%" stopColor="#160B35" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="100" cy="100" r="96" fill="url(#loaderAura)" />
        </Svg>
      </Animated.View>

      {/* Master 3D perspective container */}
      <Animated.View
        style={[
          styles.atomStage,
          {
            width: size,
            height: size,
            transform: [
              { perspective: 900 },
              { rotateX: masterRotateX },
              { rotateY: masterRotateY },
            ],
          },
        ]}
      >
        {/* Orbit 1: Gold tilted -30deg rotating in 3D */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              transform: [
                { perspective: 700 },
                { rotateZ: '-30deg' },
                { rotateX: '64deg' },
                { rotateZ: orbit1Rotate },
              ],
            },
          ]}
        >
          <Svg width={size} height={size} viewBox="0 0 200 200">
            <Circle
              cx="100"
              cy="100"
              r="78"
              stroke="#FACC15"
              strokeWidth="6"
              fill="none"
            />
            <Circle cx="22" cy="100" r="9" fill="#FACC15" />
            <Circle cx="22" cy="100" r="15" fill="#FDE047" fillOpacity="0.28" />
          </Svg>
        </Animated.View>

        {/* Orbit 2: Gold tilted +30deg counter-rotating in 3D */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              transform: [
                { perspective: 700 },
                { rotateZ: '30deg' },
                { rotateX: '64deg' },
                { rotateZ: orbit2Rotate },
              ],
            },
          ]}
        >
          <Svg width={size} height={size} viewBox="0 0 200 200">
            <Circle
              cx="100"
              cy="100"
              r="78"
              stroke="#FACC15"
              strokeWidth="6"
              fill="none"
            />
            <Circle cx="178" cy="100" r="9" fill="#FACC15" />
            <Circle cx="178" cy="100" r="15" fill="#FDE047" fillOpacity="0.28" />
          </Svg>
        </Animated.View>

        {/* Orbit 3: Lavender vertical ring precessing around Y-axis */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              transform: [
                { perspective: 700 },
                { rotateY: orbit3RotateY },
              ],
            },
          ]}
        >
          <Svg width={size} height={size} viewBox="0 0 200 200">
            <Ellipse
              cx="100"
              cy="100"
              rx="28"
              ry="78"
              stroke="#C4B5FD"
              strokeWidth="3.8"
              fill="none"
            />
            <Circle cx="100" cy="178" r="6.5" fill="#FACC15" />
            <Circle cx="100" cy="178" r="12" fill="#FDE047" fillOpacity="0.25" />
          </Svg>
        </Animated.View>
      </Animated.View>

      {/* Clustered 3D Nucleus (always crisp in center) */}
      <Animated.View
        style={[
          styles.nucleusWrap,
          {
            width: size,
            height: size,
            transform: [{ scale: nucleusScale }],
          },
        ]}
        pointerEvents="none"
      >
        <Svg width={size} height={size} viewBox="0 0 200 200">
          <Defs>
            <RadialGradient id="nucPurple" cx="35%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#DDD6FE" />
              <Stop offset="55%" stopColor="#7C3AED" />
              <Stop offset="100%" stopColor="#4C1D95" />
            </RadialGradient>
            <RadialGradient id="nucGold" cx="35%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FEF08A" />
              <Stop offset="60%" stopColor="#FACC15" />
              <Stop offset="100%" stopColor="#CA8A04" />
            </RadialGradient>
            <RadialGradient id="nucAmber" cx="35%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FDE68A" />
              <Stop offset="60%" stopColor="#F59E0B" />
              <Stop offset="100%" stopColor="#B45309" />
            </RadialGradient>
          </Defs>
          <Circle cx="92" cy="92" r="10.5" fill="url(#nucPurple)" />
          <Circle cx="108" cy="108" r="10.5" fill="url(#nucAmber)" />
          <Circle cx="100" cy="100" r="12" fill="url(#nucGold)" />
        </Svg>
      </Animated.View>
    </View>
  );
}

interface AppSplashOverlayProps {
  ready: boolean;
  onFinish: () => void;
}

export function AppSplashOverlay({ ready, onFinish }: AppSplashOverlayProps) {
  const [fadeAnim] = useState(() => new Animated.Value(1));
  const [scaleAnim] = useState(() => new Animated.Value(1));
  const [minDelayDone, setMinDelayDone] = useState(false);
  const dismissed = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinDelayDone(true);
    }, 1900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!minDelayDone || !ready || dismissed.current) return;
    dismissed.current = true;
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.06,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => onFinish());
  }, [minDelayDone, ready, fadeAnim, scaleAnim, onFinish]);

  return (
    <Animated.View
      style={[
        styles.overlayRoot,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <CosmicBackground style={styles.overlayBg}>
        <View style={styles.centerBox}>
          <Atom3DLoader size={200} />
          <Text style={styles.eyebrow}>PHYSICS DEPARTMENT · ALUMNI NETWORK</Text>
          <Text style={styles.title}>Physics Alumni</Text>
          <Text style={styles.loadingText}>Loading alumni network...</Text>
        </View>
      </CosmicBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  atomStage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  nucleusWrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayRoot: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 999,
  },
  overlayBg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  centerBox: {
    alignItems: 'center',
    gap: 10,
  },
  eyebrow: {
    marginTop: 8,
    color: Colors.goldText,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.6,
    textAlign: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  loadingText: {
    color: Colors.textOnDarkMuted,
    fontSize: 13.5,
    fontWeight: '500',
    marginTop: 2,
  },
});
