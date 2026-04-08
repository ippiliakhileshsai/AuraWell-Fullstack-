import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePreferenceStore = create(
  persist(
    (set, get) => ({
      selectedPreferences: [],

      togglePreference: (id) => {
        const current = get().selectedPreferences;
        const next = current.includes(id)
          ? current.filter((p) => p !== id)
          : [...current, id];
        set({ selectedPreferences: next });
      },

      clearPreferences: () => set({ selectedPreferences: [] }),

      hasPreference: (id) => get().selectedPreferences.includes(id),
    }),
    {
      name: 'aurawell-preferences',
    }
  )
);
