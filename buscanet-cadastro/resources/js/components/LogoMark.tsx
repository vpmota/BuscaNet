import * as stylex from '@stylexjs/stylex';
import { colors } from '../styles/tokens.stylex';

const styles = stylex.create({
    brand: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
        color: colors.white,
        userSelect: 'none',
    },
    wordmark: {
        fontFamily: "'Segoe UI', 'Inter', sans-serif",
        fontSize: '21px',
        fontWeight: 700,
        letterSpacing: '-0.6px',
        lineHeight: 1,
    },
    accent: {
        color: colors.cyan,
    },
});

export function LogoMark({ compact = false }: { compact?: boolean }) {
    return (
        <span {...stylex.props(styles.brand)}>
            <svg width="36" height="28" viewBox="112 115 288 220" aria-hidden="true">
                <defs>
                    <linearGradient id="bnLogoC" x1="15%" y1="10%" x2="85%" y2="90%">
                        <stop offset="0%" stopColor="#4AE8FF" />
                        <stop offset="50%" stopColor="#0CC6FF" />
                        <stop offset="100%" stopColor="#007CE0" />
                    </linearGradient>
                    <linearGradient id="bnLogoG" x1="15%" y1="10%" x2="90%" y2="90%">
                        <stop offset="0%" stopColor="#FFF258" />
                        <stop offset="50%" stopColor="#FFD426" />
                        <stop offset="100%" stopColor="#F5A600" />
                    </linearGradient>
                    <mask id="bnLogoMask">
                        <rect width="512" height="512" fill="#000" />
                        <path
                            d="M 142 193 A 156 156 0 0 1 370 193"
                            fill="none"
                            stroke="#FFF"
                            strokeWidth="30"
                            strokeLinecap="round"
                        />
                        <path
                            d="M 176 226 A 110 110 0 0 1 336 226"
                            fill="none"
                            stroke="#FFF"
                            strokeWidth="30"
                            strokeLinecap="round"
                        />
                        <path
                            d="M 209 258 A 64 64 0 0 1 303 258"
                            fill="none"
                            stroke="#FFF"
                            strokeWidth="30"
                            strokeLinecap="round"
                        />
                    </mask>
                    <clipPath id="bnLogoDot">
                        <circle cx="256" cy="296" r="25" />
                    </clipPath>
                </defs>
                <g mask="url(#bnLogoMask)">
                    <rect x="100" y="100" width="312" height="200" fill="url(#bnLogoC)" />
                    <path d="M 290 120 L 410 120 L 410 210 L 268 175 Z" fill="url(#bnLogoG)" />
                    <path
                        d="M 238 174 C 228 192, 224 205, 224 222 L 380 248 L 380 174 Z"
                        fill="url(#bnLogoG)"
                    />
                    <path
                        d="M 274 224 L 340 224 L 340 282 L 266 282 C 266 260, 272 242, 274 224 Z"
                        fill="url(#bnLogoG)"
                    />
                </g>
                <g clipPath="url(#bnLogoDot)">
                    <circle cx="256" cy="296" r="25" fill="url(#bnLogoC)" />
                    <circle cx="271" cy="283" r="18" fill="url(#bnLogoG)" />
                </g>
            </svg>
            {!compact && (
                <span {...stylex.props(styles.wordmark)}>
                    busca <span {...stylex.props(styles.accent)}>net</span>
                </span>
            )}
        </span>
    );
}
