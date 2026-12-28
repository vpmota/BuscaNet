import * as stylex from '@stylexjs/stylex';
import { Check, Lock, Sparkles, Shield, Radio } from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';
import type { CadastroMode } from './Navbar';

export interface StepItem {
    id: number;
    code: string;
    title: string;
    subtitle: string;
}

interface SidebarTelemetryProps {
    mode: CadastroMode;
    currentStep: number;
    steps: StepItem[];
    onStepClick?: (stepId: number) => void;
    selectedOperatorName?: string;
    selectedPlanName?: string;
    selectedPlanPrice?: string;
    selectedPlanSpeed?: string;
    selectedRoles?: string[];
    singleIdentityDetected?: boolean;
}

const styles = stylex.create({
    aside: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        position: {
            default: 'sticky',
            '@media (max-width: 1024px)': 'static',
        },
        top: '88px',
        alignSelf: 'start',
    },
    panel: {
        backgroundColor: colors.navyPanel,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        backdropFilter: 'blur(16px)',
        paddingTop: '22px',
        paddingBottom: '22px',
        paddingLeft: '22px',
        paddingRight: '22px',
    },
    eyebrow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontFamily: fonts.display,
        fontSize: '10.5px',
        fontWeight: 700,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: colors.cyan,
        marginBottom: '8px',
    },
    heading: {
        fontFamily: fonts.display,
        fontSize: '18px',
        fontWeight: 700,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        color: colors.white,
        marginBottom: '6px',
    },
    desc: {
        fontSize: '12.5px',
        color: colors.textSoft,
        fontWeight: 300,
        marginBottom: '18px',
    },
    stepList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    stepBtn: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        width: '100%',
        textAlign: 'left',
        paddingTop: '11px',
        paddingBottom: '11px',
        paddingLeft: '12px',
        paddingRight: '12px',
        backgroundColor: {
            default: 'rgba(2, 11, 28, 0.55)',
            ':hover': 'rgba(8, 32, 74, 0.65)',
        },
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    stepBtnActive: {
        backgroundColor: colors.cyanSoft,
        borderColor: colors.cyanBorder,
    },
    stepBtnDone: {
        borderColor: 'rgba(16, 185, 129, 0.35)',
        backgroundColor: 'rgba(16, 185, 129, 0.08)',
    },
    stepCircle: {
        width: '26px',
        height: '26px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.lineStrong,
        fontFamily: fonts.display,
        fontSize: '11px',
        fontWeight: 700,
        color: colors.muted,
        marginTop: '1px',
    },
    stepCircleActive: {
        borderColor: colors.cyan,
        backgroundColor: colors.cyan,
        color: colors.navyDeep,
    },
    stepCircleDone: {
        borderColor: colors.green,
        backgroundColor: colors.green,
        color: colors.navyDeep,
    },
    stepCode: {
        display: 'block',
        fontFamily: fonts.display,
        fontSize: '9.5px',
        fontWeight: 700,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: colors.cyan,
    },
    stepTitle: {
        display: 'block',
        fontFamily: fonts.display,
        fontSize: '13px',
        fontWeight: 700,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: colors.white,
    },
    stepSub: {
        display: 'block',
        fontSize: '11.5px',
        color: colors.muted,
        marginTop: '1px',
    },
    summaryCard: {
        backgroundColor: 'rgba(4, 20, 48, 0.9)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '20px',
        paddingRight: '20px',
    },
    summaryLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        fontFamily: fonts.display,
        fontSize: '10.5px',
        fontWeight: 700,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: colors.gold,
        marginBottom: '10px',
    },
    planName: {
        fontFamily: fonts.display,
        fontSize: '16px',
        fontWeight: 700,
        color: colors.white,
        textTransform: 'uppercase',
        letterSpacing: '0.03em',
    },
    planMeta: {
        fontSize: '12.5px',
        color: colors.textSoft,
        marginTop: '3px',
    },
    bonusGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px',
        marginTop: '14px',
        paddingTop: '14px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: colors.line,
    },
    bonusBox: {
        backgroundColor: 'rgba(2, 11, 28, 0.7)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        paddingTop: '10px',
        paddingBottom: '10px',
        paddingLeft: '11px',
        paddingRight: '11px',
    },
    bonusVal: {
        display: 'block',
        fontFamily: fonts.display,
        fontSize: '17px',
        fontWeight: 700,
        color: colors.gold,
    },
    bonusDesc: {
        display: 'block',
        fontSize: '10.5px',
        color: colors.muted,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginTop: '2px',
    },
    lgpdBox: {
        backgroundColor: 'rgba(2, 11, 28, 0.65)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '16px',
        paddingRight: '16px',
        display: 'flex',
        gap: '11px',
        alignItems: 'flex-start',
        fontSize: '12px',
        color: colors.textSoft,
    },
    roleBadges: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        marginTop: '10px',
    },
    rolePill: {
        paddingTop: '4px',
        paddingBottom: '4px',
        paddingLeft: '9px',
        paddingRight: '9px',
        backgroundColor: colors.cyanSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        borderRadius: radii.xs,
        fontFamily: fonts.display,
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: colors.cyan,
    },
});

export function SidebarTelemetry({
    mode,
    currentStep,
    steps,
    onStepClick,
    selectedOperatorName,
    selectedPlanName,
    selectedPlanPrice,
    selectedPlanSpeed,
    selectedRoles = [],
    singleIdentityDetected = false,
}: SidebarTelemetryProps) {
    return (
        <aside {...stylex.props(styles.aside)}>
            <div {...stylex.props(styles.panel)}>
                <div {...stylex.props(styles.eyebrow)}>
                    <Radio size={13} />
                    <span>
                        {mode === 'conta'
                            ? 'TELEMETRIA • SINGLE IDENTITY'
                            : 'ESTEIRA • FICHA GIGA+'}
                    </span>
                </div>
                <h2 {...stylex.props(styles.heading)}>
                    {mode === 'conta'
                        ? 'Cadastro Unificado por CPF'
                        : 'Onboarding Digital em 5 Etapas'}
                </h2>
                <p {...stylex.props(styles.desc)}>
                    {mode === 'conta'
                        ? 'Um único CPF libera acesso como Cliente, Indicador ou Técnico sem duplicar cadastros.'
                        : 'Fluxo completo com catálogo das 24 operadoras, endereço, biometria LGPD e bônus PIX.'}
                </p>

                <div {...stylex.props(styles.stepList)}>
                    {steps.map((step) => {
                        const isDone = step.id < currentStep;
                        const isActive = step.id === currentStep;
                        return (
                            <button
                                key={step.id}
                                type="button"
                                onClick={() => onStepClick?.(step.id)}
                                {...stylex.props(
                                    styles.stepBtn,
                                    isActive && styles.stepBtnActive,
                                    isDone && styles.stepBtnDone,
                                )}
                            >
                                <span
                                    {...stylex.props(
                                        styles.stepCircle,
                                        isActive && styles.stepCircleActive,
                                        isDone && styles.stepCircleDone,
                                    )}
                                >
                                    {isDone ? <Check size={14} strokeWidth={3} /> : step.id}
                                </span>
                                <span>
                                    <span {...stylex.props(styles.stepCode)}>{step.code}</span>
                                    <span {...stylex.props(styles.stepTitle)}>{step.title}</span>
                                    <span {...stylex.props(styles.stepSub)}>{step.subtitle}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div {...stylex.props(styles.summaryCard)}>
                <div {...stylex.props(styles.summaryLabel)}>
                    <Sparkles size={13} />
                    <span>
                        {mode === 'contratacao'
                            ? 'Resumo da Contratação & Cashback'
                            : 'Programa de Bonificação PIX'}
                    </span>
                </div>

                {mode === 'contratacao' && selectedPlanName ? (
                    <>
                        <div {...stylex.props(styles.planName)}>{selectedPlanName}</div>
                        <div {...stylex.props(styles.planMeta)}>
                            {selectedOperatorName} • {selectedPlanSpeed} •{' '}
                            <strong style={{ color: '#FFFFFF' }}>{selectedPlanPrice}</strong>
                        </div>
                    </>
                ) : (
                    <>
                        <div {...stylex.props(styles.planName)}>
                            {selectedRoles.length > 0
                                ? `Perfis Selecionados (${selectedRoles.length})`
                                : 'Escolha seu Perfil Busca.net'}
                        </div>
                        <div {...stylex.props(styles.roleBadges)}>
                            {selectedRoles.map((r) => (
                                <span key={r} {...stylex.props(styles.rolePill)}>
                                    {r}
                                </span>
                            ))}
                        </div>
                    </>
                )}

                <div {...stylex.props(styles.bonusGrid)}>
                    <div {...stylex.props(styles.bonusBox)}>
                        <span {...stylex.props(styles.bonusVal)}>R$ 100</span>
                        <span {...stylex.props(styles.bonusDesc)}>Cashback Cliente / Técnico</span>
                    </div>
                    <div {...stylex.props(styles.bonusBox)}>
                        <span {...stylex.props(styles.bonusVal)}>R$ 50</span>
                        <span {...stylex.props(styles.bonusDesc)}>Bônus Indicador PIX</span>
                    </div>
                </div>

                {singleIdentityDetected && (
                    <div
                        style={{
                            marginTop: '12px',
                            padding: '8px 10px',
                            background: 'rgba(16, 185, 129, 0.14)',
                            border: '1px solid rgba(16, 185, 129, 0.4)',
                            fontSize: '11.5px',
                            color: '#6EE7B7',
                        }}
                    >
                        <Shield size={12} style={{ display: 'inline', marginRight: '6px' }} />
                        CPF unificado detectado — dados reaproveitados automaticamente.
                    </div>
                )}
            </div>

            <div {...stylex.props(styles.lgpdBox)}>
                <Lock size={16} color="#14C8FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                    <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '2px' }}>
                        Ambiente Criptografado (LGPD)
                    </strong>
                    Documentos (RG/CNH) e biometria facial nunca trafegam por WhatsApp. Liberação
                    do bônus PIX após confirmação física da instalação e carência de 7 dias.
                </div>
            </div>
        </aside>
    );
}
