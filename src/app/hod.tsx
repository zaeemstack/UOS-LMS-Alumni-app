import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useMemo, useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MonogramAvatar } from '../components/MonogramAvatar';
import { CardShadow, Colors, Radius, Spacing } from '../constants/theme';
import { useAlumni } from '../context/AlumniContext';
import { Alumnus } from '../types/alumni';

interface FormState {
  fullName: string;
  batchYear: string;
  degree: string;
  field: string;
  jobTitle: string;
  company: string;
  cityCountry: string;
  email: string;
  photoUri: string;
  linkedInUrl: string;
  githubUrl: string;
  scholarUrl: string;
  researchGateUrl: string;
  websiteUrl: string;
  about: string;
  skillsCsv: string;
  openToMentoring: boolean;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  batchYear: '',
  degree: '',
  field: '',
  jobTitle: '',
  company: '',
  cityCountry: '',
  email: '',
  photoUri: '',
  linkedInUrl: '',
  githubUrl: '',
  scholarUrl: '',
  researchGateUrl: '',
  websiteUrl: '',
  about: '',
  skillsCsv: '',
  openToMentoring: false,
};

export default function HodDashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const {
    alumni,
    config,
    isHodLoggedIn,
    addAlumnus,
    updateAlumnus,
    removeAlumnus,
    logoutHod,
    updateConfig,
  } = useAlumni();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [uniInput, setUniInput] = useState(config.universityName);
  const [hodNameInput, setHodNameInput] = useState(config.hodName);
  const [hodEmailInput, setHodEmailInput] = useState(config.hodEmail);
  const [passcodeInput, setPasscodeInput] = useState(config.hodPasscode);

  const previewAlumnus = useMemo(
    () => ({
      fullName: form.fullName.trim() || 'Alumni Name',
      batchYear: form.batchYear.trim() || '20XX',
      field: form.field.trim() || 'Field',
      jobTitle: form.jobTitle.trim() || 'Job title',
      company: form.company.trim() || 'Company',
      photoUri: form.photoUri || undefined,
    }),
    [form]
  );

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUploadPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setField('photoUri', result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!form.fullName.trim() || !form.batchYear.trim()) {
      Alert.alert('Required fields', 'Please enter at least Full name and Batch year.');
      return;
    }

    const skills = form.skillsCsv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = editingId ? alumni.find((a) => a.id === editingId) : undefined;
    const payload: Omit<Alumnus, 'id'> = {
      fullName: form.fullName.trim(),
      batchYear: form.batchYear.trim(),
      degree: form.degree.trim() || 'BS',
      field: form.field.trim() || 'Physics',
      jobTitle: form.jobTitle.trim() || 'Physicist',
      company: form.company.trim() || 'Research Institute',
      cityCountry: form.cityCountry.trim(),
      email: form.email.trim(),
      photoUri: form.photoUri || undefined,
      linkedInUrl: form.linkedInUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      scholarUrl: form.scholarUrl.trim(),
      researchGateUrl: form.researchGateUrl.trim(),
      websiteUrl: form.websiteUrl.trim(),
      about: form.about.trim(),
      skills,
      openToMentoring: form.openToMentoring,
      featured: existing?.featured ?? true,
      career: existing?.career ?? [
        {
          title: form.jobTitle.trim() || 'Physicist',
          company: form.company.trim() || 'Research Institute',
          period: `${form.batchYear.trim()} – Present`,
          isCurrent: true,
        },
      ],
      education: existing?.education ?? [
        {
          degree: form.degree.trim() || 'BS Physics',
          institution: config.universityName,
          year: `Batch ${form.batchYear.trim()}`,
        },
      ],
      publications: existing?.publications ?? [],
    };

    if (editingId) {
      await updateAlumnus(editingId, payload);
      Alert.alert('Updated', `${payload.fullName} has been updated in the directory.`);
    } else {
      await addAlumnus(payload);
      Alert.alert('Published', `${payload.fullName} is now live in the directory.`);
    }

    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleEditStart = (item: Alumnus) => {
    setEditingId(item.id);
    setForm({
      fullName: item.fullName,
      batchYear: item.batchYear,
      degree: item.degree,
      field: item.field,
      jobTitle: item.jobTitle,
      company: item.company,
      cityCountry: item.cityCountry,
      email: item.email,
      photoUri: item.photoUri ?? '',
      linkedInUrl: item.linkedInUrl ?? '',
      githubUrl: item.githubUrl ?? '',
      scholarUrl: item.scholarUrl ?? '',
      researchGateUrl: item.researchGateUrl ?? '',
      websiteUrl: item.websiteUrl ?? '',
      about: item.about,
      skillsCsv: item.skills.join(', '),
      openToMentoring: item.openToMentoring,
    });
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handleRemove = (item: Alumnus) => {
    Alert.alert(
      'Remove alumnus',
      `Are you sure you want to remove ${item.fullName} from the directory?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            removeAlumnus(item.id);
            if (editingId === item.id) {
              setEditingId(null);
              setForm(EMPTY_FORM);
            }
          },
        },
      ]
    );
  };

  const handleSaveSettings = async () => {
    await updateConfig({
      universityName: uniInput.trim() || config.universityName,
      hodName: hodNameInput.trim() || config.hodName,
      hodEmail: hodEmailInput.trim() || config.hodEmail,
      hodPasscode: passcodeInput.trim() || config.hodPasscode,
    });
    Alert.alert('Saved', 'Department settings updated.');
    setSettingsOpen(false);
  };

  const handleLogout = () => {
    logoutHod();
    router.back();
  };

  if (!isHodLoggedIn) {
    return (
      <View style={[styles.root, styles.centeredGate]}>
        <Text style={styles.gateTitle}>HOD authorization required</Text>
        <Text style={styles.gateText}>
          Please sign in from the Home or My profile screen with your HOD passcode.
        </Text>
        <Pressable style={styles.primaryBtn} onPress={() => router.back()}>
          <Text style={styles.primaryBtnText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {/* Dark Header (Page 5 exact style) */}
      <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        <Pressable style={styles.topLeft} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color={Colors.goldText} />
          <Text style={styles.topTitle} numberOfLines={1}>
            HOD Dashboard · {config.universityName}
          </Text>
        </Pressable>

        <View style={styles.topRight}>
          <View style={styles.hodPill}>
            <Text style={styles.hodPillText}>HOD</Text>
          </View>
          <Text style={styles.hodNameText} numberOfLines={1}>
            {config.hodName}
          </Text>
          <Pressable onPress={handleLogout}>
            <Text style={styles.logoutText}>Log out</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom + 28, 36) },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Yellow Info Banner (Page 5) */}
        <View style={styles.warningBanner}>
          <Text style={styles.warningText}>
            Only the HOD can add, edit or remove alumni. Everyone else can only view.
          </Text>
        </View>

        {/* Live preview — how visitors will see it (Page 5) */}
        <View style={styles.previewSection}>
          <Text style={styles.previewCaption}>Live preview — how visitors will see it</Text>
          <View style={[styles.previewCard, CardShadow]}>
            <View style={styles.previewRow}>
              <MonogramAvatar
                name={previewAlumnus.fullName}
                photoUri={previewAlumnus.photoUri}
                size={46}
              />
              <View style={styles.previewInfo}>
                <Text style={styles.previewName} numberOfLines={1}>
                  {previewAlumnus.fullName}
                </Text>
                <Text style={styles.previewRole} numberOfLines={1}>
                  {previewAlumnus.jobTitle} at {previewAlumnus.company}
                </Text>
              </View>
            </View>
            <View style={styles.previewPills}>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Batch {previewAlumnus.batchYear}</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>{previewAlumnus.field}</Text>
              </View>
            </View>
            <View style={styles.previewBtn}>
              <Text style={styles.previewBtnText}>View profile</Text>
            </View>
          </View>
        </View>

        {/* Add / Edit Alumnus Form Card (Page 5) */}
        <View style={[styles.card, CardShadow]}>
          <View style={styles.formHeaderRow}>
            <Text style={styles.cardTitle}>
              {editingId ? 'Edit alumnus' : 'Add new alumnus'}
            </Text>
            {editingId && (
              <Pressable
                onPress={() => {
                  setEditingId(null);
                  setForm(EMPTY_FORM);
                }}
              >
                <Text style={styles.cancelEditText}>Cancel edit</Text>
              </Pressable>
            )}
          </View>

          <View style={styles.twoCol}>
            <FormField
              label="Full name"
              value={form.fullName}
              onChangeText={(v) => setField('fullName', v)}
              placeholder="[Alumni name]"
            />
            <FormField
              label="Batch year"
              value={form.batchYear}
              onChangeText={(v) => setField('batchYear', v)}
              placeholder="[20XX]"
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.twoCol}>
            <FormField
              label="Degree"
              value={form.degree}
              onChangeText={(v) => setField('degree', v)}
              placeholder="[BS / MS / PhD]"
            />
            <FormField
              label="Field"
              value={form.field}
              onChangeText={(v) => setField('field', v)}
              placeholder="[Research / Industry]"
            />
          </View>

          <View style={styles.twoCol}>
            <FormField
              label="Job title"
              value={form.jobTitle}
              onChangeText={(v) => setField('jobTitle', v)}
              placeholder="[Job title]"
            />
            <FormField
              label="Company"
              value={form.company}
              onChangeText={(v) => setField('company', v)}
              placeholder="[Company]"
            />
          </View>

          <View style={styles.twoCol}>
            <FormField
              label="City, Country"
              value={form.cityCountry}
              onChangeText={(v) => setField('cityCountry', v)}
              placeholder="[City, Country]"
            />
            <FormField
              label="Email"
              value={form.email}
              onChangeText={(v) => setField('email', v)}
              placeholder="[email]"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.subSectionTitle}>Profiles & links</Text>

          <View style={styles.twoCol}>
            <FormField
              label="LinkedIn URL"
              value={form.linkedInUrl}
              onChangeText={(v) => setField('linkedInUrl', v)}
              placeholder="linkedin.com/in/..."
              autoCapitalize="none"
            />
            <FormField
              label="GitHub"
              value={form.githubUrl}
              onChangeText={(v) => setField('githubUrl', v)}
              placeholder="github.com/..."
              autoCapitalize="none"
            />
          </View>

          <View style={styles.twoCol}>
            <FormField
              label="Google Scholar"
              value={form.scholarUrl}
              onChangeText={(v) => setField('scholarUrl', v)}
              placeholder="scholar link"
              autoCapitalize="none"
            />
            <FormField
              label="ResearchGate"
              value={form.researchGateUrl}
              onChangeText={(v) => setField('researchGateUrl', v)}
              placeholder="researchgate link"
              autoCapitalize="none"
            />
          </View>

          <FormField
            label="Personal website"
            value={form.websiteUrl}
            onChangeText={(v) => setField('websiteUrl', v)}
            placeholder="https://..."
            autoCapitalize="none"
          />

          <FormField
            label="Skills (comma separated)"
            value={form.skillsCsv}
            onChangeText={(v) => setField('skillsCsv', v)}
            placeholder="Quantum Optics, Python, Spectroscopy"
          />

          <View style={styles.fieldCol}>
            <Text style={styles.label}>About</Text>
            <TextInput
              value={form.about}
              onChangeText={(v) => setField('about', v)}
              placeholder="[Short bio]"
              placeholderTextColor={Colors.textPlaceholder}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={[styles.input, { minHeight: 84 }]}
            />
          </View>

          {/* Checkbox: Open to mentoring students */}
          <Pressable
            style={styles.checkboxRow}
            onPress={() => setField('openToMentoring', !form.openToMentoring)}
          >
            <View
              style={[styles.checkbox, form.openToMentoring && styles.checkboxChecked]}
            >
              {form.openToMentoring && (
                <Ionicons name="checkmark" size={14} color="#FFFFFF" />
              )}
            </View>
            <Text style={styles.checkboxLabel}>Open to mentoring students</Text>
          </Pressable>

          {/* Save & publish + Upload photo (Page 5) */}
          <View style={styles.formButtonsRow}>
            <Pressable
              style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9 }]}
              onPress={handleSave}
            >
              <Text style={styles.primaryBtnText}>
                {editingId ? 'Update & publish' : 'Save & publish'}
              </Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.uploadBtn, pressed && { opacity: 0.85 }]}
              onPress={handleUploadPhoto}
            >
              <Text style={styles.uploadBtnText}>
                {form.photoUri ? 'Change photo' : 'Upload photo'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* All alumni management table (Page 5) */}
        <View style={[styles.card, CardShadow]}>
          <Text style={styles.cardTitle}>All alumni ({alumni.length})</Text>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Name</Text>
            <Text style={[styles.th, { flex: 1 }]}>Batch</Text>
            <Text style={[styles.th, { width: 118, textAlign: 'right' }]}>Actions</Text>
          </View>

          {alumni.map((item) => (
            <View key={item.id} style={styles.tableRow}>
              <View style={{ flex: 2, paddingRight: 8 }}>
                <Text style={styles.rowName} numberOfLines={1}>
                  {item.fullName}
                </Text>
                <Text style={styles.rowCompany} numberOfLines={1}>
                  {item.company}
                </Text>
              </View>
              <Text style={[styles.rowBatch, { flex: 1 }]}>{item.batchYear}</Text>
              <View style={styles.rowActions}>
                <Pressable style={styles.editBtn} onPress={() => handleEditStart(item)}>
                  <Text style={styles.editBtnText}>Edit</Text>
                </Pressable>
                <Pressable style={styles.removeBtn} onPress={() => handleRemove(item)}>
                  <Text style={styles.removeBtnText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {/* Customizable Department Config */}
        <View style={[styles.card, CardShadow]}>
          <Pressable
            style={styles.settingsToggle}
            onPress={() => setSettingsOpen((prev) => !prev)}
          >
            <Text style={styles.cardTitle}>Department settings</Text>
            <Ionicons
              name={settingsOpen ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={Colors.textSecondary}
            />
          </Pressable>

          {settingsOpen && (
            <View style={styles.settingsBody}>
              <FormField
                label="University / Department display name"
                value={uniInput}
                onChangeText={setUniInput}
                placeholder="University Physics"
              />
              <FormField
                label="HOD Name"
                value={hodNameInput}
                onChangeText={setHodNameInput}
                placeholder="Dr. S. Rahman"
              />
              <FormField
                label="Department Contact Email"
                value={hodEmailInput}
                onChangeText={setHodEmailInput}
                placeholder="hod.physics@university.edu"
                autoCapitalize="none"
              />
              <FormField
                label="HOD Passcode"
                value={passcodeInput}
                onChangeText={setPasscodeInput}
                placeholder="HOD2026"
                autoCapitalize="characters"
              />
              <Pressable style={styles.primaryBtn} onPress={handleSaveSettings}>
                <Text style={styles.primaryBtnText}>Save settings</Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (val: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'number-pad' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
}: FormFieldProps) {
  return (
    <View style={styles.fieldCol}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textPlaceholder}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centeredGate: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxl,
    gap: 12,
  },
  gateTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  gateText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  topBar: {
    backgroundColor: Colors.navbarBg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '700',
    flexShrink: 1,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hodPill: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  hodPillText: {
    color: Colors.goldDarkText,
    fontSize: 10.5,
    fontWeight: '800',
  },
  hodNameText: {
    color: Colors.textOnDarkMuted,
    fontSize: 12,
    maxWidth: 82,
  },
  logoutText: {
    color: Colors.goldText,
    fontSize: 12.5,
    fontWeight: '700',
  },
  scrollContent: {
    padding: Spacing.lg,
    gap: 16,
  },
  warningBanner: {
    backgroundColor: Colors.warningBg,
    borderWidth: 1,
    borderColor: Colors.warningBorder,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  warningText: {
    color: Colors.warningText,
    fontSize: 12.5,
    fontWeight: '600',
  },
  previewSection: {
    gap: 8,
  },
  previewCaption: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  previewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    gap: 10,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  previewInfo: {
    flex: 1,
    gap: 2,
  },
  previewName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  previewRole: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  previewPills: {
    flexDirection: 'row',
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
  previewBtn: {
    backgroundColor: Colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.sm,
  },
  previewBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    gap: 12,
  },
  formHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  cancelEditText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.dangerText,
  },
  subSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  fieldCol: {
    flex: 1,
    gap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 11,
    paddingVertical: 9,
    fontSize: 13.5,
    color: Colors.textPrimary,
    backgroundColor: Colors.inputBg,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
  },
  checkboxLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  formButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: 18,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  uploadBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.25,
    borderColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadBtnText: {
    color: Colors.primary,
    fontSize: 13.5,
    fontWeight: '600',
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
  },
  th: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F2EEF9',
  },
  rowName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  rowCompany: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  rowBatch: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  rowActions: {
    flexDirection: 'row',
    gap: 6,
    width: 118,
    justifyContent: 'flex-end',
  },
  editBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  editBtnText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  removeBtn: {
    borderWidth: 1,
    borderColor: Colors.dangerBorder,
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  removeBtnText: {
    color: Colors.dangerText,
    fontSize: 12,
    fontWeight: '600',
  },
  settingsToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingsBody: {
    gap: 10,
    paddingTop: 4,
  },
});
