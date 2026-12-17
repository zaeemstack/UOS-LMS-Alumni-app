import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CosmicBackground } from '../../components/CosmicBackground';
import { ContactDepartmentModal, HodLoginModal } from '../../components/DepartmentModals';
import { MonogramAvatar } from '../../components/MonogramAvatar';
import { CardShadow, Colors, Radius, Spacing } from '../../constants/theme';
import { useAlumni } from '../../context/AlumniContext';

export default function MyProfileTabScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { alumni, config, isHodLoggedIn, logoutHod } = useAlumni();

  const [hodModalVisible, setHodModalVisible] = useState(false);
  const [contactModalVisible, setContactModalVisible] = useState(false);

  const mentoringCount = alumni.filter((a) => a.openToMentoring).length;

  return (
    <View style={styles.root}>
      <CosmicBackground
        style={[styles.header, { paddingTop: Math.max(insets.top + 12, 24) }]}
      >
        <Text style={styles.eyebrow}>{config.universityName.toUpperCase()}</Text>
        <View style={styles.profileRow}>
          <MonogramAvatar
            name={isHodLoggedIn ? config.hodName : 'Physics Guest'}
            size={60}
            variant="hero"
          />
          <View style={styles.profileInfo}>
            <View style={styles.nameBadgeRow}>
              <Text style={styles.title}>
                {isHodLoggedIn ? config.hodName : 'Department Portal'}
              </Text>
              {isHodLoggedIn && (
                <View style={styles.hodBadge}>
                  <Text style={styles.hodBadgeText}>HOD</Text>
                </View>
              )}
            </View>
            <Text style={styles.subtitle}>
              {isHodLoggedIn
                ? 'Signed in as Head of Department'
                : 'Viewing verified alumni network'}
            </Text>
          </View>
        </View>
      </CosmicBackground>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Warning / Rule Banner (matches Page 5) */}
        <View style={styles.warningBanner}>
          <Ionicons name="shield-checkmark-outline" size={18} color={Colors.warningText} />
          <Text style={styles.warningText}>
            Only the HOD can add, edit or remove alumni. Everyone else can only view.
          </Text>
        </View>

        {/* Network Stats Card */}
        <View style={[styles.card, CardShadow]}>
          <Text style={styles.cardTitle}>Department snapshot</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{alumni.length}</Text>
              <Text style={styles.statLabel}>Verified alumni</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{mentoringCount}</Text>
              <Text style={styles.statLabel}>Open to mentoring</Text>
            </View>
          </View>
        </View>

        {/* Submit Alumni Details Card */}
        <View style={[styles.card, CardShadow]}>
          <Text style={styles.cardTitle}>Not in the directory yet?</Text>
          <Text style={styles.cardBody}>
            Graduates of the Physics Department can send their current job title, company, batch
            year, and LinkedIn profile to the HOD for verification.
          </Text>
          <Pressable
            style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9 }]}
            onPress={() => setContactModalVisible(true)}
          >
            <Text style={styles.primaryBtnText}>Send details to department</Text>
          </Pressable>
        </View>

        {/* HOD Administration Card */}
        <View style={[styles.card, CardShadow]}>
          <View style={styles.hodHeaderRow}>
            <View style={styles.hodBadge}>
              <Text style={styles.hodBadgeText}>HOD</Text>
            </View>
            <Text style={styles.cardTitle}>HOD Dashboard Access</Text>
          </View>
          <Text style={styles.cardBody}>
            {isHodLoggedIn
              ? 'You are logged in as HOD. Open the dashboard to add new alumni, upload photos, edit records, or remove entries.'
              : 'Head of Department sign-in to manage and publish verified alumni profiles.'}
          </Text>

          {isHodLoggedIn ? (
            <View style={styles.hodActionRow}>
              <Pressable
                style={styles.primaryBtnFlex}
                onPress={() => router.push('/hod')}
              >
                <Text style={styles.primaryBtnText}>Open HOD Dashboard</Text>
              </Pressable>
              <Pressable style={styles.outlineBtn} onPress={logoutHod}>
                <Text style={styles.outlineBtnText}>Log out</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={styles.goldBtn}
              onPress={() => setHodModalVisible(true)}
            >
              <Text style={styles.goldBtnText}>HOD login</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>

      <HodLoginModal
        visible={hodModalVisible}
        onClose={() => setHodModalVisible(false)}
        onSuccess={() => router.push('/hod')}
      />
      <ContactDepartmentModal
        visible={contactModalVisible}
        onClose={() => setContactModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 22,
    gap: 12,
  },
  eyebrow: {
    color: Colors.goldText,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  profileInfo: {
    flex: 1,
    gap: 3,
  },
  nameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: Colors.textOnDarkMuted,
    fontSize: 13.5,
  },
  hodBadge: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  hodBadgeText: {
    color: Colors.goldDarkText,
    fontSize: 11,
    fontWeight: '800',
  },
  content: {
    padding: Spacing.lg,
    gap: 14,
    paddingBottom: 32,
  },
  warningBanner: {
    backgroundColor: Colors.warningBg,
    borderWidth: 1,
    borderColor: Colors.warningBorder,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  warningText: {
    flex: 1,
    color: Colors.warningText,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 17,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    gap: 12,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardBody: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.pillBg,
    borderRadius: Radius.md,
    padding: 14,
    gap: 2,
  },
  statNum: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12.5,
    color: Colors.pillText,
    fontWeight: '500',
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryBtnFlex: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  hodHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hodActionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    color: Colors.textPrimary,
    fontSize: 13.5,
    fontWeight: '600',
  },
  goldBtn: {
    backgroundColor: Colors.gold,
    borderRadius: Radius.sm,
    paddingVertical: 11,
    alignItems: 'center',
  },
  goldBtnText: {
    color: Colors.goldDarkText,
    fontSize: 14,
    fontWeight: '700',
  },
});
