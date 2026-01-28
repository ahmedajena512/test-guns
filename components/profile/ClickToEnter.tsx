'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { OverlayConfig } from '@/lib/types/profile';

interface ClickToEnterProps {
    config: OverlayConfig;
    onEnter: () => void;
}

export default function ClickToEnter({ config, onEnter }: ClickToEnterProps) {
    const [isExiting, setIsExiting] = useState(false);

    if (!config.enabled) {
        return null;
    }

    const handleClick = () => {
        setIsExiting(true);
        setTimeout(() => {
            onEnter();
        }, 600); // Match animation duration
    };

    const getBackgroundStyle = () => {
        switch (config.background) {
            case 'solid':
                return {
                    backgroundColor: config.bgColor || '#000000',
                };
            case 'blur':
                return {
                    backgroundImage: config.bgImage ? `url(${config.bgImage})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backdropFilter: 'blur(20px)',
                };
            case 'blackout':
                return {
                    backgroundColor: `rgba(0, 0, 0, ${(config.opacity || 50) / 100})`,
                };
            default:
                return { backgroundColor: '#000000' };
        }
    };

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    onClick={handleClick}
                    style={getBackgroundStyle()}
                    className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center"
                    >
                        <motion.p
                            className="text-white text-2xl md:text-4xl font-light tracking-wider"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            {config.text || 'Click to Enter'}
                        </motion.p>
                        <motion.div
                            className="mt-4 text-gray-400 text-sm"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            Click anywhere to continue
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
