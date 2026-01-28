'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProfilePictureProps {
    src: string;
    alt: string;
    shape: 'circle' | 'square' | 'rounded';
    animation?: 'spin';
}

export default function ProfilePicture({ src, alt, shape, animation }: ProfilePictureProps) {
    const shapeClasses = {
        circle: 'rounded-full',
        square: 'rounded-none',
        rounded: 'rounded-2xl',
    };

    const animationClass = animation === 'spin' ? 'animate-spin-slow' : '';

    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className={`${shapeClasses[shape]} overflow-hidden border-4 border-white/10 ${animationClass}`}
        >
            {src ? (
                <Image
                    src={src}
                    alt={alt}
                    width={128}
                    height={128}
                    className="w-32 h-32 object-cover"
                />
            ) : (
                <div className="w-32 h-32 bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">
                        {alt.charAt(0).toUpperCase()}
                    </span>
                </div>
            )}
        </motion.div>
    );
}
