import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors, Radius, Spacing } from '../constants/theme';
import { useAlumni } from '../context/AlumniContext';
import { openEmailCompose } from '../utils/formatters';

interface HodLoginModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function HodLoginModal({ visible, onClose, onSuccess }: HodLoginModalProps) {
  const { config, loginHod } = useAlumni();
  const [hodName, setHodName] = useState(config.hodName);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    const ok = loginHod(passcode, hodName);
    if (!ok) {
      setError(`Incorrect passcode. Default demo passcode: ${config.hodPasscode}`);
      return;
    }
    setPasscode('');
    onClose();
    onSuccess();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={styles.modalCard}>
          <View style={styles.badgeRow}>
            <View style={styles.hodPill}>
              <Text style={styles.hodPillText}>HOD</Text>
            </View>
            <Text style={styles.modalTitle}>HOD Portal Login</Text>
          </View>
          <Text style={styles.modalSubtitle}>
            Only the Head of Department can add, edit, or remove alumni records.
          </Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>HOD Name</Text>
            <TextInput
              value={hodName}
              onChangeText={setHodName}
              placeholder="Dr. S. Rahman"
              placeholderTextColor={Colors.textPlaceholder}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Department Passcode</Text>
            <TextInput
              value={passcode}
              onChangeText={(val) => {
                setPasscode(val);
                if (error) setError('');
              }}
              placeholder="Enter HOD passcode"
              placeholderTextColor={Colors.textPlaceholder}
              secureTextEntry
              autoCapitalize="characters"
              style={styles.input}
            />
            <Text style={styles.hint}>Demo passcode: {config.hodPasscode}</Text>
          </View>

          {!!error && <Text style={styles.errorText}>{error}</Text>}

          <View style={styles.modalActions}>
            <Pressable style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable style={styles.goldSubmitBtn} onPress={handleLogin}>
              <Text style={styles.goldSubmitText}>Enter Dashboard</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

interface ContactDepartmentModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ContactDepartmentModal({ visible, onClose }: ContactDepartmentModalProps) {
  const { config } = useAlumni();
  const [name, setName] = useState('');
  const [batch, setBatch] = useState('');
  const [roleCompany, setRoleCompany] = useState('');
  const [linkedIn, setLinkedIn] = useState('');

  const handleSend = async () => {
    if (!name.trim() || !batch.trim()) {
      Alert.alert('Missing details', 'Please enter your full name and batch year.');
      return;
    }
    const body = [
      `Dear ${config.hodName},`,
      '',
      'Please add my profile to the Physics Department Alumni Directory:',
      `Full Name: ${name.trim()}`,
      `Batch Year: ${batch.trim()}`,
      `Current Role & Company: ${roleCompany.trim() || 'N/A'}`,
      `LinkedIn: ${linkedIn.trim() || 'N/A'}`,
    ].join('\n');

    await openEmailCompose(config.hodEmail, 'Physics Alumni Directory Listing Request', body);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Submit your alumni details</Text>
          <Text style={styles.modalSubtitle}>
            Send your profile to {config.hodName} ({config.hodEmail}) for verification and listing.
          </Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Ali Raza"
              placeholderTextColor={Colors.textPlaceholder}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Batch year</Text>
            <TextInput
              value={batch}
              onChangeText={setBatch}
              placeholder="e.g. 2021"
              keyboardType="number-pad"
              placeholderTextColor={Colors.textPlaceholder}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Current role & company</Text>
            <TextInput
              value={roleCompany}
              onChangeText={setRoleCompany}
              placeholder="e.g. Research Engineer at CERN"
              placeholderTextColor={Colors.textPlaceholder}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>LinkedIn URL</Text>
            <TextInput
              value={linkedIn}
              onChangeText={setLinkedIn}
              placeholder="linkedin.com/in/..."
              autoCapitalize="none"
              placeholderTextColor={Colors.textPlaceholder}
              style={styles.input}
            />
          </View>

          <View style={styles.modalActions}>
            <Pressable style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable style={styles.purpleSubmitBtn} onPress={handleSend}>
              <Text style={styles.purpleSubmitText}>Send to HOD</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 9, 42, 0.72)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hodPill: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  hodPillText: {
    color: Colors.goldDarkText,
    fontSize: 11,
    fontWeight: '800',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalSubtitle: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  fieldGroup: {
    gap: 5,
  },
  label: {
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
    backgroundColor: Colors.inputBg,
  },
  hint: {
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  errorText: {
    fontSize: 12.5,
    color: Colors.dangerText,
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 4,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  cancelBtnText: {
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: 13.5,
  },
  goldSubmitBtn: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radius.sm,
  },
  goldSubmitText: {
    color: Colors.goldDarkText,
    fontWeight: '700',
    fontSize: 13.5,
  },
  purpleSubmitBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radius.sm,
  },
  purpleSubmitText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13.5,
  },
});
