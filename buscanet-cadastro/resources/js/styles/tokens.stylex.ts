import * as stylex from '@stylexjs/stylex';

export const colors = stylex.defineVars({
    navyDeep: '#020B1C',
    navyBase: '#041430',
    navyMid: '#082352',
    navySurface: 'rgba(8, 32, 74, 0.54)',
    navySurfaceHover: 'rgba(12, 44, 98, 0.68)',
    navyPanel: 'rgba(4, 20, 48, 0.84)',
    navyInput: 'rgba(2, 11, 28, 0.86)',

    cyan: '#14C8FF',
    cyanBright: '#4AE8FF',
    cyanSoft: 'rgba(20, 200, 255, 0.14)',
    cyanBorder: 'rgba(20, 200, 255, 0.45)',

    gold: '#FFD426',
    goldDeep: '#F5A600',
    goldSoft: 'rgba(255, 212, 38, 0.14)',
    goldBorder: 'rgba(255, 212, 38, 0.45)',

    green: '#10B981',
    greenSoft: 'rgba(16, 185, 129, 0.14)',
    greenText: '#6EE7B7',

    red: '#EF4444',
    redSoft: 'rgba(239, 68, 68, 0.14)',
    redText: '#FCA5A5',

    white: '#FFFFFF',
    textSoft: '#B6C9E4',
    muted: '#7C96BA',
    line: 'rgba(182, 201, 228, 0.16)',
    lineStrong: 'rgba(182, 201, 228, 0.30)',
});

export const fonts = stylex.defineVars({
    display: "'Space Grotesk', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
});

export const radii = stylex.defineVars({
    none: '0px',
    xs: '2px',
    sm: '4px',
    md: '6px',
    pill: '9999px',
});
