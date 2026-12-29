import { useEffect, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Gift,
    KanbanSquare,
    Layers,
    MapPin,
    Users,
} from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    KANBAN_COLUMNS,
    OPERATORS,
    nowLabel,
    type KanbanStatus,
    type OrderItem,
} from '../data/mockCatalog';

interface KanbanOperadorasProps {
    orders: OrderItem[];
    initialOperatorFilter?: string | null;
    onUpdateOrder: (updated: OrderItem) => void;
}

const STATUS_ORDER: KanbanStatus[] = [
    'EM_ANALISE',
    'ANALISADA',
    'REVISAO_VENDA',
    'INSTALADA',
];

const styles = stylex.create({
    topBar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
        gap: '14px',
        marginBottom: '20px',
    },
    queueBar: {
        backgroundColor: colors.bgPanel,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '16px',
        paddingRight: '16px',
        marginBottom: '22px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
    },
    queuePills: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        alignItems: 'center',
    },
    queueBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        paddingTop: '8px',
        paddingBottom: '8px',
        paddingLeft: '13px',
        paddingRight: '13px',
        borderRadius: radii.md,
        backgroundColor: colors.bgInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        color: colors.textSoft,
        fontFamily: fonts.display,
        fontSize: '12.5px',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    queueBtnActive: {
        backgroundColor: colors.fiberSoft,
        borderColor: colors.fiber,
        color: colors.fiber,
    },
    queueCount: {
        paddingTop: '1px',
        paddingBottom: '1px',
        paddingLeft: '7px',
        paddingRight: '7px',
        borderRadius: radii.pill,
        backgroundColor: 'rgba(148, 190, 235, 0.16)',
        fontSize: '11px',
        color: colors.white,
    },
    boardGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(4, minmax(0, 1fr))',
            '@media (max-width: 1120px)': 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 640px)': '1fr',
        },
        gap: '14px',
        alignItems: 'start',
    },
    column: {
        backgroundColor: 'rgba(6, 17, 36, 0.84)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '12px',
        paddingRight: '12px',
        minHeight: '340px',
    },
    columnDragOver: {
        borderColor: colors.fiber,
        backgroundColor: 'rgba(0, 229, 184, 0.08)',
    },
    colHeader: {
        paddingBottom: '12px',
        marginBottom: '12px',
        borderBottomWidth: '2px',
        borderBottomStyle: 'solid',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '8px',
    },
    card: {
        backgroundColor: colors.bgPanelSolid,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.md,
        paddingTop: '13px',
        paddingBottom: '13px',
        paddingLeft: '13px',
        paddingRight: '13px',
        marginBottom: '10px',
        cursor: 'grab',
        transition: 'border-color 0.2s ease, transform 0.15s ease',
        ':hover': {
            borderColor: colors.cyanBorder,
        },
    },
    moveRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '6px',
        marginTop: '10px',
        paddingTop: '10px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: colors.border,
    },
    miniMoveBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        paddingTop: '5px',
        paddingBottom: '5px',
        paddingLeft: '9px',
        paddingRight: '9px',
        borderRadius: radii.sm,
        backgroundColor: 'rgba(20, 200, 255, 0.12)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        color: colors.cyan,
        fontFamily: fonts.display,
        fontSize: '11px',
        fontWeight: 700,
        cursor: 'pointer',
    },
    miniMoveBtnGreen: {
        backgroundColor: colors.fiberSoft,
        borderColor: colors.fiberBorder,
        color: colors.fiber,
    },
    swimlaneBox: {
        backgroundColor: colors.bgPanel,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        marginBottom: '20px',
    },
});

export function KanbanOperadoras({
    orders,
    initialOperatorFilter,
    onUpdateOrder,
}: KanbanOperadorasProps) {
    const [selectedOperatorId, setSelectedOperatorId] = useState<string>(initialOperatorFilter || 'TODAS');
    const [layoutMode, setLayoutMode] = useState<'colunas' | 'filas'>('colunas');
    const [draggedOrderId, setDraggedOrderId] = useState<string | null>(null);
    const [dragOverCol, setDragOverCol] = useState<string | null>(null);

    useEffect(() => {
        if (initialOperatorFilter) {
            setSelectedOperatorId(initialOperatorFilter);
        }
    }, [initialOperatorFilter]);

    const operatorOrders = orders.filter((o) => o.stage === 'OPERADORA');

    // Operadoras com pedidos ativos + as 5 grandes sempre visíveis nas abas de fila
    const activeOpIds = new Set<string>(['vivo', 'claro', 'tim', 'giga-plus', 'nio']);
    operatorOrders.forEach((o) => activeOpIds.add(o.operadoraId));
    const queueOperators = OPERATORS.filter((op) => activeOpIds.has(op.id));

    const filteredOrders =
        selectedOperatorId === 'TODAS'
            ? operatorOrders
            : operatorOrders.filter((o) => o.operadoraId === selectedOperatorId);

    const moveOrderStatus = (order: OrderItem, nextStatus: KanbanStatus) => {
        if (order.kanbanStatus === nextStatus) return;
        const colLabel = KANBAN_COLUMNS.find((c) => c.id === nextStatus)?.title ?? nextStatus;
        onUpdateOrder({
            ...order,
            kanbanStatus: nextStatus,
            historico: [
                ...order.historico,
                {
                    at: nowLabel(),
                    actor: `Fila ${order.operadoraNome}`,
                    note: `Status atualizado no Kanban para "${colLabel}".`,
                },
            ],
        });
    };

    const handleDropOnColumn = (targetStatus: KanbanStatus, fixedOpId?: string) => {
        if (!draggedOrderId) return;
        const target = operatorOrders.find((o) => o.id === draggedOrderId);
        if (target && (!fixedOpId || target.operadoraId === fixedOpId)) {
            moveOrderStatus(target, targetStatus);
        }
        setDraggedOrderId(null);
        setDragOverCol(null);
    };

    const renderKanbanCard = (order: OrderItem) => {
        const opObj = OPERATORS.find((o) => o.id === order.operadoraId);
        const accent = opObj?.accentColor ?? '#14C8FF';
        const curIdx = STATUS_ORDER.indexOf(order.kanbanStatus);
        const prevStatus = curIdx > 0 ? STATUS_ORDER[curIdx - 1] : null;
        const nextStatus = curIdx < STATUS_ORDER.length - 1 ? STATUS_ORDER[curIdx + 1] : null;
        const nextLabel = nextStatus ? KANBAN_COLUMNS.find((c) => c.id === nextStatus)?.title : null;

        return (
            <article
                key={order.id}
                draggable
                onDragStart={() => setDraggedOrderId(order.id)}
                onDragEnd={() => {
                    setDraggedOrderId(null);
                    setDragOverCol(null);
                }}
                {...stylex.props(styles.card)}
                style={{ borderLeft: `3px solid ${accent}` }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '12px', fontWeight: 700, color: accent }}>
                        {order.operadoraNome}
                    </span>
                    <span style={{ fontSize: '11px', color: '#829EC2', fontFamily: "'Space Grotesk', sans-serif" }}>
                        {order.protocolo}
                    </span>
                </div>

                <div style={{ fontWeight: 700, fontSize: '14.5px', color: '#F8FBFF' }}>
                    {order.clienteNome}
                </div>
                <div style={{ fontSize: '12.5px', color: '#C2D5EE', marginTop: '2px' }}>
                    {order.planoNome} • <strong style={{ color: '#FFD426' }}>{order.planoPreco}</strong>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#829EC2', marginTop: '6px' }}>
                    <MapPin size={12} color="#00E5B8" />
                    <span>{order.cidade}/{order.uf}</span>
                    {order.bkoProtocoloOperadora && (
                        <span>• #{order.bkoProtocoloOperadora}</span>
                    )}
                </div>

                <div style={{ marginTop: '8px', padding: '6px 8px', borderRadius: '6px', background: 'rgba(255, 212, 38, 0.08)', border: '1px solid rgba(255,212,38,0.22)', fontSize: '11.5px', color: '#FFD426' }}>
                    <Gift size={11} style={{ display: 'inline', marginRight: '5px' }} />
                    PIX Cliente: {order.clientePixChave}
                    {order.indicacaoTipo !== 'NENHUMA' && (
                        <div style={{ color: '#C2D5EE', marginTop: '2px' }}>
                            <Users size={11} style={{ display: 'inline', marginRight: '5px' }} />
                            {order.indicacaoTipo === 'INDICADOR' ? 'Indicador' : 'Técnico'}: {order.indicadorNome}
                        </div>
                    )}
                </div>

                {order.kanbanStatus === 'INSTALADA' && (
                    <div style={{ marginTop: '8px', fontSize: '11.5px', color: '#00E5B8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <CheckCircle2 size={13} />
                        <span>Fibra ativa • Pronta p/ ciclo PIX</span>
                    </div>
                )}

                <div {...stylex.props(styles.moveRow)}>
                    {prevStatus ? (
                        <button
                            type="button"
                            onClick={() => moveOrderStatus(order, prevStatus)}
                            {...stylex.props(styles.miniMoveBtn)}
                            title="Voltar etapa"
                        >
                            <ArrowLeft size={11} />
                            <span>Voltar</span>
                        </button>
                    ) : (
                        <span style={{ fontSize: '10.5px', color: '#829EC2' }}>Arraste ou avance</span>
                    )}

                    {nextStatus && (
                        <button
                            type="button"
                            onClick={() => moveOrderStatus(order, nextStatus)}
                            {...stylex.props(
                                styles.miniMoveBtn,
                                nextStatus === 'INSTALADA' && styles.miniMoveBtnGreen,
                            )}
                        >
                            <span>{nextLabel}</span>
                            <ArrowRight size={11} />
                        </button>
                    )}
                </div>
            </article>
        );
    };

    const renderFourColumns = (items: OrderItem[], laneKey: string, fixedOpId?: string) => (
        <div {...stylex.props(styles.boardGrid)}>
            {KANBAN_COLUMNS.map((col) => {
                const colItems = items.filter((o) => o.kanbanStatus === col.id);
                const dropId = `${laneKey}-${col.id}`;
                return (
                    <div
                        key={col.id}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragOverCol(dropId);
                        }}
                        onDragLeave={() => setDragOverCol(null)}
                        onDrop={() => handleDropOnColumn(col.id, fixedOpId)}
                        {...stylex.props(
                            styles.column,
                            dragOverCol === dropId && styles.columnDragOver,
                        )}
                    >
                        <div {...stylex.props(styles.colHeader)} style={{ borderBottomColor: col.accent }}>
                            <div>
                                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15px', fontWeight: 700, color: '#F8FBFF' }}>
                                    {col.title}
                                </div>
                                <div style={{ fontSize: '11.5px', color: '#829EC2', marginTop: '2px' }}>
                                    {col.subtitle}
                                </div>
                            </div>
                            <span
                                style={{
                                    padding: '2px 9px',
                                    borderRadius: '999px',
                                    backgroundColor: 'rgba(148, 190, 235, 0.14)',
                                    color: col.accent,
                                    fontFamily: "'Space Grotesk', sans-serif",
                                    fontSize: '13px',
                                    fontWeight: 700,
                                }}
                            >
                                {colItems.length}
                            </span>
                        </div>

                        {colItems.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '26px 10px', fontSize: '12.5px', color: '#829EC2', border: '1px dashed rgba(148,190,235,0.16)', borderRadius: '8px' }}>
                                Nenhuma venda em "{col.title}"
                            </div>
                        ) : (
                            colItems.map(renderKanbanCard)
                        )}
                    </div>
                );
            })}
        </div>
    );

    const operatorsWithSales = queueOperators.filter((op) =>
        operatorOrders.some((o) => o.operadoraId === op.id),
    );

    return (
        <div>
            <div {...stylex.props(styles.topBar)}>
                <div>
                    <div {...stylex.props(formStyles.stepTag)}>Esteira de Vendas por Operadora • Drag &amp; Drop</div>
                    <h1 {...stylex.props(formStyles.title)}>Kanban de Vendas por Operadora</h1>
                    <p {...stylex.props(formStyles.subtitle)}>
                        Cada operadora possui sua fila de vendas independente com os 4 status:{' '}
                        <strong style={{ color: '#14C8FF' }}>Em Análise</strong>,{' '}
                        <strong style={{ color: '#A78BFA' }}>Analisada</strong>,{' '}
                        <strong style={{ color: '#FB923C' }}>Revisão da Venda</strong> e{' '}
                        <strong style={{ color: '#00E5B8' }}>Instalada</strong>.
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        type="button"
                        onClick={() => setLayoutMode('colunas')}
                        {...stylex.props(
                            styles.queueBtn,
                            layoutMode === 'colunas' && styles.queueBtnActive,
                        )}
                    >
                        <KanbanSquare size={15} />
                        <span>Kanban por Operadora</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setLayoutMode('filas')}
                        {...stylex.props(
                            styles.queueBtn,
                            layoutMode === 'filas' && styles.queueBtnActive,
                        )}
                    >
                        <Layers size={15} />
                        <span>Todas as Filas (Swimlanes)</span>
                    </button>
                </div>
            </div>

            {/* Seletor de Filas por Operadora */}
            {layoutMode === 'colunas' && (
                <div {...stylex.props(styles.queueBar)}>
                    <div {...stylex.props(styles.queuePills)}>
                        <button
                            type="button"
                            onClick={() => setSelectedOperatorId('TODAS')}
                            {...stylex.props(
                                styles.queueBtn,
                                selectedOperatorId === 'TODAS' && styles.queueBtnActive,
                            )}
                        >
                            <span>Todas as Filas</span>
                            <span {...stylex.props(styles.queueCount)}>{operatorOrders.length}</span>
                        </button>

                        {queueOperators.map((op) => {
                            const count = operatorOrders.filter((o) => o.operadoraId === op.id).length;
                            const active = selectedOperatorId === op.id;
                            return (
                                <button
                                    key={op.id}
                                    type="button"
                                    onClick={() => setSelectedOperatorId(op.id)}
                                    {...stylex.props(styles.queueBtn, active && styles.queueBtnActive)}
                                >
                                    <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: op.accentColor }} />
                                    <span>{op.name}</span>
                                    <span {...stylex.props(styles.queueCount)}>{count}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {layoutMode === 'colunas' ? (
                renderFourColumns(filteredOrders, selectedOperatorId)
            ) : (
                <div>
                    {operatorsWithSales.map((op) => {
                        const laneOrders = operatorOrders.filter((o) => o.operadoraId === op.id);
                        return (
                            <section key={op.id} {...stylex.props(styles.swimlaneBox)}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ width: '12px', height: '12px', borderRadius: '999px', backgroundColor: op.accentColor }} />
                                        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '18px', fontWeight: 700, color: '#F8FBFF' }}>
                                            Fila {op.name}
                                        </h2>
                                        <span style={{ fontSize: '12px', color: '#829EC2' }}>({op.typeLabel})</span>
                                    </div>
                                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#00E5B8' }}>
                                        {laneOrders.length} venda(s) na fila
                                    </span>
                                </div>
                                {renderFourColumns(laneOrders, op.id, op.id)}
                            </section>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
