import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AlumniDirectoryCard } from '../../components/AlumniCard';
import { AtomGraphic } from '../../components/AtomGraphic';
import { CosmicBackground } from '../../components/CosmicBackground';
import { Colors, Radius, Spacing } from '../../constants/theme';
import { useAlumni } from '../../context/AlumniContext';
import { DirectoryFilterMode } from '../../types/alumni';

const FILTER_CHIPS: DirectoryFilterMode[] = ['All', 'Batch', 'Company', 'Field'];

export default function DirectoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { alumni, config, directoryFilter, setDirectoryFilter, resetDirectoryFilter } =
    useAlumni();

  const { query, mode, selectedValue, batchQuery, companyQuery, fieldQuery } = directoryFilter;

  const subOptions = useMemo(() => {
    if (mode === 'Batch') {
      return Array.from(new Set(alumni.map((a) => a.batchYear))).sort((a, b) =>
        b.localeCompare(a)
      );
    }
    if (mode === 'Company') {
      return Array.from(new Set(alumni.map((a) => a.company))).sort();
    }
    if (mode === 'Field') {
      return Array.from(new Set(alumni.map((a) => a.field).filter(Boolean))).sort();
    }
    return [];
  }, [alumni, mode]);

  const filteredAlumni = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sub = selectedValue.trim().toLowerCase();
    const bq = batchQuery.trim().toLowerCase();
    const cq = companyQuery.trim().toLowerCase();
    const fq = fieldQuery.trim().toLowerCase();

    return alumni.filter((item) => {
      const matchesText =
        !q ||
        item.fullName.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.batchYear.toLowerCase().includes(q) ||
        item.jobTitle.toLowerCase().includes(q) ||
        item.field.toLowerCase().includes(q);

      if (!matchesText) return false;
      if (bq && !item.batchYear.toLowerCase().includes(bq)) return false;
      if (cq && !item.company.toLowerCase().includes(cq)) return false;
      if (fq && !item.field.toLowerCase().includes(fq)) return false;

      if (!sub || mode === 'All') return true;
      if (mode === 'Batch') return item.batchYear.toLowerCase().includes(sub);
      if (mode === 'Company') return item.company.toLowerCase().includes(sub);
      if (mode === 'Field') return item.field.toLowerCase().includes(sub);
      return true;
    });
  }, [alumni, query, mode, selectedValue, batchQuery, companyQuery, fieldQuery]);

  const handleChipPress = (nextMode: DirectoryFilterMode) => {
    setDirectoryFilter({
      mode: nextMode,
      selectedValue: '',
      batchQuery: '',
      companyQuery: '',
      fieldQuery: '',
    });
  };

  return (
    <View style={styles.root}>
      {/* Cosmic Header (Page 2 exact match) */}
      <CosmicBackground
        style={[styles.header, { paddingTop: Math.max(insets.top + 12, 24) }]}
      >
        <View style={styles.atomOverlay} pointerEvents="none">
          <AtomGraphic size={130} />
        </View>

        <Text style={styles.eyebrow}>{config.universityName.toUpperCase()}</Text>
        <Text style={styles.title}>Find our alumni</Text>

        <View style={styles.searchInputWrap}>
          <TextInput
            value={query}
            onChangeText={(text) => setDirectoryFilter({ query: text })}
            placeholder="Name, company or batch"
            placeholderTextColor={Colors.textPlaceholder}
            style={styles.searchInput}
            clearButtonMode="while-editing"
          />
        </View>
      </CosmicBackground>

      {/* Filter Chips Row (Page 2) */}
      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = mode === chip;
            return (
              <Pressable
                key={chip}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => handleChipPress(chip)}
              >
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{chip}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {subOptions.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.subChipsRow}
          >
            {subOptions.map((opt) => {
              const selected = selectedValue.toLowerCase() === opt.toLowerCase();
              return (
                <Pressable
                  key={opt}
                  style={[styles.subChip, selected && styles.subChipActive]}
                  onPress={() =>
                    setDirectoryFilter({ selectedValue: selected ? '' : opt })
                  }
                >
                  <Text style={[styles.subChipText, selected && styles.subChipTextActive]}>
                    {mode === 'Batch' ? `Batch ${opt}` : opt}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        )}
      </View>

      {/* Alumni List */}
      <FlatList
        data={filteredAlumni}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <AlumniDirectoryCard
            alumnus={item}
            onViewProfile={(alum) => router.push(`/alumni/${alum.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No matching alumni found</Text>
            <Text style={styles.emptySubtitle}>
              Try clearing your search or selecting a different batch or field.
            </Text>
            <Pressable style={styles.resetBtn} onPress={resetDirectoryFilter}>
              <Text style={styles.resetBtnText}>Reset filters</Text>
            </Pressable>
          </View>
        }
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
    gap: 10,
  },
  atomOverlay: {
    position: 'absolute',
    top: 4,
    right: -12,
    opacity: 0.95,
  },
  eyebrow: {
    color: Colors.goldText,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  searchInputWrap: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  searchInput: {
    fontSize: 15,
    color: Colors.textPrimary,
    padding: 0,
  },
  filtersContainer: {
    paddingTop: 14,
    paddingBottom: 6,
    gap: 8,
  },
  chipsRow: {
    paddingHorizontal: Spacing.lg,
    gap: 8,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  subChipsRow: {
    paddingHorizontal: Spacing.lg,
    gap: 8,
  },
  subChip: {
    backgroundColor: Colors.pillBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  subChipActive: {
    borderColor: Colors.primary,
    backgroundColor: '#E4DAFB',
  },
  subChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.pillText,
  },
  subChipTextActive: {
    color: Colors.primary,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 12,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.xxl,
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: 6,
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: Radius.sm,
  },
  resetBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
});
