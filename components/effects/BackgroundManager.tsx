'use client';

import type { BackgroundConfig } from '@/lib/types/profile';

interface BackgroundManagerProps {
    config: BackgroundConfig;
}

export default function BackgroundManager({ config }: BackgroundManagerProps) {
    const getBackgroundStyle = (): React.CSSProperties => {
        const baseStyle: React.CSSProperties = {
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
        };

        switch (config.type) {
            case 'solid':
                return {
                    ...baseStyle,
                    backgroundColor: config.color || '#0a0a0a',
                };

            case 'gradient':
                if (!config.gradient) return baseStyle;

                const colors = config.gradient.colors.join(', ');
                const gradient =
                    config.gradient.type === 'linear'
                        ? `linear-gradient(${config.gradient.angle || 0}deg, ${colors})`
                        : `radial-gradient(circle, ${colors})`;

                return {
                    ...baseStyle,
                    background: gradient,
                };

            case 'image':
                return {
                    ...baseStyle,
                    backgroundImage: config.imageUrl ? `url(${config.imageUrl})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                };

            case 'video':
                return baseStyle;

            default:
                return baseStyle;
        }
    };

    const getFilterStyle = (): string => {
        const filters: string[] = [];

        if (config.filters.blur > 0) {
            filters.push(`blur(${config.filters.blur}px)`);
        }

        if (config.filters.grayscale > 0) {
            filters.push(`grayscale(${config.filters.grayscale}%)`);
        }

        if (config.filters.brightness !== 100) {
            filters.push(`brightness(${config.filters.brightness}%)`);
        }

        return filters.join(' ');
    };

    return (
        <>
            {/* Main Background */}
            {config.type === 'video' && config.videoUrl ? (
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        ...getBackgroundStyle(),
                        objectFit: 'cover',
                        filter: getFilterStyle(),
                    }}
                >
                    <source src={config.videoUrl} type="video/mp4" />
                </video>
            ) : (
                <div
                    style={{
                        ...getBackgroundStyle(),
                        filter: getFilterStyle(),
                    }}
                />
            )}

            {/* Vignette Overlay */}
            {config.filters.vignette && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: -1,
                        background:
                            'radial-gradient(circle, transparent 20%, rgba(0, 0, 0, 0.6) 80%, rgba(0, 0, 0, 0.9) 100%)',
                        pointerEvents: 'none',
                    }}
                />
            )}
        </>
    );
}
