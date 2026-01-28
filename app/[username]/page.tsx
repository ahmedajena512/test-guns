'use client';

import { useEffect, useState } from 'react';
import { getProfile, incrementViewCount } from '@/lib/firebase/firestore';
import BackgroundManager from '@/components/effects/BackgroundManager';
import ClickToEnter from '@/components/profile/ClickToEnter';
import ProfileCard from '@/components/profile/ProfileCard';
import AudioPlayer from '@/components/media/AudioPlayer';
import type { ProfileConfig } from '@/lib/types/profile';

export default function ProfilePage({ params }: { params: { username: string } }) {
    const [profile, setProfile] = useState<ProfileConfig | null>(null);
    const [showOverlay, setShowOverlay] = useState(true);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadProfile() {
            try {
                const profileData = await getProfile(params.username);

                if (!profileData) {
                    setError('Profile not found');
                    setLoading(false);
                    return;
                }

                setProfile(profileData);
                setShowOverlay(profileData.overlay.enabled);
                setLoading(false);

                // Increment view count
                await incrementViewCount(params.username);
            } catch (err) {
                setError('Failed to load profile');
                setLoading(false);
            }
        }

        loadProfile();
    }, [params.username]);

    const handleEnter = () => {
        setShowOverlay(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark-bg">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark-bg">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">404</h1>
                    <p className="text-gray-400">{error || 'Profile not found'}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            {/* Background */}
            <BackgroundManager config={profile.background} />

            {/* Click to Enter Overlay */}
            {showOverlay && (
                <ClickToEnter config={profile.overlay} onEnter={handleEnter} />
            )}

            {/* Profile Content */}
            {!showOverlay && (
                <>
                    <ProfileCard profile={profile} />

                    {/* Audio Player */}
                    {profile.audio.enabled && profile.audio.url && (
                        <AudioPlayer
                            url={profile.audio.url}
                            autoplay={profile.audio.autoplay && !showOverlay}
                            showControls={profile.audio.showControls}
                        />
                    )}
                </>
            )}
        </div>
    );
}
