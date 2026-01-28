import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    increment,
    serverTimestamp,
    collection,
    query,
    where,
    getDocs,
} from 'firebase/firestore';
import { db } from './config';
import type { ProfileConfig } from '../types/profile';

/**
 * Get profile by username
 */
export async function getProfile(username: string): Promise<ProfileConfig | null> {
    try {
        const profileDoc = await getDoc(doc(db, 'profiles', username.toLowerCase()));
        if (profileDoc.exists()) {
            const data = profileDoc.data();
            return {
                ...data,
                lastUpdated: data.lastUpdated?.toDate() || new Date(),
            } as ProfileConfig;
        }
        return null;
    } catch (error) {
        console.error('Error fetching profile:', error);
        return null;
    }
}

/**
 * Update profile
 */
export async function updateProfile(
    username: string,
    updates: Partial<ProfileConfig>
): Promise<{ error?: string }> {
    try {
        await updateDoc(doc(db, 'profiles', username.toLowerCase()), {
            ...updates,
            lastUpdated: serverTimestamp(),
        });
        return {};
    } catch (error: any) {
        return { error: error.message };
    }
}

/**
 * Increment view count
 */
export async function incrementViewCount(username: string): Promise<void> {
    try {
        const profileRef = doc(db, 'profiles', username.toLowerCase());
        await updateDoc(profileRef, {
            viewCount: increment(1),
            'features.viewCount': increment(1),
        });
    } catch (error) {
        console.error('Error incrementing view count:', error);
    }
}

/**
 * Check if profile exists
 */
export async function profileExists(username: string): Promise<boolean> {
    const profile = await getProfile(username);
    return profile !== null;
}

/**
 * Get profile by user ID
 */
export async function getProfileByUserId(userId: string): Promise<{
    profile: ProfileConfig | null;
    username: string | null;
}> {
    try {
        const profilesQuery = query(
            collection(db, 'profiles'),
            where('userId', '==', userId)
        );
        const snapshot = await getDocs(profilesQuery);

        if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            const data = doc.data();
            return {
                profile: {
                    ...data,
                    lastUpdated: data.lastUpdated?.toDate() || new Date(),
                } as ProfileConfig,
                username: doc.id,
            };
        }
        return { profile: null, username: null };
    } catch (error) {
        console.error('Error fetching profile by user ID:', error);
        return { profile: null, username: null };
    }
}

/**
 * Verify password for password-protected profiles
 */
export async function verifyProfilePassword(
    username: string,
    password: string
): Promise<boolean> {
    const profile = await getProfile(username);
    if (!profile || !profile.features.passwordProtected) {
        return true;
    }

    // Simple comparison - in production, use proper hashing
    return profile.features.password === password;
}
