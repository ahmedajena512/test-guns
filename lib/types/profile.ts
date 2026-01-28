// Type definitions for the profile system

export interface User {
    uid: string;
    email: string;
    username: string;
    isPremium: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface OverlayConfig {
    enabled: boolean;
    text: string;
    background: 'solid' | 'blur' | 'blackout';
    bgColor?: string;
    bgImage?: string;
    opacity?: number;
}

export interface TypewriterConfig {
    enabled: boolean;
    speed: number;
    loop: boolean;
    cursor: '|' | '_';
}

export interface CardStyle {
    opacity: number; // 0-100
    borderRadius: number; // 0-50
    glassEffect: boolean;
    glowColor?: string;
    glowIntensity?: number;
    shadowSpread?: number;
    shadowDistance?: number;
    shadowColor?: string;
}

export interface GradientConfig {
    type: 'linear' | 'radial';
    angle?: number;
    colors: string[];
}

export interface BackgroundFilters {
    blur: number;
    grayscale: number;
    brightness: number;
    vignette: boolean;
}

export interface BackgroundConfig {
    type: 'solid' | 'gradient' | 'image' | 'video';
    color?: string;
    gradient?: GradientConfig;
    imageUrl?: string;
    videoUrl?: string;
    filters: BackgroundFilters;
}

export interface TextShadow {
    x: number;
    y: number;
    blur: number;
    color: string;
}

export interface Typography {
    fontFamily: string;
    customFontUrl?: string;
    nameColor: string;
    nameGradient?: string[];
    textShadow?: TextShadow;
}

export interface SocialLink {
    platform: string;
    url: string;
    hoverEffect: 'scale' | 'shake' | 'glow';
}

export interface DiscordConfig {
    enabled: boolean;
    userId?: string;
    showStatus: boolean;
    showRichPresence: boolean;
    serverInvite?: string;
}

export interface AudioConfig {
    enabled: boolean;
    url?: string;
    autoplay: boolean;
    showControls: boolean;
}

export interface EffectsConfig {
    particles?: 'rain' | 'snow';
    particleDensity?: number;
    crt: boolean;
    scanlines: boolean;
    noise: boolean;
    vignette: boolean;
    lightning: boolean;
}

export interface CursorConfig {
    enabled: boolean;
    customImage?: string;
    trail?: 'sparkles' | 'ghost' | 'line';
}

export interface MetadataConfig {
    title: string;
    description: string;
    embedImage?: string;
    themeColor: string;
    favicon?: string;
}

export interface Features {
    passwordProtected: boolean;
    password?: string;
    viewCounter: boolean;
    viewCount: number;
    multiPage: boolean;
    secondPageConfig?: Partial<ProfileConfig>;
    removeBranding: boolean;
}

export interface ProfileConfig {
    userId: string;
    overlay: OverlayConfig;
    displayName: string;
    bio: string;
    profilePicture: string;
    pfpShape: 'circle' | 'square' | 'rounded';
    pfpAnimation?: 'spin';
    badges: string[];
    typewriter: TypewriterConfig;
    card: CardStyle;
    background: BackgroundConfig;
    typography: Typography;
    socials: SocialLink[];
    discord: DiscordConfig;
    audio: AudioConfig;
    effects: EffectsConfig;
    cursor: CursorConfig;
    metadata: MetadataConfig;
    features: Features;
    viewCount: number;
    lastUpdated: Date;
}

export interface Upload {
    uploadId: string;
    userId: string;
    filename: string;
    url: string;
    shortCode: string;
    size: number;
    uploadedAt: Date;
}
