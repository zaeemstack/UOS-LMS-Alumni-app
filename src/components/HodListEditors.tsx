import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Colors, Radius } from '../constants/theme';
import { CareerItem, EducationItem, PublicationItem } from '../types/alumni';

interface CareerEditorProps {
  items: CareerItem[];
  onChange: (next: CareerItem[]) => void;
}

export function CareerListEditor({ items, onChange }: CareerEditorProps) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [period, setPeriod] = useState('');
  const [summary, setSummary] = useState('');

  const handleAdd = () => {
    if (!title.trim() || !company.trim()) return;
    onChange([
      ...items,
      {
        title: title.trim(),
        company: company.trim(),
        period: period.trim() || '2020 – 2023',
        summary: summary.trim() || undefined,
        isCurrent: false,
      },
    ]);
    setTitle('');
    setCompany('');
    setPeriod('');
    setSummary('');
  };

  return (
    <View style={styles.sectionBox}>
      <Text style={styles.sectionTitle}>Previous career roles</Text>
      {items.map((item, idx) => (
        <View key={`${item.title}-${idx}`} style={styles.itemRow}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemMeta}>
              {item.company} · {item.period}
            </Text>
            {!!item.summary && <Text style={styles.itemSub}>{item.summary}</Text>}
          </View>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => onChange(items.filter((_, i) => i !== idx))}
          >
            <Ionicons name="trash-outline" size={16} color={Colors.dangerText} />
          </Pressable>
        </View>
      ))}

      <View style={styles.addRow}>
        <View style={styles.twoCol}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Previous job title"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
          <TextInput
            value={company}
            onChangeText={setCompany}
            placeholder="Company"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
        </View>
        <View style={styles.twoCol}>
          <TextInput
            value={period}
            onChangeText={setPeriod}
            placeholder="Period (e.g. 2020 – 2022)"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
          <TextInput
            value={summary}
            onChangeText={setSummary}
            placeholder="Short role note (optional)"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
        </View>
        <Pressable style={styles.addBtn} onPress={handleAdd}>
          <Ionicons name="add" size={16} color={Colors.primary} />
          <Text style={styles.addBtnText}>Add previous role</Text>
        </Pressable>
      </View>
    </View>
  );
}

interface EducationEditorProps {
  items: EducationItem[];
  onChange: (next: EducationItem[]) => void;
}

export function EducationListEditor({ items, onChange }: EducationEditorProps) {
  const [degree, setDegree] = useState('');
  const [institution, setInstitution] = useState('');
  const [year, setYear] = useState('');

  const handleAdd = () => {
    if (!degree.trim() || !institution.trim()) return;
    onChange([
      ...items,
      {
        degree: degree.trim(),
        institution: institution.trim(),
        year: year.trim() || '20XX',
      },
    ]);
    setDegree('');
    setInstitution('');
    setYear('');
  };

  return (
    <View style={styles.sectionBox}>
      <Text style={styles.sectionTitle}>Education history</Text>
      {items.map((item, idx) => (
        <View key={`${item.degree}-${idx}`} style={styles.itemRow}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>
              {item.degree} · {item.institution}
            </Text>
            <Text style={styles.itemMeta}>{item.year}</Text>
          </View>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => onChange(items.filter((_, i) => i !== idx))}
          >
            <Ionicons name="trash-outline" size={16} color={Colors.dangerText} />
          </Pressable>
        </View>
      ))}

      <View style={styles.addRow}>
        <View style={styles.twoCol}>
          <TextInput
            value={degree}
            onChangeText={setDegree}
            placeholder="Degree (e.g. PhD Physics)"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
          <TextInput
            value={institution}
            onChangeText={setInstitution}
            placeholder="University / Institution"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
        </View>
        <View style={styles.twoCol}>
          <TextInput
            value={year}
            onChangeText={setYear}
            placeholder="Year or Batch (e.g. 2022)"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
          <Pressable style={[styles.addBtn, { flex: 1 }]} onPress={handleAdd}>
            <Ionicons name="add" size={16} color={Colors.primary} />
            <Text style={styles.addBtnText}>Add degree</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

interface PublicationEditorProps {
  items: PublicationItem[];
  onChange: (next: PublicationItem[]) => void;
}

export function PublicationListEditor({ items, onChange }: PublicationEditorProps) {
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    onChange([
      ...items,
      {
        title: title.trim(),
        year: year.trim() || '2025',
      },
    ]);
    setTitle('');
    setYear('');
  };

  return (
    <View style={styles.sectionBox}>
      <Text style={styles.sectionTitle}>Publications & achievements</Text>
      {items.map((item, idx) => (
        <View key={`${item.title}-${idx}`} style={styles.itemRow}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemMeta}>{item.year}</Text>
          </View>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => onChange(items.filter((_, i) => i !== idx))}
          >
            <Ionicons name="trash-outline" size={16} color={Colors.dangerText} />
          </Pressable>
        </View>
      ))}

      <View style={styles.addRow}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Paper, patent, or award title"
          placeholderTextColor={Colors.textPlaceholder}
          style={styles.input}
        />
        <View style={styles.twoCol}>
          <TextInput
            value={year}
            onChangeText={setYear}
            placeholder="Year (e.g. 2024)"
            keyboardType="number-pad"
            placeholderTextColor={Colors.textPlaceholder}
            style={[styles.input, { flex: 1 }]}
          />
          <Pressable style={[styles.addBtn, { flex: 1 }]} onPress={handleAdd}>
            <Ionicons name="add" size={16} color={Colors.primary} />
            <Text style={styles.addBtnText}>Add achievement</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionBox: {
    borderTopWidth: 1,
    borderTopColor: '#F0ECF9',
    paddingTop: 10,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  itemMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  itemSub: {
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  deleteBtn: {
    padding: 6,
  },
  addRow: {
    gap: 8,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 8,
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingVertical: 8,
    backgroundColor: Colors.pillBg,
  },
  addBtnText: {
    color: Colors.primary,
    fontSize: 12.5,
    fontWeight: '700',
  },
});
