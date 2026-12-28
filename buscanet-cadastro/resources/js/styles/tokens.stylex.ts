import * as stylex from '@stylexjs/stylex';

export const colors = stylex.defineVars({
    // Superfícies claras e limpas (alto conforto visual)
    bgPage: '#F4F7FB',
    bgCard: '#FFFFFF',
    bgSoft: '#EEF4FA',
    bgTintBlue: '#E8F4FD',
    bgTintGold: '#FFF9E6',
    bgTintGreen: '#ECFDF3',
    bgTintRed: '#FEF2F2',
    bgTintOrange: '#FFF7ED',

    // Textos com altíssimo contraste (WCAG AAA/AA)
    textPrimary: '#0F2342',
    textSecondary: '#334E68',
    textMuted: '#5B708B',
    white: '#FFFFFF',

    // Cores da marca Busca.net adaptadas ao tema claro
    brandBlue: '#0066CC',
    brandBlueHover: '#0052A3',
    brandCyan: '#009BE5',
    brandCyanSoft: '#DDF3FF',

    // Amarelo/Ouro acessível para bônus R$ 100 PIX
    goldBg: '#FEF08A',
    goldAccent: '#F59E0B',
    goldText: '#854D0E',
    goldBorder: '#FCD34D',

    // Status operacionais claros (Esteira BKO & Vendedor)
    green: '#15803D',
    greenHover: '#166534',
    greenSoft: '#DCFCE7',
    greenBorder: '#86EFAC',

    orange: '#C2410C',
    orangeSoft: '#FFEDD5',
    orangeBorder: '#FDBA74',

    red: '#DC2626',
    redSoft: '#FEE2E2',
    redBorder: '#FCA5A5',

    // Bordas suaves mas bem definidas
    border: '#D5E0EC',
    borderStrong: '#A9BDD4',
    borderFocus: '#0066CC',
});

export const fonts = stylex.defineVars({
    display: "'Plus Jakarta Sans', 'Inter', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
});

export const radii = stylex.defineVars({
    sm: '8px',
    md: '12px',
    lg: '18px',
    xl: '24px',
    pill: '9999px',
});

export const shadows = stylex.defineVars({
    card: '0 4px 18px rgba(15, 35, 66, 0.06)',
    cardHover: '0 10px 28px rgba(0, 102, 204, 0.12)',
    header: '0 2px 12px rgba(15, 35, 66, 0.06)',
});
