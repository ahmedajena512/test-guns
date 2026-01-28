'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface BadgeListProps {
    badges: string[];
}

const badgeInfo: Record<string, { name: string; icon: string; color: string }> = {
    premium: { name: 'Premium', icon: '👑', color: '#FFD700' },
    verified: { name: 'Verified', icon: '✓', color: '#00f0ff' },
    og: { name: 'OG', icon: '🎖️', color: '#ff006e' },
    booster: { name: 'Booster', icon: '🚀', color: '#9d4edd' },
    bughunter: { name: 'Bug Hunter', icon: '🐛', color: '#00ff41' },
    contributor: { name: 'Contributor', icon: '🤝', color: '#ffea00' },
    staff: { name: 'Staff', icon: '⚡', color: '#ff006e' },
    partner: { name: 'Partner', icon: '🤝', color: '#00f0ff' },
};

export default function BadgeList({ badges }: BadgeListProps) {
    if (!badges || badges.length === 0) return null;

    return (
        <div className="flex gap-2">
            {badges.map((badgeKey, index) => {
                const badge = badgeInfo[badgeKey.toLowerCase()];
                if (!badge) return null;

                return (
                    <motion.div
                        key={badgeKey}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.4 + index * 0.1, type: 'spring' }}
                        className="relative group"
                    >
                        <div
                            className="w-6 h-6 flex items-center justify-center rounded-full bg-dark-card border-2"
                            style={{ borderColor: badge.color }}
                            title={badge.name}
                        >
                            <span className="text-sm">{badge.icon}</span>
                        </div>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {badge.name}
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
