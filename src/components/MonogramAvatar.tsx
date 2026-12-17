import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/theme';
import { getInitials } from '../utils/formatters';

interface MonogramAvatarProps {
  name: string;
  photoUri?: string;
  size?: number;
  variant?: 'light' | 'hero';
}

export function MonogramAvatar({
  name,
  photoUri,
  size = 48,
  variant = 'light',
}: MonogramAvatarProps) {
  const initials = getInitials(name);
  const fontSize = Math.round(size * 0.36);

  if (photoUri) {
    return (
      <Image
        source={{ uri: photoUri }}
        style={[
          styles.image,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: variant === 'hero' ? 2 : 1,
            borderColor: variant === 'hero' ? Colors.avatarBorder : Colors.cardBorder,
          },
        ]}
      />
    );
  }

  if (variant === 'hero') {
    return (
      <LinearGradient
        colors={Colors.avatarGradient}
        start={{ x: 0.2, y: 0.1 }}
        end={{ x: 0.9, y: 0.95 }}
        style={[
          styles.heroContainer,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      >
        <Text style={[styles.heroText, { fontSize }]}>{initials}</Text>
      </LinearGradient>
    );
  }

  return (
    <View
      style={[
        styles.lightContainer,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <Text style={[styles.lightText, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
  },
  lightContainer: {
    backgroundColor: Colors.monogramBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightText: {
    color: Colors.monogramText,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  heroContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.avatarBorder,
  },
  heroText: {
    color: Colors.avatarDarkText,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
