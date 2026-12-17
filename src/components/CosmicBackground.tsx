import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../constants/theme';

const STARS = [
  { top: '14%', left: '8%', size: 2.5, opacity: 0.35 },
  { top: '24%', left: '28%', size: 2, opacity: 0.25 },
  { top: '11%', left: '54%', size: 2.5, opacity: 0.4 },
  { top: '38%', left: '16%', size: 1.8, opacity: 0.22 },
  { top: '44%', left: '68%', size: 2.2, opacity: 0.3 },
  { top: '65%', left: '12%', size: 2, opacity: 0.28 },
  { top: '76%', left: '42%', size: 2.4, opacity: 0.25 },
  { top: '62%', left: '88%', size: 2, opacity: 0.35 },
  { top: '20%', left: '84%', size: 2.5, opacity: 0.4 },
  { top: '84%', left: '74%', size: 2, opacity: 0.22 },
] as const;

interface CosmicBackgroundProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function CosmicBackground({ children, style }: CosmicBackgroundProps) {
  return (
    <LinearGradient
      colors={Colors.cosmicGradient}
      start={{ x: 0, y: 0.1 }}
      end={{ x: 1, y: 0.85 }}
      style={[styles.container, style]}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {STARS.map((star, idx) => (
          <View
            key={idx}
            style={[
              styles.star,
              {
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                borderRadius: star.size / 2,
                opacity: star.opacity,
              },
            ]}
          />
        ))}
      </View>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
  },
});
