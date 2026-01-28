'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

interface AudioPlayerProps {
    url: string;
    autoplay: boolean;
    showControls: boolean;
}

export default function AudioPlayer({ url, autoplay, showControls }: AudioPlayerProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        if (audioRef.current && autoplay) {
            audioRef.current.play().catch(() => {
                // Autoplay prevented by browser
                console.log('Autoplay prevented');
            });
        }
    }, [autoplay]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    if (!showControls) {
        return (
            <audio
                ref={audioRef}
                src={url}
                loop
                autoPlay={autoplay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-8 right-8 z-40"
        >
            <div className="glass px-4 py-3 rounded-full flex items-center gap-3 shadow-2xl">
                <button
                    onClick={togglePlay}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                    {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
                </button>

                <button
                    onClick={toggleMute}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                    {isMuted ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
                </button>

                <audio
                    ref={audioRef}
                    src={url}
                    loop
                    autoPlay={autoplay}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                />
            </div>
        </motion.div>
    );
}
