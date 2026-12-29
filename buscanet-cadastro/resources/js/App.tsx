import { useEffect, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { colors, fonts } from './styles/tokens.stylex';
import { Navbar, type AppView } from './components/Navbar';
import { HomeBrazilMap } from './components/HomeBrazilMap';
import { CityCadastroFlow } from './components/CityCadastroFlow';
import { EsteiraBkoVendedor } from './components/EsteiraBkoVendedor';
import { KanbanOperadoras } from './components/KanbanOperadoras';
import { LogoMark } from './components/LogoMark';
import {
    BRAZIL_CITIES,
    INITIAL_DEMO_ORDERS,
    type CityHub,
    type OrderItem,
} from './data/mockCatalog';

const STORAGE_KEY = 'buscanet_futurista_orders_v2';

const styles = stylex.create({
    shell: {
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: colors.bgSpace,
        backgroundImage:
            'radial-gradient(circle at 18% 8%, rgba(20, 200, 255, 0.08) 0%, transparent 40%), radial-gradient(circle at 86% 18%, rgba(0, 229, 184, 0.09) 0%, transparent 42%)',
    },
    main: {
        flex: 1,
        width: '100%',
        maxWidth: '1380px',
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(20px, 3vw, 32px)',
        paddingBottom: '56px',
        paddingLeft: 'clamp(14px, 3vw, 36px)',
        paddingRight: 'clamp(14px, 3vw, 36px)',
    },
    footer: {
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: colors.border,
        backgroundColor: 'rgba(3, 9, 22, 0.94)',
        paddingTop: '22px',
        paddingBottom: '22px',
        paddingLeft: 'clamp(16px, 4vw, 44px)',
        paddingRight: 'clamp(16px, 4vw, 44px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '14px',
        fontFamily: fonts.display,
        fontSize: '12px',
        letterSpacing: '0.08em',
        color: colors.muted,
    },
});

function loadOrders(): OrderItem[] {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch {
        // usa dados iniciais
    }
    return INITIAL_DEMO_ORDERS;
}

export function App() {
    const [view, setView] = useState<AppView>('mapa');
    const [selectedCity, setSelectedCity] = useState<CityHub>(BRAZIL_CITIES[2]); // Palmas/TO
    const [orders, setOrders] = useState<OrderItem[]>(loadOrders);
    const [kanbanOperatorFilter, setKanbanOperatorFilter] = useState<string | null>(null);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
        } catch {
            // ignora erro de quota
        }
    }, [orders]);

    const handleSelectCity = (city: CityHub) => {
        setSelectedCity(city);
        setView('cadastro');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOrderCreated = (order: OrderItem) => {
        setOrders((prev) => [order, ...prev]);
    };

    const handleUpdateOrder = (updated: OrderItem) => {
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    };

    const handleGoToKanban = (operatorId?: string) => {
        setKanbanOperatorFilter(operatorId || 'TODAS');
        setView('kanban');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const bkoCount = orders.filter((o) => o.stage === 'BKO' || o.stage === 'VENDEDOR').length;
    const kanbanCount = orders.filter((o) => o.stage === 'OPERADORA').length;

    return (
        <div {...stylex.props(styles.shell)}>
            <Navbar
                view={view}
                onViewChange={(v) => {
                    setView(v);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                bkoCount={bkoCount}
                kanbanCount={kanbanCount}
            />

            <main {...stylex.props(styles.main)}>
                {view === 'mapa' && <HomeBrazilMap onSelectCity={handleSelectCity} />}

                {view === 'cadastro' && (
                    <CityCadastroFlow
                        city={selectedCity}
                        onBackToMap={() => {
                            setView('mapa');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        onOrderCreated={handleOrderCreated}
                        onGoToBko={() => {
                            setView('bko');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    />
                )}

                {view === 'bko' && (
                    <EsteiraBkoVendedor
                        orders={orders}
                        onUpdateOrder={handleUpdateOrder}
                        onGoToKanban={handleGoToKanban}
                        onBackToMap={() => {
                            setView('mapa');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    />
                )}

                {view === 'kanban' && (
                    <KanbanOperadoras
                        orders={orders}
                        initialOperatorFilter={kanbanOperatorFilter}
                        onUpdateOrder={handleUpdateOrder}
                    />
                )}
            </main>

            <footer {...stylex.props(styles.footer)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <LogoMark />
                    <span>© 2026 • FIBRA ÓPTICA NACIONAL • PROVEDORES DE BAIRRO &amp; OPERADORAS</span>
                </div>
                <div>LARAVEL + REACT/TYPESCRIPT + STYLEX • MAPA → CADASTRO → BKO → KANBAN</div>
            </footer>
        </div>
    );
}
