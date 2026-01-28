'use client';

import { motion } from 'framer-motion';
import type { ProfileConfig } from '@/lib/types/profile';
import ProfilePicture from './ProfilePicture';
import DisplayName from './DisplayName';
import BadgeList from './BadgeList';
import TypewriterBio from './TypewriterBio';
import SocialLinks from './SocialLinks';

interface ProfileCardProps {
    profile: ProfileConfig;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
    const cardStyle: React.CSSProperties = {
        opacity: (profile.card.opacity || 80) / 100,
        borderRadius: `${profile.card.borderRadius || 16}px`,
        boxShadow: profile.card.glowColor
            ? `0 0 ${profile.card.glowIntensity || 20}px ${profile.card.glowColor}, 0 ${profile.card.shadowDistance || 10
            }px ${profile.card.shadowSpread || 30}px ${profile.card.shadowColor || 'rgba(0, 0, 0, 0.5)'}`
            : `0 ${profile.card.shadowDistance || 10}px ${profile.card.shadowSpread || 30}px ${profile.card.shadowColor || 'rgba(0, 0, 0, 0.5)'
            }`,
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`relative w-full max-w-2xl mx-auto p-8 md:p-12 ${profile.card.glassEffect ? 'glass' : 'bg-dark-card'
                }`}
            style={cardStyle}
        >
            {/* Profile Picture */}
            <div className="flex justify-center mb-6">
                <ProfilePicture
                    src={profile.profilePicture}
                    alt={profile.displayName}
                    shape={profile.pfpShape}
                    animation={profile.pfpAnimation}
                />
            </div>

            {/* Display Name & Badges */}
            <div className="flex items-center justify-center gap-3 mb-4">
                <DisplayName
                    name={profile.displayName}
                    typography={profile.typography}
                />
                <BadgeList badges={profile.badges} />
            </div>

            {/* Bio */}
            {profile.bio && (
                <div className="mb-8 text-center">
                    {profile.typewriter.enabled ? (
                        <TypewriterBio
                            text={profile.bio}
                            speed={profile.typewriter.speed}
                            loop={profile.typewriter.loop}
                            cursor={profile.typewriter.cursor}
                        />
                    ) : (
                        <p
                            className="text-gray-300 leading-relaxed"
                            style={{ fontFamily: profile.typography.fontFamily }}
                        >
                            {profile.bio}
                        </p>
                    )}
                </div>
            )}

            {/* Social Links */}
            {profile.socials.length > 0 && (
                <div className="mt-8">
                    <SocialLinks socials={profile.socials} />
                </div>
            )}

            {/* View Counter */}
            {profile.features.viewCounter && (
                <div className="mt-8 text-center text-sm text-gray-500">
                    {profile.viewCount} {profile.viewCount === 1 ? 'view' : 'views'}
                </div>
            )}

            {/* Branding */}
            {!profile.features.removeBranding && (
                <div className="mt-6 text-center text-xs text-gray-600">
                    Powered by guns.lol
                </div>
            )}
        </motion.div>
    );
}
