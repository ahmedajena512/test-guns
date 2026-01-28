'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypewriterBioProps {
    text: string;
    speed: number; // milliseconds per character
    loop: boolean;
    cursor: '|' | '_';
}

export default function TypewriterBio({ text, speed, loop, cursor }: TypewriterBioProps) {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (!loop && currentIndex === text.length) {
            return;
        }

        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    if (currentIndex < text.length) {
                        setDisplayText(text.substring(0, currentIndex + 1));
                        setCurrentIndex(currentIndex + 1);
                    } else if (loop) {
                        // Pause before deleting
                        setTimeout(() => setIsDeleting(true), 1000);
                    }
                } else {
                    if (currentIndex > 0) {
                        setDisplayText(text.substring(0, currentIndex - 1));
                        setCurrentIndex(currentIndex - 1);
                    } else {
                        setIsDeleting(false);
                    }
                }
            },
            isDeleting ? speed / 2 : speed
        );

        return () => clearTimeout(timeout);
    }, [currentIndex, isDeleting, text, speed, loop]);

    return (
        <div className="text-gray-300 text-center leading-relaxed font-mono">
            {displayText}
            <motion.span
                className="inline-block ml-1"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
            >
                {cursor}
            </motion.span>
        </div>
    );
}
