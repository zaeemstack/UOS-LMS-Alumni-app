import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CardShadow, Colors, Radius, Spacing } from '../constants/theme';
import { Alumnus } from '../types/alumni';
import { openExternalUrl } from '../utils/formatters';
import { MonogramAvatar } from './MonogramAvatar';

interface AlumniCardProps {
  alumnus: Alumnus;
  onViewProfile: (alumnus: Alumnus) => void;
}

export function AlumniFeaturedCard({ alumnus, onViewProfile }: AlumniCardProps) {
  return (
    <View style={[styles.card, CardShadow]}>
      <View style={styles.topRow}>
        <MonogramAvatar name={alumnus.fullName} photoUri={alumnus.photoUri} size={46} />
        <View style={styles.infoCol}>
          <Text style={styles.name} numberOfLines={1}>
            {alumnus.fullName}
          </Text>
          <Text style={styles.role} numberOfLines={1}>
            {alumnus.jobTitle} at {alumnus.company}
          </Text>
        </View>
      </View>

      <View style={styles.pillsRow}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Batch {alumnus.batchYear}</Text>
        </View>
        {!!alumnus.field && (
          <View style={styles.pill}>
            <Text style={styles.pillText}>{alumnus.field}</Text>
          </View>
        )}
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed]}
          onPress={() => onViewProfile(alumnus)}
        >
          <Text style={styles.primaryBtnText}>View profile</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.outlineBtn, pressed && styles.outlineBtnPressed]}
          onPress={() => openExternalUrl(alumnus.linkedInUrl, 'LinkedIn')}
        >
          <Text style={styles.outlineBtnText}>LinkedIn</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function AlumniDirectoryCard({ alumnus, onViewProfile }: AlumniCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.dirCard, CardShadow, pressed && { opacity: 0.96 }]}
      onPress={() => onViewProfile(alumnus)}
    >
      <MonogramAvatar name={alumnus.fullName} photoUri={alumnus.photoUri} size={50} />
      <View style={styles.dirInfo}>
        <Text style={styles.dirName} numberOfLines={1}>
          {alumnus.fullName}
        </Text>
        <Text style={styles.dirMeta} numberOfLines={2}>
          {alumnus.jobTitle} · {alumnus.company}
        </Text>
        <Text style={styles.dirBatch}>Batch {alumnus.batchYear}</Text>
      </View>
      <Pressable
        style={({ pressed }) => [styles.dirBtn, pressed && styles.dirBtnPressed]}
        onPress={() => onViewProfile(alumnus)}
      >
        <Text style={styles.dirBtnText}>View profile</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoCol: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  role: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    backgroundColor: Colors.pillBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.sm,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.pillText,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnPressed: {
    backgroundColor: Colors.primaryPressed,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  outlineBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnPressed: {
    backgroundColor: Colors.background,
  },
  outlineBtnText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },

  // Directory card (Page 2)
  dirCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  dirInfo: {
    flex: 1,
    gap: 2,
  },
  dirName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  dirMeta: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  dirBatch: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  dirBtn: {
    borderWidth: 1.25,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
  },
  dirBtnPressed: {
    backgroundColor: Colors.pillBg,
  },
  dirBtnText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
});
