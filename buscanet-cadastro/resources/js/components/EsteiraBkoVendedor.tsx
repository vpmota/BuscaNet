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
    KanbanSquare,
} from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    BRAZIL_CITIES,
    OPERATORS,
    getOperatorsForCity,
    nowLabel,
    type OrderItem,
} from '../data/mockCatalog';

interface EsteiraBkoVendedorProps {
    orders: OrderItem[];
    onUpdateOrder: (updated: OrderItem) => void;
    onGoToKanban: (operatorId?: string) => void;
    onBackToMap: () => void;
}

const MOTIVOS_SEM_VAGA = [
    'Caixa da rua (CTO) sem porta/vaga disponível no momento',
    'CEP ou bairro ainda sem cobertura desta operadora',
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
        gap: '14px',
        marginBottom: '22px',
    },
    kpiBtn: {
        textAlign: 'left',
        backgroundColor: colors.bgPanel,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '18px',
        paddingRight: '18px',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
    },
    kpiActiveCyan: {
        borderColor: colors.cyan,
        backgroundColor: colors.cyanSoft,
    },
    kpiActiveOrange: {
        borderColor: colors.orange,
        backgroundColor: colors.orangeSoft,
    },
    kpiActiveFiber: {
        borderColor: colors.fiber,
        backgroundColor: colors.fiberSoft,
    },
    orderCard: {
        backgroundColor: colors.bgPanel,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        marginBottom: '18px',
    },
    cardTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '12px',
        paddingBottom: '12px',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: colors.border,
        marginBottom: '14px',
    },
    infoGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 900px)': '1fr',
        },
        gap: '12px',
        marginBottom: '14px',
    },
    infoBox: {
        backgroundColor: colors.bgInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.md,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
        fontSize: '13.5px',
        color: colors.textSoft,
    },
    pixBox: {
        backgroundColor: colors.goldSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        borderRadius: radii.md,
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
        fontSize: '13.5px',
        color: colors.white,
    },
    actionPanel: {
        marginTop: '14px',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: colors.cyanSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
    },
    vendorPanel: {
        marginTop: '14px',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: colors.orangeSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.orangeBorder,
    },
    historyBox: {
        marginTop: '12px',
        paddingTop: '10px',
        paddingBottom: '10px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.sm,
        backgroundColor: colors.bgInput,
        fontSize: '12.5px',
        color: colors.muted,
    },
});

export function EsteiraBkoVendedor({
    orders,
    onUpdateOrder,
    onGoToKanban,
    onBackToMap,
}: EsteiraBkoVendedorProps) {
    const [tab, setTab] = useState<'BKO' | 'VENDEDOR'>('BKO');
    const [bkoActionMode, setBkoActionMode] = useState<Record<string, 'aprovar' | 'sem_vaga' | null>>({});
    const [bkoProtocolo, setBkoProtocolo] = useState<Record<string, string>>({});
    const [bkoMotivo, setBkoMotivo] = useState<Record<string, string>>({});
    const [bkoObs, setBkoObs] = useState<Record<string, string>>({});
    const [vendorOpId, setVendorOpId] = useState<Record<string, string>>({});
    const [vendorPlanId, setVendorPlanId] = useState<Record<string, string>>({});
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [lastApprovedMsg, setLastApprovedMsg] = useState<{ protocolo: string; operadoraId: string; operadoraNome: string } | null>(null);

    const bkoList = orders.filter((o) => o.stage === 'BKO');
    const vendorList = orders.filter((o) => o.stage === 'VENDEDOR');
    const kanbanList = orders.filter((o) => o.stage === 'OPERADORA');

    const visibleOrders = tab === 'BKO' ? bkoList : vendorList;

    const handleApproveToOperatorQueue = (order: OrderItem) => {
        const protoOp =
            (bkoProtocolo[order.id] || '').trim() ||
            `${order.operadoraId.slice(0, 4).toUpperCase()}-2026-${Math.floor(10000 + Math.random() * 89999)}`;
        const obs = (bkoObs[order.id] || '').trim();
        const now = nowLabel();

        onUpdateOrder({
            ...order,
            stage: 'OPERADORA',
            kanbanStatus: 'EM_ANALISE',
            bkoProtocoloOperadora: protoOp,
            bkoObservacao: obs || 'Vaga confirmada pela BKO — enviado à fila de vendas da operadora.',
            motivoSemVaga: undefined,
            historico: [
                ...order.historico,
                {
                    at: now,
                    actor: 'BKO',
                    note: `OK — Tem vaga! Movido automaticamente para a fila da operadora ${order.operadoraNome} (Status Kanban: Em Análise • Protocolo ${protoOp}).`,
                },
            ],
        });
        setBkoActionMode((p) => ({ ...p, [order.id]: null }));
        setLastApprovedMsg({
            protocolo: order.protocolo,
            operadoraId: order.operadoraId,
            operadoraNome: order.operadoraNome,
        });
    };

    const handleReturnNoVaga = (order: OrderItem) => {
        const motivo = bkoMotivo[order.id] || MOTIVOS_SEM_VAGA[0];
        const obs = (bkoObs[order.id] || '').trim();
        const now = nowLabel();

        onUpdateOrder({
            ...order,
            stage: 'VENDEDOR',
            motivoSemVaga: motivo,
            bkoObservacao: obs,
            historico: [
                ...order.historico,
                {
                    at: now,
                    actor: 'BKO',
                    note: `Sem vaga na ${order.operadoraNome} (${motivo}). Devolvido ao vendedor para sugerir outra operadora em ${order.cidade}/${order.uf}.`,
                },
            ],
        });
        setBkoActionMode((p) => ({ ...p, [order.id]: null }));
        setTab('VENDEDOR');
    };

    const getCityOperators = (order: OrderItem) => {
        const city = BRAZIL_CITIES.find((c) => c.id === order.cidadeId);
        const ops = city ? getOperatorsForCity(city) : OPERATORS;
        return ops.filter((o) => o.id !== order.operadoraId);
    };

    const getSuggestedOp = (order: OrderItem) => {
        const alternatives = getCityOperators(order);
        const chosenId = vendorOpId[order.id];
        return alternatives.find((o) => o.id === chosenId) ?? alternatives[0] ?? OPERATORS[0];
    };

    const handleVendorResubmit = (order: OrderItem) => {
        const newOp = getSuggestedOp(order);
        const newPlan = newOp.plans.find((p) => p.id === vendorPlanId[order.id]) ?? newOp.plans[0];
        const now = nowLabel();

        onUpdateOrder({
            ...order,
            stage: 'BKO',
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
                    note: `Cliente em ${order.cidade}/${order.uf} aceitou migrar de ${order.operadoraNome} para ${newOp.name} (${newPlan.name}). Reenviado à Esteira BKO.`,
                },
            ],
        });
        setTab('BKO');
    };

    const copyWhatsappScript = (order: OrderItem) => {
        const newOp = getSuggestedOp(order);
        const newPlan = newOp.plans.find((p) => p.id === vendorPlanId[order.id]) ?? newOp.plans[0];
        const msg = `Olá ${order.clienteNome}! Aqui é da equipe Busca.net em ${order.cidade}/${order.uf}. A ${order.operadoraNome} está sem vaga na sua rua, mas temos a ${newOp.name} (${newPlan.name} por ${newPlan.price}) mantendo seus R$ 100 no PIX! Podemos seguir com ela?`;
        navigator.clipboard?.writeText(msg).catch(() => {});
        setCopiedId(order.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
                <div>
                    <div {...stylex.props(formStyles.stepTag)}>Triagem Operacional • BKO → Fila da Operadora</div>
                    <h1 {...stylex.props(formStyles.title)}>Esteira da BKO &amp; Retorno ao Vendedor</h1>
                    <p {...stylex.props(formStyles.subtitle)}>
                        A BKO dá <strong>OK (Tem vaga)</strong> e o pedido cai automaticamente na{' '}
                        <strong style={{ color: '#00E5B8' }}>Fila de Vendas da Operadora (Kanban)</strong>. Se não tiver vaga, volta para o Vendedor sugerir outra operadora da cidade.
                    </p>
                </div>
                <button type="button" onClick={onBackToMap} {...stylex.props(formStyles.btnSecondary)}>
                    + Novo Cadastro no Mapa
                </button>
            </div>

            {lastApprovedMsg && (
                <div {...stylex.props(formStyles.alertFiber)} style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span>
                        ✅ <strong>{lastApprovedMsg.protocolo}</strong> aprovado com vaga pela BKO e enviado para a fila da operadora <strong>{lastApprovedMsg.operadoraNome}</strong> (Status: <strong>Em Análise</strong>)!
                    </span>
                    <button
                        type="button"
                        onClick={() => onGoToKanban(lastApprovedMsg.operadoraId)}
                        {...stylex.props(formStyles.btnPrimary)}
                        style={{ minHeight: '38px', padding: '7px 14px', fontSize: '13px' }}
                    >
                        <KanbanSquare size={15} />
                        <span>Ver no Kanban ({lastApprovedMsg.operadoraNome})</span>
                    </button>
                </div>
            )}

            {/* KPIs clicáveis */}
            <div {...stylex.props(styles.kpiGrid)}>
                <button type="button" onClick={() => setTab('BKO')} {...stylex.props(styles.kpiBtn, tab === 'BKO' && styles.kpiActiveCyan)}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#14C8FF', fontSize: '12px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                            <Clock size={15} />
                            <span>1. FILA DA BKO</span>
                        </div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#F8FBFF', marginTop: '3px' }}>Analisar Vaga / Viabilidade</div>
                    </div>
                    <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '30px', color: '#14C8FF' }}>{bkoList.length}</strong>
                </button>

                <button type="button" onClick={() => setTab('VENDEDOR')} {...stylex.props(styles.kpiBtn, tab === 'VENDEDOR' && styles.kpiActiveOrange)}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#FB923C', fontSize: '12px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                            <PhoneCall size={15} />
                            <span>2. FILA DO VENDEDOR</span>
                        </div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#F8FBFF', marginTop: '3px' }}>Sem Vaga (Trocar Operadora)</div>
                    </div>
                    <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '30px', color: '#FB923C' }}>{vendorList.length}</strong>
                </button>

                <button type="button" onClick={() => onGoToKanban()} {...stylex.props(styles.kpiBtn, styles.kpiActiveFiber)}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#00E5B8', fontSize: '12px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                            <KanbanSquare size={15} />
                            <span>3. KANBAN OPERADORAS</span>
                        </div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#F8FBFF', marginTop: '3px' }}>Aprovados na Fila de Vendas →</div>
                    </div>
                    <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '30px', color: '#00E5B8' }}>{kanbanList.length}</strong>
                </button>
            </div>

            {visibleOrders.length === 0 && (
                <div {...stylex.props(formStyles.card)} style={{ textAlign: 'center', padding: '38px 20px' }}>
                    <p style={{ fontSize: '16px', fontWeight: 700, color: '#F8FBFF' }}>
                        Nenhum pedido nesta fila no momento.
                    </p>
                    <p style={{ fontSize: '14px', color: '#829EC2', marginTop: '6px' }}>
                        Clique em uma cidade no Mapa do Brasil para simular um novo cadastro ou acompanhe os pedidos aprovados no Kanban das Operadoras.
                    </p>
                </div>
            )}

            {visibleOrders.map((order) => {
                const mode = bkoActionMode[order.id] ?? null;
                const cityAlternatives = getCityOperators(order);
                const suggestedOp = getSuggestedOp(order);
                const suggestedPlan = suggestedOp.plans.find((p) => p.id === vendorPlanId[order.id]) ?? suggestedOp.plans[0];

                return (
                    <article key={order.id} {...stylex.props(styles.orderCard)}>
                        <div {...stylex.props(styles.cardTop)}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                    <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '18px', color: '#F8FBFF' }}>
                                        {order.protocolo}
                                    </strong>
                                    <span style={{ fontSize: '12px', padding: '3px 9px', borderRadius: '999px', backgroundColor: 'rgba(0,229,184,0.14)', color: '#00E5B8', fontWeight: 700 }}>
                                        📍 {order.cidade}/{order.uf} ({order.regiao})
                                    </span>
                                    <span style={{ fontSize: '12.5px', color: '#829EC2' }}>• {order.criadoEm}</span>
                                </div>
                                <div style={{ fontSize: '16px', fontWeight: 700, color: '#14C8FF', marginTop: '5px' }}>
                                    {order.operadoraNome} — {order.planoNome} ({order.planoPreco})
                                </div>
                            </div>
                        </div>

                        <div {...stylex.props(styles.infoGrid)}>
                            <div {...stylex.props(styles.infoBox)}>
                                <div style={{ fontSize: '11px', fontWeight: 700, color: '#829EC2', marginBottom: '5px' }}>CLIENTE</div>
                                <div style={{ fontWeight: 700, color: '#F8FBFF' }}>{order.clienteNome}</div>
                                <div>CPF: {order.clienteCpf}</div>
                                <div>WhatsApp: <strong style={{ color: '#F8FBFF' }}>{order.clienteWhatsapp}</strong></div>
                                <div>Vencimento: Dia {order.diaVencimento}</div>
                            </div>

                            <div {...stylex.props(styles.infoBox)}>
                                <div style={{ fontSize: '11px', fontWeight: 700, color: '#829EC2', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <MapPin size={12} /> ENDEREÇO ({order.cidade}/{order.uf})
                                </div>
                                <div style={{ fontWeight: 700, color: '#F8FBFF' }}>
                                    {order.logradouro}, {order.numero} {order.complemento && `(${order.complemento})`}
                                </div>
                                <div>{order.bairro} • CEP {order.cep}</div>
                                {order.isCondominio && <div style={{ color: '#14C8FF' }}>Condomínio: {order.nomeCondominio || 'Sim'}</div>}
                            </div>

                            <div {...stylex.props(styles.pixBox)}>
                                <div style={{ fontSize: '11px', fontWeight: 700, color: '#FFD426', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <Gift size={12} /> PIX &amp; INDICAÇÃO
                                </div>
                                <div>
                                    Cliente (R$ 100): <strong style={{ color: '#FFD426' }}>{order.clientePixTipo}: {order.clientePixChave}</strong>
                                </div>
                                {order.indicacaoTipo !== 'NENHUMA' ? (
                                    <div style={{ marginTop: '6px', paddingTop: '6px', borderTop: '1px solid rgba(255,212,38,0.28)', fontSize: '13px' }}>
                                        <Users size={12} style={{ display: 'inline', marginRight: '5px' }} />
                                        {order.indicacaoTipo === 'INDICADOR' ? 'Indicador (R$ 50)' : 'Técnico (R$ 100)'}:{' '}
                                        <strong>{order.indicadorNome}</strong> — PIX: {order.indicadorPixChave}
                                    </div>
                                ) : (
                                    <div style={{ marginTop: '6px', fontSize: '12.5px', color: '#C2D5EE' }}>Acesso direto (sem indicador)</div>
                                )}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', fontSize: '12.5px', color: '#6EE7B7' }}>
                            <FileCheck size={15} />
                            <span>Docs: ✓ {order.documentos.rgFrente} • ✓ {order.documentos.rgVerso} • ✓ {order.documentos.selfie}</span>
                        </div>

                        {/* DECISÃO BKO */}
                        {order.stage === 'BKO' && (
                            <div {...stylex.props(styles.actionPanel)}>
                                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '14.5px', fontWeight: 700, color: '#F8FBFF', marginBottom: '12px' }}>
                                    🎧 Mesa BKO — Conferência de Vaga ({order.operadoraNome} em {order.cidade}/{order.uf})
                                </div>

                                {mode === null && (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                        <button type="button" onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: 'aprovar' }))} {...stylex.props(formStyles.btnPrimary)}>
                                            <CheckCircle2 size={17} />
                                            <span>OK — Tem Vaga! Enviar p/ Fila da Operadora</span>
                                        </button>
                                        <button type="button" onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: 'sem_vaga' }))} {...stylex.props(formStyles.btnDangerOutline)}>
                                            <XCircle size={17} />
                                            <span>Sem Vaga (Devolver ao Vendedor)</span>
                                        </button>
                                    </div>
                                )}

                                {mode === 'aprovar' && (
                                    <div>
                                        <div {...stylex.props(formStyles.grid2)}>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>Protocolo da Operadora (opcional)</label>
                                                <input value={bkoProtocolo[order.id] || ''} onChange={(e) => setBkoProtocolo((p) => ({ ...p, [order.id]: e.target.value }))} placeholder="Ex: VIVO-2026-99104" {...stylex.props(formStyles.input)} />
                                            </div>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>Observação BKO</label>
                                                <input value={bkoObs[order.id] || ''} onChange={(e) => setBkoObs((p) => ({ ...p, [order.id]: e.target.value }))} placeholder="Vaga confirmada na CTO" {...stylex.props(formStyles.input)} />
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
                                            <button type="button" onClick={() => handleApproveToOperatorQueue(order)} {...stylex.props(formStyles.btnPrimary)}>
                                                <CheckCircle2 size={16} />
                                                <span>Confirmar Vaga e Enviar para Kanban ({order.operadoraNome})</span>
                                            </button>
                                            <button type="button" onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: null }))} {...stylex.props(formStyles.btnSecondary)}>
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {mode === 'sem_vaga' && (
                                    <div>
                                        <div {...stylex.props(formStyles.grid2)}>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>Motivo da indisponibilidade</label>
                                                <select value={bkoMotivo[order.id] || MOTIVOS_SEM_VAGA[0]} onChange={(e) => setBkoMotivo((p) => ({ ...p, [order.id]: e.target.value }))} {...stylex.props(formStyles.select)}>
                                                    {MOTIVOS_SEM_VAGA.map((m) => (
                                                        <option key={m} value={m} style={{ background: '#081730' }}>{m}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div {...stylex.props(formStyles.field)}>
                                                <label {...stylex.props(formStyles.label)}>Recado ao Vendedor</label>
                                                <input value={bkoObs[order.id] || ''} onChange={(e) => setBkoObs((p) => ({ ...p, [order.id]: e.target.value }))} placeholder="Sugerir provedor local ou outra operadora" {...stylex.props(formStyles.input)} />
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
                                            <button type="button" onClick={() => handleReturnNoVaga(order)} {...stylex.props(formStyles.btnDangerOutline)}>
                                                <XCircle size={16} />
                                                <span>Devolver ao Vendedor</span>
                                            </button>
                                            <button type="button" onClick={() => setBkoActionMode((p) => ({ ...p, [order.id]: null }))} {...stylex.props(formStyles.btnSecondary)}>
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* AÇÃO DO VENDEDOR (SEM VAGA) */}
                        {order.stage === 'VENDEDOR' && (
                            <div {...stylex.props(styles.vendorPanel)}>
                                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '14.5px', fontWeight: 700, color: '#FDBA74', marginBottom: '6px' }}>
                                    📞 Vendedor — Sugerir outra operadora disponível em {order.cidade}/{order.uf}
                                </div>
                                <div style={{ fontSize: '13.5px', color: '#FED7AA', marginBottom: '12px' }}>
                                    <strong>Motivo BKO:</strong> {order.motivoSemVaga}
                                    {order.bkoObservacao ? ` • ${order.bkoObservacao}` : ''}
                                </div>

                                <div {...stylex.props(formStyles.grid2)}>
                                    <div {...stylex.props(formStyles.field)}>
                                        <label {...stylex.props(formStyles.label)}>Nova operadora em {order.cidade}/{order.uf}</label>
                                        <select
                                            value={suggestedOp.id}
                                            onChange={(e) => {
                                                const id = e.target.value;
                                                const obj = cityAlternatives.find((o) => o.id === id);
                                                setVendorOpId((p) => ({ ...p, [order.id]: id }));
                                                if (obj) setVendorPlanId((p) => ({ ...p, [order.id]: obj.plans[0].id }));
                                            }}
                                            {...stylex.props(formStyles.select)}
                                        >
                                            {cityAlternatives.map((op) => (
                                                <option key={op.id} value={op.id} style={{ background: '#081730' }}>
                                                    {op.name} ({op.typeLabel})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div {...stylex.props(formStyles.field)}>
                                        <label {...stylex.props(formStyles.label)}>Novo Pacote</label>
                                        <select value={suggestedPlan.id} onChange={(e) => setVendorPlanId((p) => ({ ...p, [order.id]: e.target.value }))} {...stylex.props(formStyles.select)}>
                                            {suggestedOp.plans.map((p) => (
                                                <option key={p.id} value={p.id} style={{ background: '#081730' }}>
                                                    {p.name} — {p.price}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
                                    <button type="button" onClick={() => copyWhatsappScript(order)} {...stylex.props(formStyles.btnSecondary)}>
                                        {copiedId === order.id ? <Check size={16} color="#00E5B8" /> : <Copy size={16} />}
                                        <span>{copiedId === order.id ? 'Mensagem WhatsApp copiada!' : 'Copiar abordagem WhatsApp'}</span>
                                    </button>
                                    <button type="button" onClick={() => handleVendorResubmit(order)} {...stylex.props(formStyles.btnGold)}>
                                        <RefreshCw size={16} />
                                        <span>Reenviar à BKO com {suggestedOp.name}</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        <div {...stylex.props(styles.historyBox)}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#C2D5EE', fontWeight: 700, marginBottom: '4px' }}>
                                <History size={13} />
                                <span>Histórico</span>
                            </div>
                            {order.historico.map((h, idx) => (
                                <div key={`${h.at}-${idx}`}>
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
