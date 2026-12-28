import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    CheckCircle2,
    XCircle,
    PhoneCall,
    RefreshCw,
    Clock,
    MapPin,
    Gift,
    Users,
    FileCheck,
    Copy,
    Check,
    History,
} from 'lucide-react';
import { colors, fonts, radii, shadows } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    OPERATORS,
    nowLabel,
    type OrderItem,
    type OrderStatus,
} from '../data/mockCatalog';

interface EsteiraBkoVendedorProps {
    orders: OrderItem[];
    onUpdateOrder: (updated: OrderItem) => void;
    onNewCadastro: () => void;
}

const MOTIVOS_SEM_VAGA = [
    'Caixa da rua (CTO) sem porta/vaga disponível no momento',
    'Rua ou CEP ainda sem cobertura desta operadora',
    'Restrição técnica no prédio/condomínio para esta operadora',
    'Endereço fora da área de viabilidade técnica',
];

const styles = stylex.create({
    kpiGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 820px)': '1fr',
        },
        gap: '16px',
        marginBottom: '24px',
    },
    kpiBtn: {
        textAlign: 'left',
        backgroundColor: colors.bgCard,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        boxShadow: shadows.card,
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '20px',
        paddingRight: '20px',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        transition: 'all 0.2s ease',
    },
    kpiBtnBlue: {
        borderColor: colors.brandBlue,
        backgroundColor: colors.bgTintBlue,
    },
    kpiBtnOrange: {
        borderColor: colors.orange,
        backgroundColor: colors.bgTintOrange,
    },
    kpiBtnGreen: {
        borderColor: colors.green,
        backgroundColor: colors.bgTintGreen,
    },
    kpiCount: {
        fontFamily: fonts.display,
        fontSize: '34px',
        fontWeight: 800,
        lineHeight: 1,
    },
    orderCard: {
        backgroundColor: colors.bgCard,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        boxShadow: shadows.card,
        paddingTop: '22px',
        paddingBottom: '22px',
        paddingLeft: '22px',
        paddingRight: '22px',
        marginBottom: '20px',
    },
    cardTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '12px',
        paddingBottom: '14px',
        borderBottomWidth: '1.5px',
        borderBottomStyle: 'solid',
        borderBottomColor: colors.border,
        marginBottom: '16px',
    },
    infoGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 900px)': '1fr',
        },
        gap: '14px',
        marginBottom: '16px',
    },
    infoBox: {
        backgroundColor: colors.bgSoft,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.md,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
        fontSize: '14.5px',
    },
    pixHighlight: {
        backgroundColor: colors.bgTintGold,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        borderRadius: radii.md,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
        fontSize: '14.5px',
    },
    actionPanel: {
        marginTop: '16px',
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '18px',
        paddingRight: '18px',
        borderRadius: radii.md,
        backgroundColor: colors.bgTintBlue,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: '#93C5FD',
    },
    vendorPanel: {
        marginTop: '16px',
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '18px',
        paddingRight: '18px',
        borderRadius: radii.md,
        backgroundColor: colors.bgTintOrange,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.orangeBorder,
    },
    approvedPanel: {
        marginTop: '16px',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '18px',
        paddingRight: '18px',
        borderRadius: radii.md,
        backgroundColor: colors.bgTintGreen,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.greenBorder,
    },
    historyBox: {
        marginTop: '14px',
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.sm,
        backgroundColor: colors.bgSoft,
        fontSize: '13.5px',
        color: colors.textSecondary,
    },
});

export function EsteiraBkoVendedor({
    orders,
    onUpdateOrder,
    onNewCadastro,
}: EsteiraBkoVendedorProps) {
    const [tab, setTab] = useState<OrderStatus>('AGUARDANDO_BKO');

    // Estado por pedido para a BKO decidir
    const [bkoActionMode, setBkoActionMode] = useState<Record<string, 'aprovar' | 'sem_vaga' | null>>({});
    const [bkoProtocolo, setBkoProtocolo] = useState<Record<string, string>>({});
    const [bkoMotivo, setBkoMotivo] = useState<Record<string, string>>({});
    const [bkoObs, setBkoObs] = useState<Record<string, string>>({});

    // Estado por pedido para o Vendedor sugerir nova operadora
    const [vendorOpId, setVendorOpId] = useState<Record<string, string>>({});
    const [vendorPlanId, setVendorPlanId] = useState<Record<string, string>>({});
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const bkoList = orders.filter((o) => o.status === 'AGUARDANDO_BKO');
    const vendorList = orders.filter((o) => o.status === 'SEM_VAGA_VENDEDOR');
    const approvedList = orders.filter((o) => o.status === 'APROVADO_COM_VAGA');

    const visibleOrders =
        tab === 'AGUARDANDO_BKO' ? bkoList : tab === 'SEM_VAGA_VENDEDOR' ? vendorList : approvedList;

    const handleApproveVaga = (order: OrderItem) => {
        const protoOp = (bkoProtocolo[order.id] || '').trim() || `OP-2026-${Math.floor(10000 + Math.random() * 89999)}`;
        const obs = (bkoObs[order.id] || '').trim();
        const now = nowLabel();

        onUpdateOrder({
            ...order,
            status: 'APROVADO_COM_VAGA',
            bkoProtocoloOperadora: protoOp,
            bkoObservacao: obs || 'Viabilidade confirmada pela BKO — vaga garantida para instalação.',
            motivoSemVaga: undefined,
            historico: [
                ...order.historico,
                {
                    at: now,
                    actor: 'BKO (Análise)',
                    note: `OK — Tem vaga na ${order.operadoraNome}! Protocolo da operadora: ${protoOp}.`,
                },
            ],
        });
        setBkoActionMode((prev) => ({ ...prev, [order.id]: null }));
    };

    const handleReturnNoVaga = (order: OrderItem) => {
        const motivo = bkoMotivo[order.id] || MOTIVOS_SEM_VAGA[0];
        const obs = (bkoObs[order.id] || '').trim();
        const now = nowLabel();

        onUpdateOrder({
            ...order,
            status: 'SEM_VAGA_VENDEDOR',
            motivoSemVaga: motivo,
            bkoObservacao: obs,
            historico: [
                ...order.historico,
                {
                    at: now,
                    actor: 'BKO (Análise)',
                    note: `Sem vaga na ${order.operadoraNome} (${motivo}). Devolvido ao vendedor para oferecer nova operadora.`,
                },
            ],
        });
        setBkoActionMode((prev) => ({ ...prev, [order.id]: null }));
        setTab('SEM_VAGA_VENDEDOR');
    };

    const getSuggestedOp = (order: OrderItem) => {
        const chosenOpId = vendorOpId[order.id];
        if (chosenOpId) {
            return OPERATORS.find((o) => o.id === chosenOpId) ?? OPERATORS[0];
        }
        // Sugere automaticamente uma das 5 principais diferente da anterior
        return OPERATORS.find((o) => o.featured && o.id !== order.operadoraId) ?? OPERATORS[0];
    };

    const handleVendorResubmit = (order: OrderItem) => {
        const newOp = getSuggestedOp(order);
        const chosenPlanId = vendorPlanId[order.id];
        const newPlan = newOp.plans.find((p) => p.id === chosenPlanId) ?? newOp.plans[0];
        const now = nowLabel();

        onUpdateOrder({
            ...order,
            status: 'AGUARDANDO_BKO',
            operadoraId: newOp.id,
            operadoraNome: newOp.name,
            planoId: newPlan.id,
            planoNome: newPlan.name,
            planoVelocidade: newPlan.speed,
            planoPreco: newPlan.price,
            motivoSemVaga: undefined,
            bkoObservacao: undefined,
            historico: [
                ...order.historico,
                {
                    at: now,
                    actor: 'Vendedor',
                    note: `Cliente contatado e aceitou migrar de ${order.operadoraNome} para ${newOp.name} (${newPlan.name} — ${newPlan.price}). Reenviado à fila das BKOs.`,
                },
            ],
        });
        setTab('AGUARDANDO_BKO');
    };

    const copyWhatsappScript = (order: OrderItem) => {
        const newOp = getSuggestedOp(order);
        const newPlan = newOp.plans.find((p) => p.id === vendorPlanId[order.id]) ?? newOp.plans[0];
        const msg = `Olá ${order.clienteNome}! Aqui é da equipe Busca.net. Verificamos o seu endereço (${order.logradouro}, ${order.numero}) e a ${order.operadoraNome} está sem vaga no momento. Mas já conseguimos a ${newOp.name} (${newPlan.name} por ${newPlan.price}) mantendo seu bônus de R$ 100 no PIX! Podemos enviar para a nova operadora?`;
        navigator.clipboard?.writeText(msg).catch(() => {});
        setCopiedId(order.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h1 {...stylex.props(formStyles.title)}>
                        📋 Esteira de Análise (BKOs) &amp; Retorno ao Vendedor
                    </h1>
                    <p {...stylex.props(formStyles.subtitle)}>
                        Todo cadastro feito pelo cliente cai primeiro na <strong>Fila das BKOs</strong>{' '}
                        para conferir se há vaga. Se tiver vaga, aprova; se não tiver, volta para o{' '}
                        <strong>Vendedor</strong> sugerir uma nova operadora ao cliente.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onNewCadastro}
                    {...stylex.props(formStyles.btnPrimary)}
                    style={{ minHeight: '46px', padding: '10px 18px', fontSize: '14.5px' }}
                >
                    + Simular Novo Cadastro
                </button>
            </div>

            {/* 3 Cards KPI clicáveis */}
            <div {...stylex.props(styles.kpiGrid)}>
                <button
                    type="button"
                    onClick={() => setTab('AGUARDANDO_BKO')}
                    {...stylex.props(styles.kpiBtn, tab === 'AGUARDANDO_BKO' && styles.kpiBtnBlue)}
                >
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0066CC', fontWeight: 700, fontSize: '14px' }}>
                            <Clock size={18} />
                            <span>1. FILA DAS BKOs</span>
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F2342', marginTop: '4px' }}>
                            Analisar se tem vaga
                        </div>
                    </div>
                    <span {...stylex.props(styles.kpiCount)} style={{ color: '#0066CC' }}>
                        {bkoList.length}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => setTab('SEM_VAGA_VENDEDOR')}
                    {...stylex.props(styles.kpiBtn, tab === 'SEM_VAGA_VENDEDOR' && styles.kpiBtnOrange)}
                >
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C2410C', fontWeight: 700, fontSize: '14px' }}>
                            <PhoneCall size={18} />
                            <span>2. FILA DO VENDEDOR</span>
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F2342', marginTop: '4px' }}>
                            Sem vaga (sugerir outra)
                        </div>
                    </div>
                    <span {...stylex.props(styles.kpiCount)} style={{ color: '#C2410C' }}>
                        {vendorList.length}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => setTab('APROVADO_COM_VAGA')}
                    {...stylex.props(styles.kpiBtn, tab === 'APROVADO_COM_VAGA' && styles.kpiBtnGreen)}
                >
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#15803D', fontWeight: 700, fontSize: '14px' }}>
                            <CheckCircle2 size={18} />
                            <span>3. APROVADOS BKO</span>
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F2342', marginTop: '4px' }}>
                            OK — Tem vaga!
                        </div>
                    </div>
                    <span {...stylex.props(styles.kpiCount)} style={{ color: '#15803D' }}>
                        {approvedList.length}
                    </span>
                </button>
            </div>

            {visibleOrders.length === 0 && (
                <div {...stylex.props(formStyles.card)} style={{ textAlign: 'center', padding: '42px 24px' }}>
                    <p style={{ fontSize: '17px', fontWeight: 700, color: '#334E68' }}>
                        Nenhum pedido nesta etapa no momento.
                    </p>
                    <p style={{ fontSize: '14.5px', color: '#5B708B', marginTop: '6px' }}>
                        Você pode testar fazendo um novo cadastro na aba "1. Ofertas e Operadoras" ou
                        movimentando os pedidos nas outras abas acima.
                    </p>
                </div>
            )}

            {visibleOrders.map((order) => {
                const mode = bkoActionMode[order.id] ?? null;
                const suggestedOp = getSuggestedOp(order);
                const suggestedPlan =
                    suggestedOp.plans.find((p) => p.id === vendorPlanId[order.id]) ?? suggestedOp.plans[0];

                return (
                    <article key={order.id} {...stylex.props(styles.orderCard)}>
                        <div {...stylex.props(styles.cardTop)}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '19px', fontWeight: 800, color: '#0F2342' }}>
                                        {order.protocolo}
                                    </span>
                                    <span style={{ fontSize: '13.5px', color: '#5B708B' }}>
                                        • {order.criadoEm}
                                    </span>
                                </div>
                                <div style={{ fontSize: '17px', fontWeight: 700, color: '#0066CC', marginTop: '4px' }}>
                                    {order.operadoraNome} — {order.planoNome} ({order.planoPreco})
                                </div>
                            </div>

                            <span
                                style={{
                                    padding: '7px 14px',
                                    borderRadius: '999px',
                                    fontSize: '13.5px',
                                    fontWeight: 800,
                                    backgroundColor:
                                        order.status === 'AGUARDANDO_BKO'
                                            ? '#E8F4FD'
                                            : order.status === 'SEM_VAGA_VENDEDOR'
                                              ? '#FFEDD5'
                                              : '#DCFCE7',
                                    color:
                                        order.status === 'AGUARDANDO_BKO'
                                            ? '#0066CC'
                                            : order.status === 'SEM_VAGA_VENDEDOR'
                                              ? '#C2410C'
                                              : '#15803D',
                                }}
                            >
                                {order.status === 'AGUARDANDO_BKO' && '⏳ Aguardando BKO verificar vaga'}
                                {order.status === 'SEM_VAGA_VENDEDOR' && '📞 Sem vaga — Vendedor contatar cliente'}
                                {order.status === 'APROVADO_COM_VAGA' && '✅ OK — Tem vaga confirmada'}
                            </span>
                        </div>

                        {/* Dados principais do pedido */}
                        <div {...stylex.props(styles.infoGrid)}>
                            <div {...stylex.props(styles.infoBox)}>
                                <div style={{ fontSize: '12px', fontWeight: 800, color: '#5B708B', marginBottom: '6px' }}>
                                    👤 DADOS DO CLIENTE
                                </div>
                                <div style={{ fontWeight: 700, fontSize: '15.5px' }}>{order.clienteNome}</div>
                                <div>CPF: {order.clienteCpf}</div>
                                <div>Mãe: {order.clienteNomeMae}</div>
                                <div>WhatsApp: <strong>{order.clienteWhatsapp}</strong></div>
                                <div>Vencimento escolhido: <strong>Dia {order.diaVencimento}</strong></div>
                            </div>

                            <div {...stylex.props(styles.infoBox)}>
                                <div style={{ fontSize: '12px', fontWeight: 800, color: '#5B708B', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <MapPin size={14} /> ENDEREÇO PARA ANÁLISE DE VAGA
                                </div>
                                <div style={{ fontWeight: 700 }}>
                                    {order.logradouro}, {order.numero}
                                    {order.complemento ? ` (${order.complemento})` : ''}
                                </div>
                                <div>{order.bairro} — {order.cidade}/{order.uf}</div>
                                <div>CEP: <strong>{order.cep}</strong></div>
                                {order.isCondominio && (
                                    <div style={{ color: '#0066CC', fontWeight: 600 }}>
                                        Condomínio: {order.nomeCondominio || 'Sim'}
                                    </div>
                                )}
                                {order.pontoReferencia && (
                                    <div style={{ fontSize: '13px', color: '#5B708B' }}>
                                        Ref.: {order.pontoReferencia}
                                    </div>
                                )}
                            </div>

                            <div {...stylex.props(styles.pixHighlight)}>
                                <div style={{ fontSize: '12px', fontWeight: 800, color: '#854D0E', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <Gift size={14} /> CHAVES PIX &amp; INDICAÇÃO
                                </div>
                                <div>
                                    <strong>PIX Cliente (R$ 100):</strong>
                                    <div style={{ color: '#0066CC', fontWeight: 700 }}>
                                        {order.clientePixTipo}: {order.clientePixChave}
                                    </div>
                                </div>

                                {order.indicacaoTipo !== 'NENHUMA' ? (
                                    <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #FCD34D' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 700, color: '#854D0E' }}>
                                            <Users size={14} />
                                            <span>
                                                {order.indicacaoTipo === 'INDICADOR'
                                                    ? 'Indicador (R$ 50)'
                                                    : 'Técnico (R$ 100)'}
                                                : {order.indicadorNome}
                                            </span>
                                        </div>
                                        <div style={{ fontWeight: 700, color: '#0F2342' }}>
                                            PIX: {order.indicadorPixTipo} — {order.indicadorPixChave}
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{ marginTop: '8px', fontSize: '13.5px', color: '#854D0E' }}>
                                        Sem indicação (acesso direto)
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Status dos Documentos */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', fontSize: '13.5px', color: '#15803D', fontWeight: 600 }}>
                            <FileCheck size={17} />
                            <span>Documentos recebidos:</span>
                            <span>✓ {order.documentos.rgFrente}</span>
                            <span>✓ {order.documentos.rgVerso}</span>
                            <span>✓ {order.documentos.selfie}</span>
                        </div>

                        {/* ==================== AÇÃO DA BKO (FILA 1) ==================== */}
                        {order.status === 'AGUARDANDO_BKO' && (
                            <div {...stylex.props(styles.actionPanel)}>
                                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', fontWeight: 800, color: '#0F2342', marginBottom: '12px' }}>
                                    🎧 Decisão da BKO — Verificação de Vaga ({order.operadoraNome})
                                </div>

                                {mode === null && (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                        <button
                                            type="button"
                                            onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: 'aprovar' }))}
                                            {...stylex.props(formStyles.btnGreen)}
                                        >
                                            <CheckCircle2 size={19} />
                                            <span>OK — Tem Vaga! (Aprovar)</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: 'sem_vaga' }))}
                                            {...stylex.props(formStyles.btnDangerOutline)}
                                        >
                                            <XCircle size={19} />
                                            <span>Não tem vaga (Voltar para o Vendedor)</span>
                                        </button>
                                    </div>
                                )}

                                {mode === 'aprovar' && (
                                    <div>
                                        <div {...stylex.props(formStyles.grid2)}>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>
                                                    Protocolo da Operadora (opcional)
                                                </label>
                                                <input
                                                    value={bkoProtocolo[order.id] || ''}
                                                    onChange={(e) => setBkoProtocolo((p) => ({ ...p, [order.id]: e.target.value }))}
                                                    placeholder="Ex: VIVO-2026-99812"
                                                    {...stylex.props(formStyles.input)}
                                                />
                                            </div>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>
                                                    Observação da BKO (opcional)
                                                </label>
                                                <input
                                                    value={bkoObs[order.id] || ''}
                                                    onChange={(e) => setBkoObs((p) => ({ ...p, [order.id]: e.target.value }))}
                                                    placeholder="Ex: Vaga confirmada na CTO da rua"
                                                    {...stylex.props(formStyles.input)}
                                                />
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
                                            <button
                                                type="button"
                                                onClick={() => handleApproveVaga(order)}
                                                {...stylex.props(formStyles.btnGreen)}
                                            >
                                                <CheckCircle2 size={18} />
                                                <span>Confirmar que Tem Vaga</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: null }))}
                                                {...stylex.props(formStyles.btnSecondary)}
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {mode === 'sem_vaga' && (
                                    <div>
                                        <div {...stylex.props(formStyles.grid2)}>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>
                                                    Motivo da indisponibilidade
                                                </label>
                                                <select
                                                    value={bkoMotivo[order.id] || MOTIVOS_SEM_VAGA[0]}
                                                    onChange={(e) => setBkoMotivo((p) => ({ ...p, [order.id]: e.target.value }))}
                                                    {...stylex.props(formStyles.select)}
                                                >
                                                    {MOTIVOS_SEM_VAGA.map((m) => (
                                                        <option key={m} value={m}>
                                                            {m}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>
                                                    Recado para o vendedor (opcional)
                                                </label>
                                                <input
                                                    value={bkoObs[order.id] || ''}
                                                    onChange={(e) => setBkoObs((p) => ({ ...p, [order.id]: e.target.value }))}
                                                    placeholder="Ex: Sugerir Nio ou Claro para este CEP"
                                                    {...stylex.props(formStyles.input)}
                                                />
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
                                            <button
                                                type="button"
                                                onClick={() => handleReturnNoVaga(order)}
                                                {...stylex.props(formStyles.btnDangerOutline)}
                                                style={{ backgroundColor: '#DC2626', color: '#FFFFFF' }}
                                            >
                                                <XCircle size={18} />
                                                <span>Devolver Pedido ao Vendedor</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: null }))}
                                                {...stylex.props(formStyles.btnSecondary)}
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ==================== AÇÃO DO VENDEDOR (FILA 2 — SEM VAGA) ==================== */}
                        {order.status === 'SEM_VAGA_VENDEDOR' && (
                            <div {...stylex.props(styles.vendorPanel)}>
                                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', fontWeight: 800, color: '#9A3412', marginBottom: '8px' }}>
                                    📞 Retorno ao Vendedor — Entrar em contato e sugerir Nova Operadora
                                </div>
                                <div style={{ fontSize: '14.5px', color: '#7C2D12', marginBottom: '14px' }}>
                                    <strong>Motivo da BKO:</strong> {order.motivoSemVaga}
                                    {order.bkoObservacao ? ` • Recado: ${order.bkoObservacao}` : ''}
                                </div>

                                <div {...stylex.props(formStyles.grid2)}>
                                    <div {...stylex.props(formStyles.field)}>
                                        <label {...stylex.props(formStyles.label)}>
                                            Sugerir nova operadora ao cliente
                                        </label>
                                        <select
                                            value={suggestedOp.id}
                                            onChange={(e) => {
                                                const opId = e.target.value;
                                                const opObj = OPERATORS.find((o) => o.id === opId);
                                                setVendorOpId((p) => ({ ...p, [order.id]: opId }));
                                                if (opObj) {
                                                    setVendorPlanId((p) => ({ ...p, [order.id]: opObj.plans[0].id }));
                                                }
                                            }}
                                            {...stylex.props(formStyles.select)}
                                        >
                                            {OPERATORS.filter((o) => o.id !== order.operadoraId).map((op) => (
                                                <option key={op.id} value={op.id}>
                                                    {op.featured ? '⭐ ' : ''}
                                                    {op.name} ({op.categoryLabel})
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div {...stylex.props(formStyles.field)}>
                                        <label {...stylex.props(formStyles.label)}>
                                            Novo pacote sugerido
                                        </label>
                                        <select
                                            value={suggestedPlan.id}
                                            onChange={(e) => setVendorPlanId((p) => ({ ...p, [order.id]: e.target.value }))}
                                            {...stylex.props(formStyles.select)}
                                        >
                                            {suggestedOp.plans.map((p) => (
                                                <option key={p.id} value={p.id}>
                                                    {p.name} — {p.price}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px' }}>
                                    <button
                                        type="button"
                                        onClick={() => copyWhatsappScript(order)}
                                        {...stylex.props(formStyles.btnSecondary)}
                                    >
                                        {copiedId === order.id ? <Check size={17} color="#15803D" /> : <Copy size={17} />}
                                        <span>
                                            {copiedId === order.id
                                                ? 'Mensagem copiada para enviar no WhatsApp!'
                                                : `Copiar mensagem WhatsApp para ${order.clienteNome}`}
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleVendorResubmit(order)}
                                        {...stylex.props(formStyles.btnPrimary)}
                                    >
                                        <RefreshCw size={17} />
                                        <span>Reenviar à Fila BKO com {suggestedOp.name}</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ==================== APROVADO PELA BKO (FILA 3) ==================== */}
                        {order.status === 'APROVADO_COM_VAGA' && (
                            <div {...stylex.props(styles.approvedPanel)}>
                                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', fontWeight: 800, color: '#166534' }}>
                                    ✅ Vaga Confirmada pela BKO!
                                </div>
                                <div style={{ fontSize: '14.5px', color: '#14532D', marginTop: '4px' }}>
                                    Protocolo Operadora: <strong>{order.bkoProtocoloOperadora}</strong>
                                    {order.bkoObservacao ? ` • ${order.bkoObservacao}` : ''}
                                </div>
                            </div>
                        )}

                        {/* Histórico */}
                        <div {...stylex.props(styles.historyBox)}>
                            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px', color: '#0F2342' }}>
                                <History size={15} />
                                <span>Histórico deste pedido</span>
                            </div>
                            {order.historico.map((h, i) => (
                                <div key={`${h.at}-${i}`} style={{ marginBottom: '3px' }}>
                                    <strong>[{h.at} • {h.actor}]</strong> {h.note}
                                </div>
                            ))}
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
