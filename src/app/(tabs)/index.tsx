import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AlumniFeaturedCard } from '../../components/AlumniCard';
import { AtomGraphic, AtomLogo } from '../../components/AtomGraphic';
import { CosmicBackground } from '../../components/CosmicBackground';
import { ContactDepartmentModal, HodLoginModal } from '../../components/DepartmentModals';
import { CardShadow, Colors, Radius, Spacing } from '../../constants/theme';
import { useAlumni } from '../../context/AlumniContext';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { alumni, config, isHodLoggedIn, setDirectoryFilter, resetDirectoryFilter } = useAlumni();

  const [nameQuery, setNameQuery] = useState('');
  const [companyQuery, setCompanyQuery] = useState('');
  const [batchQuery, setBatchQuery] = useState('');
  const [fieldQuery, setFieldQuery] = useState('');

  const [hodModalVisible, setHodModalVisible] = useState(false);
  const [contactModalVisible, setContactModalVisible] = useState(false);

  const featuredAlumni = useMemo(() => {
    const flagged = alumni.filter((item) => item.featured);
    return (flagged.length > 0 ? flagged : alumni).slice(0, 3);
  }, [alumni]);

  const handleSearch = () => {
    setDirectoryFilter({
      query: nameQuery.trim(),
      companyQuery: companyQuery.trim(),
      batchQuery: batchQuery.trim(),
      fieldQuery: fieldQuery.trim(),
      mode: batchQuery.trim()
        ? 'Batch'
        : companyQuery.trim()
          ? 'Company'
          : fieldQuery.trim()
            ? 'Field'
            : 'All',
      selectedValue: '',
    });
    router.push('/(tabs)/directory');
  };

  const handleHodPress = () => {
    if (isHodLoggedIn) {
      router.push('/hod');
    } else {
      setHodModalVisible(true);
    }
  };

  return (
    <View style={styles.root}>
      {/* Top Navbar (Page 1) */}
      <View style={[styles.navbar, { paddingTop: Math.max(insets.top, 10) }]}>
        <View style={styles.brandRow}>
          <AtomLogo size={22} />
          <Text style={styles.brandText} numberOfLines={1}>
            {config.universityName} · Physics Alumni
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.hodBtn, pressed && { opacity: 0.9 }]}
          onPress={handleHodPress}
        >
          <Text style={styles.hodBtnText}>{isHodLoggedIn ? 'HOD panel' : 'HOD login'}</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cosmic Hero Section (Page 1) */}
        <CosmicBackground style={styles.hero}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroTextCol}>
              <Text style={styles.eyebrow}>PHYSICS DEPARTMENT · ALUMNI NETWORK</Text>
              <Text style={styles.heroTitle}>Where our physicists went next.</Text>
              <Text style={styles.heroSubtitle}>
                Find batchmates, see where they work, and connect with them on LinkedIn.
              </Text>
            </View>
            <View style={styles.heroAtomWrap}>
              <AtomGraphic size={126} />
            </View>
          </View>

          {/* Search Card */}
          <View style={[styles.searchCard, CardShadow]}>
            <View style={styles.searchGrid}>
              <View style={styles.searchCol}>
                <Text style={styles.inputLabel}>Name</Text>
                <TextInput
                  value={nameQuery}
                  onChangeText={setNameQuery}
                  placeholder="e.g. Alumni name"
                  placeholderTextColor={Colors.textPlaceholder}
                  style={styles.input}
                  returnKeyType="search"
                  onSubmitEditing={handleSearch}
                />
              </View>
              <View style={styles.searchCol}>
                <Text style={styles.inputLabel}>Company</Text>
                <TextInput
                  value={companyQuery}
                  onChangeText={setCompanyQuery}
                  placeholder="e.g. Company"
                  placeholderTextColor={Colors.textPlaceholder}
                  style={styles.input}
                  returnKeyType="search"
                  onSubmitEditing={handleSearch}
                />
              </View>
            </View>

            <View style={styles.searchGrid}>
              <View style={styles.searchCol}>
                <Text style={styles.inputLabel}>Batch year</Text>
                <TextInput
                  value={batchQuery}
                  onChangeText={setBatchQuery}
                  placeholder="e.g. 20XX"
                  keyboardType="number-pad"
                  placeholderTextColor={Colors.textPlaceholder}
                  style={styles.input}
                  returnKeyType="search"
                  onSubmitEditing={handleSearch}
                />
              </View>
              <View style={styles.searchCol}>
                <Text style={styles.inputLabel}>Field</Text>
                <TextInput
                  value={fieldQuery}
                  onChangeText={setFieldQuery}
                  placeholder="e.g. Research / Industry"
                  placeholderTextColor={Colors.textPlaceholder}
                  style={styles.input}
                  returnKeyType="search"
                  onSubmitEditing={handleSearch}
                />
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [styles.searchBtn, pressed && styles.searchBtnPressed]}
              onPress={handleSearch}
            >
              <Text style={styles.searchBtnText}>Search alumni</Text>
            </Pressable>
          </View>
        </CosmicBackground>

        {/* Main Content Body */}
        <View style={styles.body}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured alumni</Text>
            <Pressable
              onPress={() => {
                resetDirectoryFilter();
                router.push('/(tabs)/directory');
              }}
            >
              <Text style={styles.seeAllLink}>See full directory</Text>
            </Pressable>
          </View>

          <View style={styles.cardsStack}>
            {featuredAlumni.map((item) => (
              <AlumniFeaturedCard
                key={item.id}
                alumnus={item}
                onViewProfile={(alum) => router.push(`/alumni/${alum.id}`)}
              />
            ))}
          </View>

          {/* Not in the list yet? Banner (Page 1) */}
          <View style={styles.bannerCard}>
            <View style={styles.bannerTextCol}>
              <Text style={styles.bannerTitle}>Not in the list yet?</Text>
              <Text style={styles.bannerSubtitle}>
                Only the HOD adds alumni. Send your details to the department and they will list
                you.
              </Text>
            </View>
            <Pressable
              style={({ pressed }) => [styles.contactBtn, pressed && styles.searchBtnPressed]}
              onPress={() => setContactModalVisible(true)}
            >
              <Text style={styles.contactBtnText}>Contact department</Text>
            </Pressable>
          </View>

          {/* Footer (Page 1) */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>{config.universityName} · Department of Physics</Text>
            <Text style={styles.footerSubtext}>Profiles are added and verified by the HOD only</Text>
          </View>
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
  navbar: {
    backgroundColor: Colors.navbarBg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  brandText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    flexShrink: 1,
  },
  hodBtn: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.sm,
  },
  hodBtnText: {
    color: Colors.goldDarkText,
    fontSize: 12.5,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  hero: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTextCol: {
    flex: 1,
    paddingRight: 8,
    gap: 8,
  },
  heroAtomWrap: {
    marginRight: -10,
    marginTop: -6,
  },
  eyebrow: {
    color: Colors.goldText,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    lineHeight: 33,
    letterSpacing: -0.4,
  },
  heroSubtitle: {
    color: Colors.textOnDarkMuted,
    fontSize: 13.5,
    lineHeight: 19,
  },
  searchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: 10,
  },
  searchGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  searchCol: {
    flex: 1,
    gap: 4,
  },
  inputLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: Colors.textPrimary,
    backgroundColor: Colors.inputBg,
  },
  searchBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  searchBtnPressed: {
    backgroundColor: Colors.primaryPressed,
  },
  searchBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  body: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    gap: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  seeAllLink: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  cardsStack: {
    gap: 12,
  },
  bannerCard: {
    backgroundColor: Colors.pillBg,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.mentoringBorder,
    padding: Spacing.lg,
    gap: 12,
  },
  bannerTextCol: {
    gap: 4,
  },
  bannerTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  contactBtn: {
    backgroundColor: Colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radius.sm,
  },
  contactBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
    paddingTop: Spacing.md,
    gap: 3,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  footerSubtext: {
    fontSize: 11.5,
    color: Colors.textMuted,
  },
});
