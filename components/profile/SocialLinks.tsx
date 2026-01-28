'use client';

import { motion } from 'framer-motion';
import {
    FaDiscord,
    FaTwitter,
    FaInstagram,
    FaTiktok,
    FaYoutube,
    FaTwitch,
    FaSteam,
    FaSpotify,
    FaGithub,
    FaTelegram,
} from 'react-icons/fa';
import { SiRoblox } from 'react-icons/si';
import type { SocialLink } from '@/lib/types/profile';

interface SocialLinksProps {
    socials: SocialLink[];
}

const socialIcons: Record<string, any> = {
    discord: FaDiscord,
    twitter: FaTwitter,
    x: FaTwitter,
    instagram: FaInstagram,
    tiktok: FaTiktok,
    youtube: FaYoutube,
    twitch: FaTwitch,
    steam: FaSteam,
    roblox: SiRoblox,
    spotify: FaSpotify,
    github: FaGithub,
    telegram: FaTelegram,
};

export default function SocialLinks({ socials }: SocialLinksProps) {
    const getHoverAnimation = (effect: string) => {
        switch (effect) {
            case 'scale':
                return { scale: 1.2 };
            case 'shake':
                return { rotate: [0, -5, 5, -5, 5, 0], transition: { duration: 0.5 } };
            case 'glow':
                return { filter: 'drop-shadow(0 0 10px currentColor)' };
            default:
                return { scale: 1.1 };
        }
    };

    return (
        <div className="flex flex-wrap justify-center gap-4">
            {socials.map((social, index) => {
                const Icon = socialIcons[social.platform.toLowerCase()];
                if (!Icon) return null;

                return (
                    <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        whileHover={getHoverAnimation(social.hoverEffect)}
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white text-xl transition-colors"
                    >
                        <Icon />
                    </motion.a>
                );
            })}
        </div>
    );
}
