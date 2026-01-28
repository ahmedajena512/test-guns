'use client';

import { useState, useEffect } from 'react';
import { getProfile } from '../firebase/firestore';
import type { ProfileConfig } from '../types/profile';

/**
 * Hook to fetch and manage profile data
 */
export function useProfile(username: string | null) {
    const [profile, setProfile] = useState<ProfileConfig | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!username) {
            setLoading(false);
            return;
        }

        async function fetchProfile() {
            if (!username) return;

            setLoading(true);
            setError(null);

            try {
                const profileData = await getProfile(username);
                if (profileData) {
                    setProfile(profileData);
                } else {
                    setError('Profile not found');
                }
            } catch (err) {
                setError('Failed to load profile');
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, [username]);

    const refresh = async () => {
        if (!username) return;

        setLoading(true);
        try {
            const profileData = await getProfile(username);
            setProfile(profileData);
        } catch (err) {
            setError('Failed to refresh profile');
        } finally {
            setLoading(false);
        }
    };

    return { profile, loading, error, refresh };
}
