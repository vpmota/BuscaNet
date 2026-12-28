import * as stylex from '@stylexjs/stylex';
import { ShieldCheck, UserPlus, FileSpreadsheet } from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';
import { LogoMark } from './LogoMark';

export type CadastroMode = 'conta' | 'contratacao';

interface NavbarProps {
    mode: CadastroMode;
    onModeChange: (mode: CadastroMode) => void;
}

const styles = stylex.create({
    header: {
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: 'clamp(16px, 4vw, 48px)',
        paddingRight: 'clamp(16px, 4vw, 48px)',
        backgroundColor: 'rgba(2, 11, 28, 0.86)',
        backdropFilter: 'blur(18px)',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: colors.line,
        flexWrap: 'wrap',
    },
    switcher: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        paddingTop: '4px',
        paddingBottom: '4px',
        paddingLeft: '4px',
        paddingRight: '4px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        borderRadius: radii.sm,
    },
    switchBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        paddingTop: '9px',
        paddingBottom: '9px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backgroundColor: 'transparent',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'transparent',
        borderRadius: radii.xs,
        color: colors.muted,
        fontFamily: fonts.display,
        fontSize: '11.5px',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        ':hover': {
            color: colors.white,
        },
    },
    switchBtnActiveCyan: {
        backgroundColor: colors.cyanSoft,
        borderColor: colors.cyanBorder,
        color: colors.cyan,
    },
    switchBtnActiveGold: {
        backgroundColor: colors.goldSoft,
        borderColor: colors.goldBorder,
        color: colors.gold,
    },
    badge: {
        display: {
            default: 'inline-flex',
            '@media (max-width: 900px)': 'none',
        },
        alignItems: 'center',
        gap: '8px',
        paddingTop: '7px',
        paddingBottom: '7px',
        paddingLeft: '12px',
        paddingRight: '12px',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        backgroundColor: 'rgba(8, 32, 74, 0.35)',
        fontFamily: fonts.display,
        fontSize: '10.5px',
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: colors.textSoft,
    },
    dot: {
        width: '7px',
        height: '7px',
        borderRadius: radii.pill,
        backgroundColor: colors.green,
        boxShadow: '0 0 10px #10B981',
    },
});

export function Navbar({ mode, onModeChange }: NavbarProps) {
    return (
        <header {...stylex.props(styles.header)}>
            <a href="#topo" style={{ textDecoration: 'none' }} aria-label="Busca Net">
                <LogoMark />
            </a>

            <div {...stylex.props(styles.switcher)} role="tablist" aria-label="Tipo de Cadastro">
                <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'conta'}
                    onClick={() => onModeChange('conta')}
                    {...stylex.props(
                        styles.switchBtn,
                        mode === 'conta' && styles.switchBtnActiveCyan,
                    )}
                >
                    <UserPlus size={14} />
                    <span>Cadastro de Conta</span>
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'contratacao'}
                    onClick={() => onModeChange('contratacao')}
                    {...stylex.props(
                        styles.switchBtn,
                        mode === 'contratacao' && styles.switchBtnActiveGold,
                    )}
                >
                    <FileSpreadsheet size={14} />
                    <span>Ficha de Contratação</span>
                </button>
            </div>

            <div {...stylex.props(styles.badge)}>
                <span {...stylex.props(styles.dot)} />
                <ShieldCheck size={14} color="#14C8FF" />
                <span>LGPD • Identidade Única CPF</span>
            </div>
        </header>
    );
}
