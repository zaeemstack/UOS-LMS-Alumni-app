import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CosmicBackground } from '../../components/CosmicBackground';
import { HodLoginModal } from '../../components/DepartmentModals';
import { MonogramAvatar } from '../../components/MonogramAvatar';
import { CardShadow, Colors, Radius, Spacing } from '../../constants/theme';
import { useAlumni } from '../../context/AlumniContext';
import { openEmailCompose, openExternalUrl, openPhoneDial } from '../../utils/formatters';

export default function AlumniProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { alumni, config, isHodLoggedIn } = useAlumni();

  const [mentorModalVisible, setMentorModalVisible] = useState(false);
  const [hodLoginVisible, setHodLoginVisible] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentBatch, setStudentBatch] = useState('');
  const [mentorMessage, setMentorMessage] = useState('');

  const alumnus = useMemo(
    () => alumni.find((item) => item.id === id) ?? alumni[0],
    [alumni, id]
  );

  if (!alumnus) {
    return (
      <View style={[styles.root, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={styles.emptyText}>Alumnus profile not found.</Text>
        <Pressable style={styles.backFallback} onPress={() => router.back()}>
          <Text style={styles.backFallbackText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const profileLinks = [
    { key: 'linkedin', badge: 'in', label: 'LinkedIn', url: alumnus.linkedInUrl, kind: 'url' as const },
    { key: 'github', badge: 'Gh', label: 'GitHub', url: alumnus.githubUrl, kind: 'url' as const },
    { key: 'portfolio', badge: 'Pf', label: 'Portfolio', url: alumnus.portfolioUrl, kind: 'url' as const },
    { key: 'scholar', badge: 'Gs', label: 'Google Scholar', url: alumnus.scholarUrl, kind: 'url' as const },
    { key: 'rg', badge: 'Rg', label: 'ResearchGate', url: alumnus.researchGateUrl, kind: 'url' as const },
    { key: 'website', badge: 'www', label: 'Website', url: alumnus.websiteUrl, kind: 'url' as const },
    { key: 'email', badge: '@', label: alumnus.email || 'Email', url: alumnus.email, kind: 'email' as const },
    { key: 'phone', badge: 'Tel', label: alumnus.phone || 'Phone', url: alumnus.phone, kind: 'phone' as const },
  ].filter((link) => Boolean(link.url && link.url.trim()));

  const handleAdminEditPress = () => {
    if (isHodLoggedIn) {
      router.push({ pathname: '/hod', params: { editId: alumnus.id } });
    } else {
      setHodLoginVisible(true);
    }
  };

  const handleSendMentorship = async () => {
    if (!studentName.trim() || !mentorMessage.trim()) {
      Alert.alert('Missing fields', 'Please enter your name and a brief question.');
      return;
    }
    const body = [
      `Hello ${alumnus.fullName},`,
      '',
      `I am ${studentName.trim()} (${studentBatch.trim() || 'Current Physics Student'}) from ${config.universityName}.`,
      '',
      mentorMessage.trim(),
      '',
      'Sent via Physics Alumni Network',
    ].join('\n');
    await openEmailCompose(
      alumnus.email,
      `Mentorship request from ${studentName.trim()}`,
      body
    );
    setMentorModalVisible(false);
    setMentorMessage('');
  };

  return (
    <View style={styles.root}>
      {/* Cosmic Header (Pages 3 & 4) */}
      <CosmicBackground
        style={[styles.header, { paddingTop: Math.max(insets.top + 8, 18) }]}
      >
        <View style={styles.headerTopRow}>
          <Pressable style={styles.backLink} onPress={() => router.back()}>
            <Text style={styles.backLinkText}>← Directory</Text>
          </Pressable>
          <Pressable style={styles.editProfilePill} onPress={handleAdminEditPress}>
            <Text style={styles.editProfilePillText}>
              {isHodLoggedIn ? 'Edit profile' : 'Admin edit'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.heroRow}>
          <MonogramAvatar
            name={alumnus.fullName}
            photoUri={alumnus.photoUri}
            size={68}
            variant="hero"
          />
          <View style={styles.heroInfo}>
            <Text style={styles.heroName}>{alumnus.fullName}</Text>
            <Text style={styles.heroRole}>
              {alumnus.jobTitle} at {alumnus.company}
            </Text>
            <Text style={styles.heroGoldMeta}>
              Batch {alumnus.batchYear}
              {alumnus.cityCountry ? ` · ${alumnus.cityCountry}` : ''}
            </Text>

            <View style={styles.darkPillsRow}>
              <View style={styles.darkPill}>
                <Text style={styles.darkPillText}>Batch {alumnus.batchYear}</Text>
              </View>
              {!!alumnus.degree && (
                <View style={styles.darkPill}>
                  <Text style={styles.darkPillText}>{alumnus.degree}</Text>
                </View>
              )}
              {!!alumnus.field && (
                <View style={styles.darkPill}>
                  <Text style={styles.darkPillText}>{alumnus.field}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </CosmicBackground>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom + 24, 32) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Action Buttons Row (Page 3) */}
        <View style={styles.actionsRow}>
          <Pressable
            style={({ pressed }) => [styles.linkedInBtn, pressed && { opacity: 0.9 }]}
            onPress={() => openExternalUrl(alumnus.linkedInUrl, 'LinkedIn')}
          >
            <Text style={styles.linkedInBtnText}>Connect on LinkedIn</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.emailBtn, pressed && { opacity: 0.85 }]}
            onPress={() => openEmailCompose(alumnus.email)}
          >
            <Text style={styles.emailBtnText}>Email</Text>
          </Pressable>
        </View>

        {/* About Card */}
        <View style={[styles.card, CardShadow]}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.bodyText}>
            {alumnus.about ||
              'Graduate of the Department of Physics contributing to research and industry.'}
          </Text>
        </View>

        {/* Career Card */}
        {alumnus.career.length > 0 && (
          <View style={[styles.card, CardShadow]}>
            <Text style={styles.cardTitle}>Career</Text>
            <View style={styles.timelineList}>
              {alumnus.career.map((role, index) => (
                <View key={`${role.title}-${index}`} style={styles.timelineItem}>
                  <View
                    style={[
                      styles.dot,
                      role.isCurrent || index === 0 ? styles.dotActive : styles.dotMuted,
                    ]}
                  />
                  <View style={styles.timelineBody}>
                    <Text style={styles.itemTitle}>{role.title}</Text>
                    <Text style={styles.itemMeta}>
                      {role.company} · {role.period}
                    </Text>
                    {!!role.summary && <Text style={styles.itemSummary}>{role.summary}</Text>}
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Education Card (Page 4) */}
        {alumnus.education.length > 0 && (
          <View style={[styles.card, CardShadow]}>
            <Text style={styles.cardTitle}>Education</Text>
            <View style={styles.stackGap}>
              {alumnus.education.map((edu, index) => (
                <View key={`${edu.degree}-${index}`} style={styles.eduItem}>
                  <Text style={styles.itemTitle}>
                    {edu.degree} · {edu.institution}
                  </Text>
                  <Text style={styles.itemMeta}>{edu.year}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Publications & achievements Card (Page 4) */}
        {alumnus.publications.length > 0 && (
          <View style={[styles.card, CardShadow]}>
            <Text style={styles.cardTitle}>Publications & achievements</Text>
            <View style={styles.stackGap}>
              {alumnus.publications.map((pub, index) => (
                <Text key={`${pub.title}-${index}`} style={styles.pubText}>
                  {pub.title} · <Text style={styles.pubYear}>{pub.year}</Text>
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Skills Card (Page 4) */}
        {alumnus.skills.length > 0 && (
          <View style={[styles.card, CardShadow]}>
            <Text style={styles.cardTitle}>Skills</Text>
            <View style={styles.skillsRow}>
              {alumnus.skills.map((skill) => (
                <View key={skill} style={styles.skillPill}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Profiles & links Card (Pages 3 & 4) */}
        <View style={[styles.card, CardShadow]}>
          <Text style={styles.cardTitle}>Profiles & links</Text>
          <View style={styles.linksGrid}>
            {profileLinks.map((link) => (
              <Pressable
                key={link.key}
                style={({ pressed }) => [styles.linkTile, pressed && { opacity: 0.78 }]}
                onPress={() => {
                  if (link.kind === 'email') openEmailCompose(link.url);
                  else if (link.kind === 'phone') openPhoneDial(link.url);
                  else openExternalUrl(link.url, link.label);
                }}
              >
                <View style={styles.linkBadge}>
                  <Text style={styles.linkBadgeText}>{link.badge}</Text>
                </View>
                <Text style={styles.linkLabel} numberOfLines={1}>
                  {link.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Open to mentoring Card (Page 4) */}
        {alumnus.openToMentoring && (
          <View style={styles.mentoringCard}>
            <Text style={styles.cardTitle}>Open to mentoring</Text>
            <Text style={styles.mentoringBody}>
              Current students can ask for career advice.
            </Text>
            <Pressable
              style={({ pressed }) => [styles.mentorBtn, pressed && { opacity: 0.9 }]}
              onPress={() => setMentorModalVisible(true)}
            >
              <Text style={styles.mentorBtnText}>Request mentorship</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      {/* Mentorship Request Modal */}
      <Modal
        visible={mentorModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMentorModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackdrop}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Request mentorship</Text>
            <Text style={styles.modalSubtitle}>
              Send a career advice message to {alumnus.fullName}.
            </Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.inputLabel}>Your name</Text>
              <TextInput
                value={studentName}
                onChangeText={setStudentName}
                placeholder="e.g. Zoya Ahmed"
                placeholderTextColor={Colors.textPlaceholder}
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.inputLabel}>Your batch / semester</Text>
              <TextInput
                value={studentBatch}
                onChangeText={setStudentBatch}
                placeholder="e.g. BS Physics Batch 2025"
                placeholderTextColor={Colors.textPlaceholder}
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.inputLabel}>Message</Text>
              <TextInput
                value={mentorMessage}
                onChangeText={setMentorMessage}
                placeholder="Ask about research, grad school, or industry roles..."
                placeholderTextColor={Colors.textPlaceholder}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={[styles.input, { minHeight: 88 }]}
              />
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.modalCancel}
                onPress={() => setMentorModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.modalSubmit} onPress={handleSendMentorship}>
                <Text style={styles.modalSubmitText}>Send email</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <HodLoginModal
        visible={hodLoginVisible}
        onClose={() => setHodLoginVisible(false)}
        onSuccess={() => router.push({ pathname: '/hod', params: { editId: alumnus.id } })}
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
    paddingBottom: 20,
    gap: 14,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backLink: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  editProfilePill: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  editProfilePillText: {
    color: Colors.goldDarkText,
    fontSize: 12,
    fontWeight: '700',
  },
  backLinkText: {
    color: Colors.goldText,
    fontSize: 15,
    fontWeight: '600',
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  heroInfo: {
    flex: 1,
    gap: 3,
  },
  heroName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  heroRole: {
    color: Colors.textOnDarkMuted,
    fontSize: 14,
    lineHeight: 19,
  },
  heroGoldMeta: {
    color: Colors.goldText,
    fontSize: 13.5,
    fontWeight: '600',
    marginTop: 2,
  },
  darkPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  darkPill: {
    backgroundColor: Colors.goldBadgeBg,
    borderWidth: 1,
    borderColor: Colors.goldBadgeBorder,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  darkPillText: {
    color: Colors.goldText,
    fontSize: 11.5,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    gap: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  linkedInBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkedInBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  emailBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.25,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: 22,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailBtnText: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    gap: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bodyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  timelineList: {
    gap: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginTop: 5,
  },
  dotActive: {
    backgroundColor: Colors.primary,
  },
  dotMuted: {
    backgroundColor: '#CEC5E8',
  },
  timelineBody: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  itemMeta: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  itemSummary: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
    lineHeight: 18,
  },
  stackGap: {
    gap: 10,
  },
  eduItem: {
    gap: 2,
  },
  pubText: {
    fontSize: 13.5,
    color: Colors.textPrimary,
    lineHeight: 19,
  },
  pubYear: {
    color: Colors.textMuted,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillPill: {
    backgroundColor: Colors.pillBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  skillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.pillText,
  },
  linksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  linkTile: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 11,
    backgroundColor: '#FFFFFF',
  },
  linkBadge: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: Colors.cosmicDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  linkLabel: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  mentoringCard: {
    backgroundColor: Colors.mentoringBg,
    borderWidth: 1,
    borderColor: Colors.mentoringBorder,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: 8,
  },
  mentoringBody: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  mentorBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 11,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  mentorBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  backFallback: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radius.sm,
  },
  backFallbackText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 9, 42, 0.72)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalSubtitle: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  fieldGroup: {
    gap: 4,
  },
  inputLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 4,
  },
  modalCancel: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  modalCancelText: {
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  modalSubmit: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  modalSubmitText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
