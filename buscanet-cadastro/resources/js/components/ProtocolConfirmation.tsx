import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { CheckCircle2, Copy, Check, RotateCcw, Radio, UserPlus } from 'lucide-react';
import { colors, fonts } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';

export interface ProtocolSummaryData {
    protocolo: string;
    clienteNome: string;
    cpf: string;
    operadora: string;
    plano: string;
    preco: string;
    endereco: string;
    vencimento: string;
    chavePix: string;
    origem: string;
    timestamp: string;
}

interface ProtocolConfirmationProps {
    data: ProtocolSummaryData;
    onReset: () => void;
    onGoToAccount: () => void;
}

const TELEMETRY_STAGES = [
    { code: 'T+01', label: 'PENDENTE_ANALISE', desc: 'Documentos recebidos na fila do Balcão', active: true },
    { code: 'T+02', label: 'APROVADO_BALCAO', desc: 'Conferência documental lado a lado', active: false },
    { code: 'T+03', label: 'AGUARDANDO_INSTALACAO', desc: 'Protocolo gravado na operadora', active: false },
    { code: 'T+04', label: 'INSTALACAO_CONFIRMADA', desc: 'Ativação física + carência 7 dias', active: false },
    { code: 'T+05', label: 'BONUS_SOLICITADO', desc: 'Ordem PIX R$ 100 na fila financeira', active: false },
    { code: 'T+06', label: 'PAGO_CONCLUIDO', desc: 'PIX liquidado com comprovante', active: false },
];

const styles = stylex.create({
    heroBanner: {
        backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.22) 0%, rgba(4, 20, 48, 0.92) 60%)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(16, 185, 129, 0.45)',
        paddingTop: '28px',
        paddingBottom: '28px',
        paddingLeft: '26px',
        paddingRight: '26px',
        marginBottom: '22px',
    },
    protoRow: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        marginTop: '14px',
        paddingTop: '14px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'rgba(182, 201, 228, 0.16)',
    },
    protoCode: {
        fontFamily: fonts.display,
        fontSize: 'clamp(24px, 3vw, 34px)',
        fontWeight: 700,
        letterSpacing: '0.08em',
        color: colors.gold,
    },
    summaryGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 700px)': '1fr',
        },
        gap: '12px',
        marginBottom: '24px',
    },
    summaryItem: {
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
    },
    itemLabel: {
        display: 'block',
        fontFamily: fonts.display,
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: colors.muted,
        marginBottom: '4px',
    },
    itemVal: {
        fontSize: '13.5px',
        color: colors.white,
        fontWeight: 500,
    },
    timeline: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 820px)': '1fr',
        },
        gap: '10px',
    },
    stageCard: {
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
    },
    stageCardActive: {
        borderColor: colors.cyan,
        backgroundColor: colors.cyanSoft,
    },
});

export function ProtocolConfirmation({
    data,
    onReset,
    onGoToAccount,
}: ProtocolConfirmationProps) {
    const [copied, setCopied] = useState(false);

    const copyProtocol = () => {
        navigator.clipboard?.writeText(data.protocolo).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <section {...stylex.props(formStyles.card)}>
            <div {...stylex.props(styles.heroBanner)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#6EE7B7' }}>
                    <CheckCircle2 size={22} />
                    <span
                        style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: '11.5px',
                            fontWeight: 700,
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                        }}
                    >
                        DOCUMENTOS RECEBIDOS • SIMULAÇÃO CONCLUÍDA
                    </span>
                </div>
                <h2 {...stylex.props(formStyles.title)} style={{ marginTop: '10px' }}>
                    Proposta Registrada com Sucesso
                </h2>
                <p {...stylex.props(formStyles.subtitle)}>
                    Seu bônus de <strong style={{ color: '#FFD426' }}>R$ 100,00 via PIX</strong> está
                    vinculado ao protocolo abaixo (liberado após confirmação física da instalação e
                    carência de 7 dias).
                </p>

                <div {...stylex.props(styles.protoRow)}>
                    <div>
                        <span {...stylex.props(styles.itemLabel)}>Protocolo Unificado Busca.net</span>
                        <div {...stylex.props(styles.protoCode)}>{data.protocolo}</div>
                    </div>
                    <button
                        type="button"
                        onClick={copyProtocol}
                        {...stylex.props(formStyles.btn, formStyles.btnCyan)}
                    >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copied ? 'Protocolo Copiado' : 'Copiar Protocolo'}</span>
                    </button>
                </div>
            </div>

            <div {...stylex.props(styles.summaryGrid)}>
                <div {...stylex.props(styles.summaryItem)}>
                    <span {...stylex.props(styles.itemLabel)}>Cliente / CPF Único</span>
                    <div {...stylex.props(styles.itemVal)}>
                        {data.clienteNome} • {data.cpf}
                    </div>
                </div>
                <div {...stylex.props(styles.summaryItem)}>
                    <span {...stylex.props(styles.itemLabel)}>Operadora &amp; Plano</span>
                    <div {...stylex.props(styles.itemVal)}>
                        {data.operadora} — {data.plano} ({data.preco})
                    </div>
                </div>
                <div {...stylex.props(styles.summaryItem)}>
                    <span {...stylex.props(styles.itemLabel)}>Endereço de Instalação</span>
                    <div {...stylex.props(styles.itemVal)}>{data.endereco}</div>
                </div>
                <div {...stylex.props(styles.summaryItem)}>
                    <span {...stylex.props(styles.itemLabel)}>Vencimento &amp; Origem</span>
                    <div {...stylex.props(styles.itemVal)}>
                        Todo dia {data.vencimento} • {data.origem}
                    </div>
                </div>
                <div {...stylex.props(styles.summaryItem)}>
                    <span {...stylex.props(styles.itemLabel)}>Chave PIX Cadastrada</span>
                    <div {...stylex.props(styles.itemVal)} style={{ color: '#FFD426' }}>
                        {data.chavePix}
                    </div>
                </div>
                <div {...stylex.props(styles.summaryItem)}>
                    <span {...stylex.props(styles.itemLabel)}>Aceite LGPD &amp; Termo Cashback</span>
                    <div {...stylex.props(styles.itemVal)}>{data.timestamp}</div>
                </div>
            </div>

            <div {...stylex.props(formStyles.subHeading)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Radio size={14} />
                    Telemetria do Pedido (Máquina de Estados)
                </span>
                <span style={{ color: '#6EE7B7', fontSize: '10.5px' }}>● AO VIVO (SIMULADO)</span>
            </div>

            <div {...stylex.props(styles.timeline)}>
                {TELEMETRY_STAGES.map((stage) => (
                    <div
                        key={stage.code}
                        {...stylex.props(
                            styles.stageCard,
                            stage.active && styles.stageCardActive,
                        )}
                    >
                        <div
                            style={{
                                fontFamily: "'Space Grotesk', sans-serif",
                                fontSize: '10px',
                                fontWeight: 700,
                                letterSpacing: '0.16em',
                                color: stage.active ? '#14C8FF' : '#7C96BA',
                            }}
                        >
                            {stage.active ? '◉ ' : '○ '}
                            {stage.code}
                        </div>
                        <div
                            style={{
                                fontFamily: "'Space Grotesk', sans-serif",
                                fontSize: '11.5px',
                                fontWeight: 700,
                                color: stage.active ? '#FFFFFF' : '#B6C9E4',
                                marginTop: '4px',
                            }}
                        >
                            {stage.label}
                        </div>
                        <div style={{ fontSize: '11.5px', color: '#7C96BA', marginTop: '3px' }}>
                            {stage.desc}
                        </div>
                    </div>
                ))}
            </div>

            <div {...stylex.props(formStyles.actionsRow)}>
                <button
                    type="button"
                    onClick={onReset}
                    {...stylex.props(formStyles.btn, formStyles.btnGhost)}
                >
                    <RotateCcw size={14} />
                    <span>Nova Simulação de Ficha</span>
                </button>
                <button
                    type="button"
                    onClick={onGoToAccount}
                    {...stylex.props(formStyles.btn, formStyles.btnGold)}
                >
                    <UserPlus size={14} />
                    <span>Voltar ao Cadastro de Conta</span>
                </button>
            </div>
        </section>
    );
}
