import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AtomGraphic } from '../../components/AtomGraphic';
import { CosmicBackground } from '../../components/CosmicBackground';
import { CardShadow, Colors, Radius, Spacing } from '../../constants/theme';
import { useAlumni } from '../../context/AlumniContext';

export default function EventsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { alumni, events, config, rsvpEventIds, toggleEventRsvp, setDirectoryFilter } = useAlumni();
  const [tabSection, setTabSection] = useState<'events' | 'batches'>('events');

  const batches = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of alumni) {
      counts.set(item.batchYear, (counts.get(item.batchYear) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [alumni]);

  const handleOpenBatch = (batch: string) => {
    setDirectoryFilter({
      query: '',
      mode: 'Batch',
      selectedValue: batch,
      batchQuery: '',
      companyQuery: '',
      fieldQuery: '',
    });
    router.push('/(tabs)/directory');
  };

  return (
    <View style={styles.root}>
      <CosmicBackground
        style={[styles.header, { paddingTop: Math.max(insets.top + 12, 24) }]}
      >
        <View style={styles.atomOverlay} pointerEvents="none">
          <AtomGraphic size={122} />
        </View>
        <Text style={styles.eyebrow}>{config.universityName.toUpperCase()}</Text>
        <Text style={styles.title}>Events & Batches</Text>
        <Text style={styles.subtitle}>
          Department colloquia, alumni reunions, and graduating batch cohorts.
        </Text>
      </CosmicBackground>

      <View style={styles.segmentWrap}>
        <Pressable
          style={[styles.segmentBtn, tabSection === 'events' && styles.segmentBtnActive]}
          onPress={() => setTabSection('events')}
        >
          <Text
            style={[styles.segmentText, tabSection === 'events' && styles.segmentTextActive]}
          >
            Upcoming events
          </Text>
        </Pressable>
        <Pressable
          style={[styles.segmentBtn, tabSection === 'batches' && styles.segmentBtnActive]}
          onPress={() => setTabSection('batches')}
        >
          <Text
            style={[styles.segmentText, tabSection === 'batches' && styles.segmentTextActive]}
          >
            Batches ({batches.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {tabSection === 'events' ? (
          events.map((evt) => {
            const going = rsvpEventIds.includes(evt.id);
            return (
              <View key={evt.id} style={[styles.card, CardShadow]}>
                <View style={styles.eventHeader}>
                  <View style={styles.categoryPill}>
                    <Text style={styles.categoryText}>{evt.category}</Text>
                  </View>
                  <Text style={styles.batchTag}>{evt.batchTag}</Text>
                </View>

                <Text style={styles.eventTitle}>{evt.title}</Text>
                <Text style={styles.eventDesc}>{evt.description}</Text>

                <View style={styles.metaList}>
                  <View style={styles.metaRow}>
                    <Ionicons name="calendar-outline" size={15} color={Colors.primary} />
                    <Text style={styles.metaText}>
                      {evt.date} · {evt.time}
                    </Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Ionicons name="location-outline" size={15} color={Colors.primary} />
                    <Text style={styles.metaText}>{evt.location}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Ionicons name="mic-outline" size={15} color={Colors.primary} />
                    <Text style={styles.metaText}>{evt.speaker}</Text>
                  </View>
                </View>

                <Pressable
                  style={[styles.rsvpBtn, going && styles.rsvpBtnActive]}
                  onPress={() => toggleEventRsvp(evt.id)}
                >
                  <Ionicons
                    name={going ? 'checkmark-circle' : 'add-circle-outline'}
                    size={17}
                    color={going ? Colors.primary : '#FFFFFF'}
                  />
                  <Text style={[styles.rsvpText, going && styles.rsvpTextActive]}>
                    {going ? 'Registered (Tap to cancel)' : 'Register interest'}
                  </Text>
                </Pressable>
              </View>
            );
          })
        ) : (
          <View style={styles.batchGrid}>
            {batches.map(([year, count]) => (
              <Pressable
                key={year}
                style={({ pressed }) => [
                  styles.batchCard,
                  CardShadow,
                  pressed && { opacity: 0.92 },
                ]}
                onPress={() => handleOpenBatch(year)}
              >
                <View style={styles.batchCircle}>
                  <Text style={styles.batchCircleText}>{year.slice(-2)}</Text>
                </View>
                <View style={styles.batchInfo}>
                  <Text style={styles.batchTitle}>Batch {year}</Text>
                  <Text style={styles.batchCount}>
                    {count} verified {count === 1 ? 'alumnus' : 'alumni'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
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
    gap: 6,
  },
  atomOverlay: {
    position: 'absolute',
    top: 4,
    right: -14,
    opacity: 0.9,
  },
  eyebrow: {
    color: Colors.goldText,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
  },
  subtitle: {
    color: Colors.textOnDarkMuted,
    fontSize: 13.5,
    lineHeight: 19,
    maxWidth: '82%',
  },
  segmentWrap: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    marginTop: 14,
    marginBottom: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: Radius.full,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: Colors.primary,
  },
  segmentText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
    paddingBottom: 28,
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    gap: 10,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryPill: {
    backgroundColor: Colors.pillBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  batchTag: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  eventTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  eventDesc: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  metaList: {
    gap: 6,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  rsvpBtn: {
    marginTop: 4,
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  rsvpBtnActive: {
    backgroundColor: Colors.pillBg,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  rsvpText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
  },
  rsvpTextActive: {
    color: Colors.primary,
  },
  batchGrid: {
    gap: 10,
  },
  batchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  batchCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.monogramBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  batchCircleText: {
    color: Colors.monogramText,
    fontWeight: '800',
    fontSize: 15,
  },
  batchInfo: {
    flex: 1,
    gap: 2,
  },
  batchTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  batchCount: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
