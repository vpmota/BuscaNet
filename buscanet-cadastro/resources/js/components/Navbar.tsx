import * as stylex from '@stylexjs/stylex';
import { Home, FileEdit, ClipboardCheck, Gift } from 'lucide-react';
import { colors, fonts, radii, shadows } from '../styles/tokens.stylex';
import { LogoMark } from './LogoMark';

export type AppView = 'inicio' | 'cadastro' | 'esteira';

interface NavbarProps {
    view: AppView;
    onViewChange: (view: AppView) => void;
    pendingBkoCount: number;
    vendorReturnCount: number;
}

const styles = stylex.create({
    header: {
        position: 'sticky',
        top: 0,
        zIndex: 60,
        backgroundColor: colors.bgCard,
        borderBottomWidth: '1.5px',
        borderBottomStyle: 'solid',
        borderBottomColor: colors.border,
        boxShadow: shadows.header,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: 'clamp(14px, 4vw, 44px)',
        paddingRight: 'clamp(14px, 4vw, 44px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
    },
    brandBtn: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        cursor: 'pointer',
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: 0,
        paddingRight: 0,
    },
    navGroup: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
    },
    navBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        minHeight: '46px',
        paddingTop: '9px',
        paddingBottom: '9px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'transparent',
        backgroundColor: {
            default: colors.bgSoft,
            ':hover': '#E2ECF7',
        },
        color: colors.textPrimary,
        fontFamily: fonts.display,
        fontSize: '14.5px',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    navBtnActive: {
        backgroundColor: colors.brandBlue,
        borderColor: colors.brandBlue,
        color: colors.white,
    },
    countPill: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '22px',
        height: '22px',
        paddingLeft: '6px',
        paddingRight: '6px',
        borderRadius: radii.pill,
        backgroundColor: colors.goldAccent,
        color: colors.textPrimary,
        fontSize: '12px',
        fontWeight: 800,
    },
    bonusChip: {
        display: {
            default: 'inline-flex',
            '@media (max-width: 1080px)': 'none',
        },
        alignItems: 'center',
        gap: '8px',
        paddingTop: '8px',
        paddingBottom: '8px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.pill,
        backgroundColor: colors.bgTintGold,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        color: colors.goldText,
        fontFamily: fonts.display,
        fontSize: '13.5px',
        fontWeight: 700,
    },
});

export function Navbar({
    view,
    onViewChange,
    pendingBkoCount,
    vendorReturnCount,
}: NavbarProps) {
    const totalEsteira = pendingBkoCount + vendorReturnCount;

    return (
        <header {...stylex.props(styles.header)}>
            <button
                type="button"
                onClick={() => onViewChange('inicio')}
                {...stylex.props(styles.brandBtn)}
                aria-label="Ir para o início do Busca.net"
            >
                <LogoMark />
            </button>

            <nav {...stylex.props(styles.navGroup)} aria-label="Navegação Principal">
                <button
                    type="button"
                    onClick={() => onViewChange('inicio')}
                    {...stylex.props(styles.navBtn, view === 'inicio' && styles.navBtnActive)}
                >
                    <Home size={18} />
                    <span>1. Ofertas e Operadoras</span>
                </button>

                <button
                    type="button"
                    onClick={() => onViewChange('cadastro')}
                    {...stylex.props(styles.navBtn, view === 'cadastro' && styles.navBtnActive)}
                >
                    <FileEdit size={18} />
                    <span>2. Fazer Cadastro</span>
                </button>

                <button
                    type="button"
                    onClick={() => onViewChange('esteira')}
                    {...stylex.props(styles.navBtn, view === 'esteira' && styles.navBtnActive)}
                >
                    <ClipboardCheck size={18} />
                    <span>3. Fila BKOs &amp; Vendedor</span>
                    {totalEsteira > 0 && (
                        <span {...stylex.props(styles.countPill)}>{totalEsteira}</span>
                    )}
                </button>
            </nav>

            <div {...stylex.props(styles.bonusChip)}>
                <Gift size={16} />
                <span>Ganhe R$ 100 no PIX após instalar!</span>
            </div>
        </header>
    );
}
