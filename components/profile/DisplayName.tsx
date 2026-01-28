'use client';

import { motion } from 'framer-motion';
import type { Typography } from '@/lib/types/profile';

interface DisplayNameProps {
    name: string;
    typography: Typography;
}

export default function DisplayName({ name, typography }: DisplayNameProps) {
    const getTextStyle = (): React.CSSProperties => {
        const style: React.CSSProperties = {
            fontFamily: typography.fontFamily || 'Inter',
        };

        if (typography.nameGradient && typography.nameGradient.length > 1) {
            const gradient = `linear-gradient(90deg, ${typography.nameGradient.join(', ')})`;
            return {
                ...style,
                background: gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
            };
        } else {
            style.color = typography.nameColor || '#ffffff';
        }

        if (typography.textShadow) {
            const { x, y, blur, color } = typography.textShadow;
            style.textShadow = `${x}px ${y}px ${blur}px ${color}`;
        }

        return style;
    };

    return (
        <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl font-bold"
            style={getTextStyle()}
        >
            {name}
        </motion.h1>
    );
}
