import * as stylex from '@stylexjs/stylex';
import { colors, fonts } from '../styles/tokens.stylex';

const styles = stylex.create({
    brand: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
        color: colors.textPrimary,
        userSelect: 'none',
    },
    wordmark: {
        fontFamily: fonts.display,
        fontSize: '23px',
        fontWeight: 800,
        letterSpacing: '-0.5px',
        lineHeight: 1,
    },
    accent: {
        color: colors.brandBlue,
    },
});

export function LogoMark() {
    return (
        <span {...stylex.props(styles.brand)}>
            <svg width="38" height="30" viewBox="112 115 288 220" aria-hidden="true">
                <defs>
                    <linearGradient id="bnLightC" x1="15%" y1="10%" x2="85%" y2="90%">
                        <stop offset="0%" stopColor="#14C8FF" />
                        <stop offset="55%" stopColor="#0084E0" />
                        <stop offset="100%" stopColor="#0057B8" />
                    </linearGradient>
                    <linearGradient id="bnLightG" x1="15%" y1="10%" x2="90%" y2="90%">
                        <stop offset="0%" stopColor="#FFE033" />
                        <stop offset="55%" stopColor="#F5B300" />
                        <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <mask id="bnLightMask">
                        <rect width="512" height="512" fill="#000" />
                        <path d="M 142 193 A 156 156 0 0 1 370 193" fill="none" stroke="#FFF" strokeWidth="30" strokeLinecap="round" />
                        <path d="M 176 226 A 110 110 0 0 1 336 226" fill="none" stroke="#FFF" strokeWidth="30" strokeLinecap="round" />
                        <path d="M 209 258 A 64 64 0 0 1 303 258" fill="none" stroke="#FFF" strokeWidth="30" strokeLinecap="round" />
                    </mask>
                    <clipPath id="bnLightDot">
                        <circle cx="256" cy="296" r="25" />
                    </clipPath>
                </defs>
                <g mask="url(#bnLightMask)">
                    <rect x="100" y="100" width="312" height="200" fill="url(#bnLightC)" />
                    <path d="M 290 120 L 410 120 L 410 210 L 268 175 Z" fill="url(#bnLightG)" />
                    <path d="M 238 174 C 228 192, 224 205, 224 222 L 380 248 L 380 174 Z" fill="url(#bnLightG)" />
                    <path d="M 274 224 L 340 224 L 340 282 L 266 282 C 266 260, 272 242, 274 224 Z" fill="url(#bnLightG)" />
                </g>
                <g clipPath="url(#bnLightDot)">
                    <circle cx="256" cy="296" r="25" fill="url(#bnLightC)" />
                    <circle cx="271" cy="283" r="18" fill="url(#bnLightG)" />
                </g>
            </svg>
            <span {...stylex.props(styles.wordmark)}>
                busca<span {...stylex.props(styles.accent)}>.net</span>
            </span>
        </span>
    );
}
