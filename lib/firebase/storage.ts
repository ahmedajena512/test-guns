import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject,
    UploadResult,
} from 'firebase/storage';
import { storage, db } from './config';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { generateShortCode } from '../utils/helpers';
import type { Upload } from '../types/profile';

/**
 * Upload file to Firebase Storage
 */
export async function uploadFile(
    file: File,
    path: string,
    userId: string
): Promise<{ url: string; error?: string }> {
    try {
        const storageRef = ref(storage, path);
        const snapshot: UploadResult = await uploadBytes(storageRef, file);
        const url = await getDownloadURL(snapshot.ref);
        return { url };
    } catch (error: any) {
        return { url: '', error: error.message };
    }
}

/**
 * Upload profile picture
 */
export async function uploadProfilePicture(
    file: File,
    userId: string
): Promise<{ url: string; error?: string }> {
    const path = `profile-pictures/${userId}/${Date.now()}_${file.name}`;
    return uploadFile(file, path, userId);
}

/**
 * Upload background image
 */
export async function uploadBackgroundImage(
    file: File,
    userId: string
): Promise<{ url: string; error?: string }> {
    const path = `backgrounds/${userId}/${Date.now()}_${file.name}`;
    return uploadFile(file, path, userId);
}

/**
 * Upload background video
 */
export async function uploadBackgroundVideo(
    file: File,
    userId: string
): Promise<{ url: string; error?: string }> {
    const path = `videos/${userId}/${Date.now()}_${file.name}`;
    return uploadFile(file, path, userId);
}

/**
 * Upload audio file
 */
export async function uploadAudio(
    file: File,
    userId: string
): Promise<{ url: string; error?: string }> {
    const path = `audio/${userId}/${Date.now()}_${file.name}`;
    return uploadFile(file, path, userId);
}

/**
 * Upload custom cursor image
 */
export async function uploadCursorImage(
    file: File,
    userId: string
): Promise<{ url: string; error?: string }> {
    const path = `cursors/${userId}/${Date.now()}_${file.name}`;
    return uploadFile(file, path, userId);
}

/**
 * Upload image for image host feature
 */
export async function uploadImageHost(
    file: File,
    userId: string
): Promise<{ url: string; shortCode: string; error?: string }> {
    try {
        const shortCode = generateShortCode(6);
        const path = `uploads/${userId}/${shortCode}_${file.name}`;
        const { url, error } = await uploadFile(file, path, userId);

        if (error) {
            return { url: '', shortCode: '', error };
        }

        // Save upload record
        const uploadDoc: Omit<Upload, 'uploadedAt'> = {
            uploadId: shortCode,
            userId,
            filename: file.name,
            url,
            shortCode,
            size: file.size,
        };

        await setDoc(doc(db, 'uploads', shortCode), {
            ...uploadDoc,
            uploadedAt: serverTimestamp(),
        });

        return { url, shortCode };
    } catch (error: any) {
        return { url: '', shortCode: '', error: error.message };
    }
}

/**
 * Delete file from Storage
 */
export async function deleteFile(url: string): Promise<{ error?: string }> {
    try {
        const fileRef = ref(storage, url);
        await deleteObject(fileRef);
        return {};
    } catch (error: any) {
        return { error: error.message };
    }
}
