import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updateProfile,
    User,
} from 'firebase/auth';
import {
    doc,
    setDoc,
    getDoc,
    getDocs,
    collection,
    query,
    where,
    serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './config';
import type { User as AppUser, ProfileConfig } from '../types/profile';

/**
 * Check if username is available
 */
export async function isUsernameAvailable(username: string): Promise<boolean> {
    const usernameQuery = query(
        collection(db, 'users'),
        where('username', '==', username.toLowerCase())
    );
    const snapshot = await getDocs(usernameQuery);
    return snapshot.empty;
}

/**
 * Create default profile configuration
 */
function createDefaultProfile(userId: string, username: string): ProfileConfig {
    return {
        userId,
        overlay: {
            enabled: true,
            text: 'Click to Enter',
            background: 'blur',
            opacity: 50,
        },
        displayName: username,
        bio: '',
        profilePicture: '',
        pfpShape: 'circle',
        badges: [],
        typewriter: {
            enabled: false,
            speed: 50,
            loop: false,
            cursor: '|',
        },
        card: {
            opacity: 80,
            borderRadius: 16,
            glassEffect: true,
        },
        background: {
            type: 'solid',
            color: '#0a0a0a',
            filters: {
                blur: 0,
                grayscale: 0,
                brightness: 100,
                vignette: false,
            },
        },
        typography: {
            fontFamily: 'Inter',
            nameColor: '#ffffff',
        },
        socials: [],
        discord: {
            enabled: false,
            showStatus: false,
            showRichPresence: false,
        },
        audio: {
            enabled: false,
            autoplay: false,
            showControls: true,
        },
        effects: {
            crt: false,
            scanlines: false,
            noise: false,
            vignette: false,
            lightning: false,
        },
        cursor: {
            enabled: false,
        },
        metadata: {
            title: `${username}'s Profile`,
            description: `Check out ${username}'s profile`,
            themeColor: '#0a0a0a',
        },
        features: {
            passwordProtected: false,
            viewCounter: true,
            viewCount: 0,
            multiPage: false,
            removeBranding: false,
        },
        viewCount: 0,
        lastUpdated: new Date(),
    };
}

/**
 * Register a new user
 */
export async function registerUser(
    email: string,
    password: string,
    username: string
): Promise<{ user: User; error?: string }> {
    try {
        // Check username availability
        const isAvailable = await isUsernameAvailable(username);
        if (!isAvailable) {
            throw new Error('Username is already taken');
        }

        // Create auth user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update display name
        await updateProfile(user, { displayName: username });

        // Create user document
        const userDoc: AppUser = {
            uid: user.uid,
            email: email,
            username: username.toLowerCase(),
            isPremium: false,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        await setDoc(doc(db, 'users', user.uid), {
            ...userDoc,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });

        // Create default profile
        const defaultProfile = createDefaultProfile(user.uid, username);
        await setDoc(doc(db, 'profiles', username.toLowerCase()), {
            ...defaultProfile,
            lastUpdated: serverTimestamp(),
        });

        return { user };
    } catch (error: any) {
        return { user: null as any, error: error.message };
    }
}

/**
 * Login user
 */
export async function loginUser(
    email: string,
    password: string
): Promise<{ user: User | null; error?: string }> {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { user: userCredential.user };
    } catch (error: any) {
        let errorMessage = 'Failed to login';
        if (error.code === 'auth/user-not-found') {
            errorMessage = 'No account found with this email';
        } else if (error.code === 'auth/wrong-password') {
            errorMessage = 'Incorrect password';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email address';
        }
        return { user: null, error: errorMessage };
    }
}

/**
 * Logout user
 */
export async function logoutUser(): Promise<void> {
    await signOut(auth);
}

/**
 * Send password reset email
 */
export async function resetPassword(email: string): Promise<{ error?: string }> {
    try {
        await sendPasswordResetEmail(auth, email);
        return {};
    } catch (error: any) {
        return { error: error.message };
    }
}

/**
 * Get user data from Firestore
 */
export async function getUserData(uid: string): Promise<AppUser | null> {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            return userDoc.data() as AppUser;
        }
        return null;
    } catch (error) {
        console.error('Error fetching user data:', error);
        return null;
    }
}

/**
 * Get username from UID
 */
export async function getUsernameFromUid(uid: string): Promise<string | null> {
    const userData = await getUserData(uid);
    return userData?.username || null;
}
