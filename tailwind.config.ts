import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: 'class',
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Dark theme colors
                dark: {
                    bg: '#0a0a0a',
                    card: '#111111',
                    border: '#1a1a1a',
                    text: '#e5e5e5',
                    muted: '#999999',
                },
                // Neon colors for effects
                neon: {
                    blue: '#00f0ff',
                    pink: '#ff006e',
                    purple: '#9d4edd',
                    green: '#00ff41',
                    yellow: '#ffea00',
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            animation: {
                'spin-slow': 'spin 8s linear infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'shake': 'shake 0.5s ease-in-out',
                'typewriter': 'typewriter 3s steps(40) 1s 1 normal both',
                'cursor-blink': 'cursor-blink 1s infinite',
            },
            keyframes: {
                'pulse-glow': {
                    '0%, 100%': {
                        boxShadow: '0 0 5px currentColor, 0 0 10px currentColor'
                    },
                    '50%': {
                        boxShadow: '0 0 20px currentColor, 0 0 30px currentColor, 0 0 40px currentColor'
                    },
                },
                'shake': {
                    '0%, 100%': { transform: 'translateX(0)' },
                    '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px) rotate(-1deg)' },
                    '20%, 40%, 60%, 80%': { transform: 'translateX(5px) rotate(1deg)' },
                },
                'typewriter': {
                    'to': { left: '100%' },
                },
                'cursor-blink': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
};

export default config;
