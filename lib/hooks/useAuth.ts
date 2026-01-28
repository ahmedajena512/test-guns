'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getUserData } from '../firebase/auth';
import type { User as AppUser } from '../types/profile';

interface AuthState {
    user: User | null;
    userData: AppUser | null;
    loading: boolean;
}

/**
 * Hook to manage authentication state
 */
export function useAuth() {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        userData: null,
        loading: true,
    });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                const userData = await getUserData(user.uid);
                setAuthState({
                    user,
                    userData,
                    loading: false,
                });
            } else {
                setAuthState({
                    user: null,
                    userData: null,
                    loading: false,
                });
            }
        });

        return () => unsubscribe();
    }, []);

    return authState;
}

/**
 * Hook to check if user is premium
 */
export function usePremium() {
    const { userData } = useAuth();
    return userData?.isPremium || false;
}

/**
 * Hook to check if feature is premium-only
 */
export function useFeatureGate(featureName: string): {
    isUnlocked: boolean;
    isPremiumFeature: boolean;
} {
    const isPremium = usePremium();

    const premiumFeatures = [
        'videoBackground',
        'customFont',
        'typewriter',
        'crtEffect',
        'noise',
        'lightning',
        'customCursor',
        'cursorTrail',
        'customFavicon',
        'multiPage',
        'removeBranding',
    ];

    const isPremiumFeature = premiumFeatures.includes(featureName);
    const isUnlocked = !isPremiumFeature || isPremium;

    return { isUnlocked, isPremiumFeature };
}
