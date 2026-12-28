import { useEffect, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { colors, fonts } from './styles/tokens.stylex';
import { Navbar, type AppView } from './components/Navbar';
import { HomeOffers } from './components/HomeOffers';
import { SimpleCadastroFlow } from './components/SimpleCadastroFlow';
import { EsteiraBkoVendedor } from './components/EsteiraBkoVendedor';
import { LogoMark } from './components/LogoMark';
import {
    INITIAL_DEMO_ORDERS,
    OPERATORS,
    type OperatorItem,
    type OperatorPlan,
    type OrderItem,
} from './data/mockCatalog';

const STORAGE_KEY = 'buscanet_esteira_orders_v1';

const styles = stylex.create({
    shell: {
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: colors.bgPage,
    },
    main: {
        flex: 1,
        width: '100%',
        maxWidth: '1240px',
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(22px, 3.2vw, 36px)',
        paddingBottom: '56px',
        paddingLeft: 'clamp(14px, 3.5vw, 36px)',
        paddingRight: 'clamp(14px, 3.5vw, 36px)',
    },
    footer: {
        borderTopWidth: '1.5px',
        borderTopStyle: 'solid',
        borderTopColor: colors.border,
        backgroundColor: colors.bgCard,
        paddingTop: '24px',
        paddingBottom: '24px',
        paddingLeft: 'clamp(16px, 4vw, 44px)',
        paddingRight: 'clamp(16px, 4vw, 44px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '14px',
        fontFamily: fonts.body,
        fontSize: '14px',
        color: colors.textMuted,
    },
});

function loadInitialOrders(): OrderItem[] {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch {
        // fallback para pedidos de demonstração
    }
    return INITIAL_DEMO_ORDERS;
}

export function App() {
    const [view, setView] = useState<AppView>('inicio');
    const [selectedOperator, setSelectedOperator] = useState<OperatorItem>(OPERATORS[0]);
    const [selectedPlan, setSelectedPlan] = useState<OperatorPlan>(OPERATORS[0].plans[1] ?? OPERATORS[0].plans[0]);
    const [orders, setOrders] = useState<OrderItem[]>(loadInitialOrders);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
        } catch {
            // ignora erro de quota
        }
    }, [orders]);

    const handleSelectOffer = (op: OperatorItem, plan: OperatorPlan) => {
        setSelectedOperator(op);
        setSelectedPlan(plan);
        setView('cadastro');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOrderCreated = (newOrder: OrderItem) => {
        setOrders((prev) => [newOrder, ...prev]);
    };

    const handleUpdateOrder = (updated: OrderItem) => {
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    };

    const pendingBkoCount = orders.filter((o) => o.status === 'AGUARDANDO_BKO').length;
    const vendorReturnCount = orders.filter((o) => o.status === 'SEM_VAGA_VENDEDOR').length;

    return (
        <div {...stylex.props(styles.shell)}>
            <Navbar
                view={view}
                onViewChange={(v) => {
                    setView(v);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                pendingBkoCount={pendingBkoCount}
                vendorReturnCount={vendorReturnCount}
            />

            <main {...stylex.props(styles.main)}>
                {view === 'inicio' && <HomeOffers onSelectOffer={handleSelectOffer} />}

                {view === 'cadastro' && (
                    <SimpleCadastroFlow
                        operator={selectedOperator}
                        plan={selectedPlan}
                        onChangeOffer={() => {
                            setView('inicio');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        onOrderCreated={handleOrderCreated}
                        onGoToEsteira={() => {
                            setView('esteira');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    />
                )}

                {view === 'esteira' && (
                    <EsteiraBkoVendedor
                        orders={orders}
                        onUpdateOrder={handleUpdateOrder}
                        onNewCadastro={() => {
                            setView('inicio');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    />
                )}
            </main>

            <footer {...stylex.props(styles.footer)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <LogoMark />
                    <span>© 2026 • Internet fácil para toda a família • Bônus R$ 100 no PIX</span>
                </div>
                <div>Laravel + React/TypeScript + StyleX (Protótipo Gráfico)</div>
            </footer>
        </div>
    );
}
