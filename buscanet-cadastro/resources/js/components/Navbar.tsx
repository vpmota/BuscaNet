import * as stylex from '@stylexjs/stylex';
import { Map, FileEdit, Headphones, KanbanSquare } from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';
import { LogoMark } from './LogoMark';

export type AppView = 'mapa' | 'cadastro' | 'bko' | 'kanban';

interface NavbarProps {
    view: AppView;
    onViewChange: (view: AppView) => void;
    bkoCount: number;
    kanbanCount: number;
}

const styles = stylex.create({
    header: {
        position: 'sticky',
        top: 0,
        zIndex: 60,
        backgroundColor: 'rgba(3, 9, 22, 0.86)',
        backdropFilter: 'blur(18px)',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: colors.border,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: 'clamp(14px, 3.5vw, 44px)',
        paddingRight: 'clamp(14px, 3.5vw, 44px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
    },
    brandBtn: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        cursor: 'pointer',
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
        minHeight: '42px',
        paddingTop: '8px',
        paddingBottom: '8px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.md,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        backgroundColor: {
            default: 'rgba(11, 29, 58, 0.52)',
            ':hover': 'rgba(20, 48, 92, 0.78)',
        },
        color: colors.textSoft,
        fontFamily: fonts.display,
        fontSize: '13px',
        fontWeight: 700,
        letterSpacing: '0.03em',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    navBtnActive: {
        backgroundColor: colors.fiberSoft,
        borderColor: colors.fiber,
        color: colors.fiber,
    },
    badge: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '20px',
        height: '20px',
        paddingLeft: '6px',
        paddingRight: '6px',
        borderRadius: radii.pill,
        backgroundColor: colors.gold,
        color: '#030916',
        fontSize: '11px',
        fontWeight: 800,
    },
    badgeCyan: {
        backgroundColor: colors.cyan,
    },
});

export function Navbar({ view, onViewChange, bkoCount, kanbanCount }: NavbarProps) {
    return (
        <header {...stylex.props(styles.header)}>
            <button
                type="button"
                onClick={() => onViewChange('mapa')}
                {...stylex.props(styles.brandBtn)}
                aria-label="Início Busca.net"
            >
                <LogoMark />
            </button>

            <nav {...stylex.props(styles.navGroup)} aria-label="Navegação Principal">
                <button
                    type="button"
                    onClick={() => onViewChange('mapa')}
                    {...stylex.props(styles.navBtn, view === 'mapa' && styles.navBtnActive)}
                >
                    <Map size={16} />
                    <span>1. Mapa por Cidade</span>
                </button>

                <button
                    type="button"
                    onClick={() => onViewChange('cadastro')}
                    {...stylex.props(styles.navBtn, view === 'cadastro' && styles.navBtnActive)}
                >
                    <FileEdit size={16} />
                    <span>2. Cadastro</span>
                </button>

                <button
                    type="button"
                    onClick={() => onViewChange('bko')}
                    {...stylex.props(styles.navBtn, view === 'bko' && styles.navBtnActive)}
                >
                    <Headphones size={16} />
                    <span>3. Esteira BKO</span>
                    {bkoCount > 0 && <span {...stylex.props(styles.badge)}>{bkoCount}</span>}
                </button>

                <button
                    type="button"
                    onClick={() => onViewChange('kanban')}
                    {...stylex.props(styles.navBtn, view === 'kanban' && styles.navBtnActive)}
                >
                    <KanbanSquare size={16} />
                    <span>4. Kanban Operadoras</span>
                    {kanbanCount > 0 && (
                        <span {...stylex.props(styles.badge, styles.badgeCyan)}>{kanbanCount}</span>
                    )}
                </button>
            </nav>
        </header>
    );
}
