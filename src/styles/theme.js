const baseTheme = {
    colors: {
        primary: '#050510', // Deep Navy Black
        secondary: '#F5F5FA', // Ghost White
        accent: '#E100FF', // Neon Purple
        textInternal: '#E0E0E0',
        textLight: '#4A4A4A',
        backgroundLight: '#F5F5FA',
        backgroundDark: '#050510',
        gray: '#888888',
        lightGray: '#E8E8F0',
        darkGray: '#151520',
    },
    typography: {
        fontFamily: "'Inter', 'Roboto', sans-serif",
        h1: 'clamp(3.5rem, 8vw, 6rem)',
        h2: 'clamp(2.5rem, 6vw, 4.5rem)',
        h3: 'clamp(1.8rem, 4vw, 3rem)',
        h4: '1.4rem',
        body: '1.1rem',
        small: '0.9rem',
    },
    breakpoints: {
        mobile: '480px',
        tablet: '768px',
        laptop: '1024px',
        desktop: '1440px',
    },
    transitions: {
        standard: '0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        smooth: '0.6s cubic-bezier(0.22, 1, 0.36, 1)',
    }
};

export const theme = {
    ...baseTheme,
    body: '#050510',
    text: '#F5F5FA',
    textSecondary: '#A0A0B0',
    cardBg: '#0f0f1a', // Slightly lighter than body
    border: '#1F1F2E',
    mode: 'dark',
};
