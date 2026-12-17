import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_CONFIG, INITIAL_ALUMNI, INITIAL_EVENTS } from '../data/initialData';
import {
  Alumnus,
  DepartmentConfig,
  DepartmentEvent,
  DirectoryFilterState,
} from '../types/alumni';

const STORAGE_KEYS = {
  ALUMNI: '@physics_alumni_records_v1',
  CONFIG: '@physics_alumni_config_v1',
  HOD_SESSION: '@physics_alumni_hod_session_v1',
  RSVPS: '@physics_alumni_rsvps_v1',
};

const EMPTY_FILTER: DirectoryFilterState = {
  query: '',
  mode: 'All',
  selectedValue: '',
  batchQuery: '',
  companyQuery: '',
  fieldQuery: '',
};

interface AlumniContextValue {
  alumni: Alumnus[];
  events: DepartmentEvent[];
  config: DepartmentConfig;
  isHodLoggedIn: boolean;
  isLoading: boolean;
  rsvpEventIds: string[];
  directoryFilter: DirectoryFilterState;
  setDirectoryFilter: (partial: Partial<DirectoryFilterState>) => void;
  resetDirectoryFilter: () => void;
  addAlumnus: (item: Omit<Alumnus, 'id'>) => Promise<Alumnus>;
  updateAlumnus: (id: string, updates: Omit<Alumnus, 'id'>) => Promise<void>;
  removeAlumnus: (id: string) => Promise<void>;
  loginHod: (passcode: string, hodName?: string) => boolean;
  logoutHod: () => void;
  updateConfig: (next: Partial<DepartmentConfig>) => Promise<void>;
  toggleEventRsvp: (eventId: string) => Promise<void>;
  resetDemoData: () => Promise<void>;
}

const AlumniContext = createContext<AlumniContextValue | undefined>(undefined);

export function AlumniProvider({ children }: { children: React.ReactNode }) {
  const [alumni, setAlumni] = useState<Alumnus[]>(INITIAL_ALUMNI);
  const [events] = useState<DepartmentEvent[]>(INITIAL_EVENTS);
  const [config, setConfig] = useState<DepartmentConfig>(DEFAULT_CONFIG);
  const [isHodLoggedIn, setIsHodLoggedIn] = useState(false);
  const [rsvpEventIds, setRsvpEventIds] = useState<string[]>([]);
  const [directoryFilter, setDirectoryFilterState] =
    useState<DirectoryFilterState>(EMPTY_FILTER);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      try {
        const [storedAlumni, storedConfig, storedSession, storedRsvps] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.ALUMNI),
          AsyncStorage.getItem(STORAGE_KEYS.CONFIG),
          AsyncStorage.getItem(STORAGE_KEYS.HOD_SESSION),
          AsyncStorage.getItem(STORAGE_KEYS.RSVPS),
        ]);

        if (!mounted) return;
        if (storedAlumni) {
          const parsed = JSON.parse(storedAlumni) as Alumnus[];
          if (Array.isArray(parsed) && parsed.length > 0) setAlumni(parsed);
        }
        if (storedConfig) {
          setConfig({ ...DEFAULT_CONFIG, ...(JSON.parse(storedConfig) as Partial<DepartmentConfig>) });
        }
        if (storedSession === 'true') {
          setIsHodLoggedIn(true);
        }
        if (storedRsvps) {
          setRsvpEventIds(JSON.parse(storedRsvps) as string[]);
        }
      } catch {
        // Fallback to initial data silently if storage read fails
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  const persistAlumni = useCallback(async (next: Alumnus[]) => {
    setAlumni(next);
    await AsyncStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(next));
  }, []);

  const addAlumnus = useCallback(
    async (item: Omit<Alumnus, 'id'>): Promise<Alumnus> => {
      const created: Alumnus = {
        ...item,
        id: `alum-${Date.now()}`,
      };
      const next = [created, ...alumni];
      await persistAlumni(next);
      return created;
    },
    [alumni, persistAlumni]
  );

  const updateAlumnus = useCallback(
    async (id: string, updates: Omit<Alumnus, 'id'>): Promise<void> => {
      const next = alumni.map((item) => (item.id === id ? { ...updates, id } : item));
      await persistAlumni(next);
    },
    [alumni, persistAlumni]
  );

  const removeAlumnus = useCallback(
    async (id: string): Promise<void> => {
      const next = alumni.filter((item) => item.id !== id);
      await persistAlumni(next);
    },
    [alumni, persistAlumni]
  );

  const loginHod = useCallback(
    (passcode: string, hodName?: string): boolean => {
      const valid = passcode.trim().toUpperCase() === config.hodPasscode.toUpperCase();
      if (!valid) return false;
      setIsHodLoggedIn(true);
      AsyncStorage.setItem(STORAGE_KEYS.HOD_SESSION, 'true').catch(() => {});
      if (hodName && hodName.trim()) {
        const nextConfig = { ...config, hodName: hodName.trim() };
        setConfig(nextConfig);
        AsyncStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(nextConfig)).catch(() => {});
      }
      return true;
    },
    [config]
  );

  const logoutHod = useCallback(() => {
    setIsHodLoggedIn(false);
    AsyncStorage.setItem(STORAGE_KEYS.HOD_SESSION, 'false').catch(() => {});
  }, []);

  const updateConfig = useCallback(
    async (nextPartial: Partial<DepartmentConfig>) => {
      const next = { ...config, ...nextPartial };
      setConfig(next);
      await AsyncStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(next));
    },
    [config]
  );

  const toggleEventRsvp = useCallback(
    async (eventId: string) => {
      const exists = rsvpEventIds.includes(eventId);
      const next = exists
        ? rsvpEventIds.filter((id) => id !== eventId)
        : [...rsvpEventIds, eventId];
      setRsvpEventIds(next);
      await AsyncStorage.setItem(STORAGE_KEYS.RSVPS, JSON.stringify(next));
    },
    [rsvpEventIds]
  );

  const setDirectoryFilter = useCallback((partial: Partial<DirectoryFilterState>) => {
    setDirectoryFilterState((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetDirectoryFilter = useCallback(() => {
    setDirectoryFilterState(EMPTY_FILTER);
  }, []);

  const resetDemoData = useCallback(async () => {
    await persistAlumni(INITIAL_ALUMNI);
  }, [persistAlumni]);

  return (
    <AlumniContext.Provider
      value={{
        alumni,
        events,
        config,
        isHodLoggedIn,
        isLoading,
        rsvpEventIds,
        directoryFilter,
        setDirectoryFilter,
        resetDirectoryFilter,
        addAlumnus,
        updateAlumnus,
        removeAlumnus,
        loginHod,
        logoutHod,
        updateConfig,
        toggleEventRsvp,
        resetDemoData,
      }}
    >
      {children}
    </AlumniContext.Provider>
  );
}

export function useAlumni(): AlumniContextValue {
  const ctx = useContext(AlumniContext);
  if (!ctx) {
    throw new Error('useAlumni must be used inside AlumniProvider');
  }
  return ctx;
}
