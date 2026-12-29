import * as stylex from '@stylexjs/stylex';

export const colors = stylex.defineVars({
    // Paleta Futurista inspirada no vídeo da fibra de luz (teste video.mp4)
    bgSpace: '#030916',
    bgDeep: '#061124',
    bgPanel: 'rgba(8, 22, 46, 0.78)',
    bgPanelSolid: '#081730',
    bgCard: 'rgba(11, 29, 58, 0.66)',
    bgCardHover: 'rgba(15, 42, 82, 0.82)',
    bgInput: 'rgba(4, 13, 28, 0.90)',

    // Feixes luminosos da fibra (Esmeralda + Ciano + Ouro)
    fiber: '#00E5B8',
    fiberSoft: 'rgba(0, 229, 184, 0.14)',
    fiberBorder: 'rgba(0, 229, 184, 0.44)',

    cyan: '#14C8FF',
    cyanSoft: 'rgba(20, 200, 255, 0.14)',
    cyanBorder: 'rgba(20, 200, 255, 0.45)',

    gold: '#FFD426',
    goldSoft: 'rgba(255, 212, 38, 0.14)',
    goldBorder: 'rgba(255, 212, 38, 0.48)',

    violet: '#A78BFA',
    violetSoft: 'rgba(167, 139, 250, 0.15)',
    violetBorder: 'rgba(167, 139, 250, 0.45)',

    orange: '#FB923C',
    orangeSoft: 'rgba(251, 146, 60, 0.15)',
    orangeBorder: 'rgba(251, 146, 60, 0.48)',

    green: '#10B981',
    greenSoft: 'rgba(16, 185, 129, 0.16)',
    greenBorder: 'rgba(16, 185, 129, 0.48)',
    greenText: '#6EE7B7',

    red: '#F87171',
    redSoft: 'rgba(239, 68, 68, 0.16)',
    redBorder: 'rgba(239, 68, 68, 0.48)',

    // Textos de alta legibilidade
    white: '#F8FBFF',
    textSoft: '#C2D5EE',
    muted: '#829EC2',

    border: 'rgba(148, 190, 235, 0.18)',
    borderStrong: 'rgba(148, 190, 235, 0.34)',
});

export const fonts = stylex.defineVars({
    display: "'Space Grotesk', 'Inter', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
});

export const radii = stylex.defineVars({
    sm: '6px',
    md: '10px',
    lg: '16px',
    xl: '22px',
    pill: '9999px',
});

export const shadows = stylex.defineVars({
    panel: '0 12px 36px rgba(0, 0, 0, 0.42)',
    glowFiber: '0 0 28px rgba(0, 229, 184, 0.22)',
    glowCyan: '0 0 24px rgba(20, 200, 255, 0.24)',
});
