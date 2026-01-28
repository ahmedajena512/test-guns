'use client';

import { create } from 'zustand';
import type { ProfileConfig } from '../types/profile';
import { updateProfile as updateProfileFirestore } from '../firebase/firestore';

interface ProfileStore {
    profile: ProfileConfig | null;
    originalProfile: ProfileConfig | null;
    hasUnsavedChanges: boolean;

    // Actions
    setProfile: (profile: ProfileConfig) => void;
    updateField: (field: keyof ProfileConfig, value: any) => void;
    updateNestedField: (path: string, value: any) => void;
    saveProfile: (username: string) => Promise<{ error?: string }>;
    resetChanges: () => void;
    markAsSaved: () => void;
}

export const useProfileStore = create<ProfileStore>((set, get) => ({
    profile: null,
    originalProfile: null,
    hasUnsavedChanges: false,

    setProfile: (profile) => {
        set({
            profile,
            originalProfile: JSON.parse(JSON.stringify(profile)),
            hasUnsavedChanges: false,
        });
    },

    updateField: (field, value) => {
        set((state) => ({
            profile: state.profile ? { ...state.profile, [field]: value } : null,
            hasUnsavedChanges: true,
        }));
    },

    updateNestedField: (path, value) => {
        set((state) => {
            if (!state.profile) return state;

            const profile = JSON.parse(JSON.stringify(state.profile));
            const keys = path.split('.');
            let current: any = profile;

            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }

            current[keys[keys.length - 1]] = value;

            return {
                profile,
                hasUnsavedChanges: true,
            };
        });
    },

    saveProfile: async (username) => {
        const { profile } = get();
        if (!profile) {
            return { error: 'No profile to save' };
        }

        const result = await updateProfileFirestore(username, profile);

        if (!result.error) {
            set({
                originalProfile: JSON.parse(JSON.stringify(profile)),
                hasUnsavedChanges: false,
            });
        }

        return result;
    },

    resetChanges: () => {
        const { originalProfile } = get();
        if (originalProfile) {
            set({
                profile: JSON.parse(JSON.stringify(originalProfile)),
                hasUnsavedChanges: false,
            });
        }
    },

    markAsSaved: () => {
        set((state) => ({
            originalProfile: state.profile ? JSON.parse(JSON.stringify(state.profile)) : null,
            hasUnsavedChanges: false,
        }));
    },
}));
