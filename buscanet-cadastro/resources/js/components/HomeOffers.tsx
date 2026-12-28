import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    ArrowRight,
    CheckCircle2,
    Gift,
    Search,
    Sparkles,
    Wifi,
    PhoneCall,
} from 'lucide-react';
import { colors, fonts, radii, shadows } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    CATEGORY_TABS,
    OPERATORS,
    type OperatorItem,
    type OperatorPlan,
} from '../data/mockCatalog';

interface HomeOffersProps {
    onSelectOffer: (operator: OperatorItem, plan: OperatorPlan) => void;
}

const styles = stylex.create({
    hero: {
        backgroundImage: 'linear-gradient(135deg, #FFFFFF 0%, #E8F4FD 60%, #FFF9E6 100%)',
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.xl,
        boxShadow: shadows.card,
        paddingTop: 'clamp(26px, 4vw, 44px)',
        paddingBottom: 'clamp(26px, 4vw, 44px)',
        paddingLeft: 'clamp(20px, 4vw, 44px)',
        paddingRight: 'clamp(20px, 4vw, 44px)',
        marginBottom: '30px',
    },
    heroBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        paddingTop: '7px',
        paddingBottom: '7px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.pill,
        backgroundColor: colors.bgTintGold,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        color: colors.goldText,
        fontFamily: fonts.display,
        fontSize: '14px',
        fontWeight: 700,
        marginBottom: '14px',
    },
    heroTitle: {
        fontFamily: fonts.display,
        fontSize: 'clamp(26px, 3.6vw, 42px)',
        fontWeight: 800,
        color: colors.textPrimary,
        lineHeight: 1.15,
        maxWidth: '780px',
    },
    heroSub: {
        marginTop: '12px',
        fontSize: '18px',
        color: colors.textSecondary,
        maxWidth: '720px',
        lineHeight: 1.55,
    },
    stepsBar: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 820px)': '1fr',
        },
        gap: '14px',
        marginTop: '24px',
    },
    stepMini: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backgroundColor: colors.bgCard,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.md,
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '16px',
        paddingRight: '16px',
    },
    stepNum: {
        width: '36px',
        height: '36px',
        borderRadius: radii.pill,
        backgroundColor: colors.brandBlue,
        color: colors.white,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: fonts.display,
        fontSize: '16px',
        fontWeight: 800,
        flexShrink: 0,
    },
    sectionTitleRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '18px',
        marginTop: '10px',
    },
    sectionH2: {
        fontFamily: fonts.display,
        fontSize: 'clamp(22px, 2.4vw, 28px)',
        fontWeight: 800,
        color: colors.textPrimary,
    },
    promoGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(auto-fill, minmax(285px, 1fr))',
            '@media (max-width: 640px)': '1fr',
        },
        gap: '18px',
        marginBottom: '36px',
    },
    promoCard: {
        backgroundColor: colors.bgCard,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        boxShadow: shadows.card,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        ':hover': {
            transform: 'translateY(-3px)',
            boxShadow: shadows.cardHover,
        },
    },
    promoTopBand: {
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '20px',
        paddingRight: '20px',
        color: colors.white,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '10px',
    },
    promoBody: {
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
    },
    speedText: {
        fontFamily: fonts.display,
        fontSize: '30px',
        fontWeight: 800,
        color: colors.textPrimary,
        lineHeight: 1.05,
    },
    priceText: {
        fontFamily: fonts.display,
        fontSize: '24px',
        fontWeight: 800,
        color: colors.brandBlue,
    },
    benefitItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14.5px',
        color: colors.textSecondary,
        marginBottom: '6px',
    },
    pixRibbon: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        paddingTop: '9px',
        paddingBottom: '9px',
        paddingLeft: '12px',
        paddingRight: '12px',
        borderRadius: radii.sm,
        backgroundColor: colors.bgTintGold,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        color: colors.goldText,
        fontSize: '13.5px',
        fontWeight: 700,
    },
    filterBox: {
        backgroundColor: colors.bgCard,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        marginBottom: '22px',
        boxShadow: shadows.card,
    },
    searchWrap: {
        position: 'relative',
        marginTop: '14px',
    },
    searchIcon: {
        position: 'absolute',
        left: '16px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: colors.textMuted,
        pointerEvents: 'none',
    },
    operatorCard: {
        backgroundColor: colors.bgCard,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.lg,
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        boxShadow: shadows.card,
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
    },
    planRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: colors.bgSoft,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
    },
    opCatalogGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 920px)': '1fr',
        },
        gap: '18px',
    },
});

export function HomeOffers({ onSelectOffer }: HomeOffersProps) {
    const [activeTab, setActiveTab] = useState<'DESTAQUE' | 'TODAS' | 'FIBRA' | 'MOVEL' | 'SATELITE'>('DESTAQUE');
    const [search, setSearch] = useState('');

    // As 5 propagandas principais no topo (Vivo, Claro, TIM, Giga+, Nio)
    const featuredPromos = OPERATORS.filter((op) => op.featured).map((op) => {
        const highlightPlan = op.plans.find((p) => p.badge) ?? op.plans[0];
        return { op, plan: highlightPlan };
    });

    const filteredOperators = OPERATORS.filter((op) => {
        const matchesTab =
            activeTab === 'TODAS' ||
            (activeTab === 'DESTAQUE' && Boolean(op.featured)) ||
            (activeTab === 'FIBRA' && (op.category === 'NACIONAL' || op.category === 'REGIONAL')) ||
            (activeTab === 'MOVEL' && op.category === 'MVNO') ||
            (activeTab === 'SATELITE' && op.category === 'SATELITE');

        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            op.name.toLowerCase().includes(q) ||
            op.shortName.toLowerCase().includes(q) ||
            op.tagline.toLowerCase().includes(q) ||
            op.plans.some((p) => p.name.toLowerCase().includes(q));

        return matchesTab && matchesSearch;
    });

    return (
        <div>
            {/* ==================== BOAS-VINDAS SIMPLES E CLARAS ==================== */}
            <section {...stylex.props(styles.hero)}>
                <div {...stylex.props(styles.heroBadge)}>
                    <Gift size={17} />
                    <span>Fácil de contratar • Ganhe R$ 100 no PIX após a instalação!</span>
                </div>

                <h1 {...stylex.props(styles.heroTitle)}>
                    Escolha a melhor internet para a sua casa, sem complicação.
                </h1>
                <p {...stylex.props(styles.heroSub)}>
                    Veja abaixo as promoções da <strong>Vivo, Claro, TIM, Giga+, Nio</strong> e
                    outras operadoras. É só escolher a que você gostar e preencher seus dados — nós
                    verificamos se tem vaga na sua rua e cuidamos de tudo para você!
                </p>

                <div {...stylex.props(styles.stepsBar)}>
                    <div {...stylex.props(styles.stepMini)}>
                        <span {...stylex.props(styles.stepNum)}>1</span>
                        <div>
                            <strong style={{ display: 'block', fontSize: '15.5px' }}>
                                Escolha sua promoção
                            </strong>
                            <span style={{ fontSize: '13.5px', color: '#5B708B' }}>
                                Clique no botão azul da oferta que preferir
                            </span>
                        </div>
                    </div>
                    <div {...stylex.props(styles.stepMini)}>
                        <span {...stylex.props(styles.stepNum)}>2</span>
                        <div>
                            <strong style={{ display: 'block', fontSize: '15.5px' }}>
                                Preencha seu cadastro
                            </strong>
                            <span style={{ fontSize: '13.5px', color: '#5B708B' }}>
                                Dados simples, seu PIX e quem indicou (se tiver)
                            </span>
                        </div>
                    </div>
                    <div {...stylex.props(styles.stepMini)}>
                        <span {...stylex.props(styles.stepNum)}>3</span>
                        <div>
                            <strong style={{ display: 'block', fontSize: '15.5px' }}>
                                Nossa equipe verifica a vaga
                            </strong>
                            <span style={{ fontSize: '13.5px', color: '#5B708B' }}>
                                Se não houver vaga, sugerimos outra operadora na hora
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== PROPAGANDAS EM DESTAQUE (5 GRANDES) ==================== */}
            <div {...stylex.props(styles.sectionTitleRow)}>
                <div>
                    <h2 {...stylex.props(styles.sectionH2)}>
                        📢 Promoções em Destaque Hoje
                    </h2>
                    <p style={{ fontSize: '15.5px', color: '#334E68', marginTop: '4px' }}>
                        Toque em qualquer propaganda abaixo para fazer seu cadastro rapidinho:
                    </p>
                </div>
            </div>

            <section {...stylex.props(styles.promoGrid)}>
                {featuredPromos.map(({ op, plan }) => (
                    <article key={op.id} {...stylex.props(styles.promoCard)}>
                        <div
                            {...stylex.props(styles.promoTopBand)}
                            style={{ backgroundColor: op.accentColor }}
                        >
                            <div>
                                <div
                                    style={{
                                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                                        fontSize: '20px',
                                        fontWeight: 800,
                                        letterSpacing: '0.02em',
                                    }}
                                >
                                    {op.name}
                                </div>
                                <div style={{ fontSize: '13px', opacity: 0.92, marginTop: '3px' }}>
                                    {op.promoHeadline}
                                </div>
                            </div>
                            {plan.badge && (
                                <span
                                    style={{
                                        backgroundColor: '#FEF08A',
                                        color: '#0F2342',
                                        fontSize: '12px',
                                        fontWeight: 800,
                                        padding: '4px 10px',
                                        borderRadius: '999px',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {plan.badge}
                                </span>
                            )}
                        </div>

                        <div {...stylex.props(styles.promoBody)}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '12px' }}>
                                    <span {...stylex.props(styles.speedText)}>{plan.speed}</span>
                                    <span {...stylex.props(styles.priceText)}>{plan.price}</span>
                                </div>

                                <div style={{ marginBottom: '12px' }}>
                                    {plan.benefits.map((b) => (
                                        <div key={b} {...stylex.props(styles.benefitItem)}>
                                            <CheckCircle2 size={17} color="#15803D" style={{ flexShrink: 0 }} />
                                            <span>{b}</span>
                                        </div>
                                    ))}
                                </div>

                                <div {...stylex.props(styles.pixRibbon)}>
                                    <Sparkles size={16} />
                                    <span>Bônus de R$ 100 no PIX após instalação!</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => onSelectOffer(op, plan)}
                                {...stylex.props(formStyles.btnPrimary)}
                                style={{ width: '100%' }}
                            >
                                <span>Quero esta Promoção</span>
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </article>
                ))}
            </section>

            {/* ==================== TODAS AS OPERADORAS E PACOTES ==================== */}
            <div {...stylex.props(styles.sectionTitleRow)}>
                <div>
                    <h2 {...stylex.props(styles.sectionH2)}>
                        📡 Todas as Operadoras e Pacotes Disponíveis
                    </h2>
                    <p style={{ fontSize: '15.5px', color: '#334E68', marginTop: '4px' }}>
                        Escolha uma categoria ou digite o nome da operadora que você procura.
                    </p>
                </div>
            </div>

            <div {...stylex.props(styles.filterBox)}>
                <div {...stylex.props(formStyles.pillRow)}>
                    {CATEGORY_TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            {...stylex.props(
                                formStyles.pillOption,
                                activeTab === tab.id && formStyles.pillOptionActive,
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div {...stylex.props(styles.searchWrap)}>
                    <span {...stylex.props(styles.searchIcon)}>
                        <Search size={19} />
                    </span>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Procurar operadora ou pacote (ex: Vivo, Claro, TIM, Giga+, Nio, Starlink)..."
                        {...stylex.props(formStyles.input)}
                        style={{ paddingLeft: '46px' }}
                    />
                </div>
            </div>

            <div {...stylex.props(styles.opCatalogGrid)}>
                {filteredOperators.map((op) => (
                    <article key={op.id} {...stylex.props(styles.operatorCard)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span
                                    style={{
                                        backgroundColor: op.accentColor,
                                        color: '#FFFFFF',
                                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                                        fontWeight: 800,
                                        fontSize: '14px',
                                        padding: '8px 14px',
                                        borderRadius: '10px',
                                    }}
                                >
                                    {op.shortName}
                                </span>
                                <div>
                                    <h3
                                        style={{
                                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                                            fontSize: '19px',
                                            fontWeight: 800,
                                            color: '#0F2342',
                                        }}
                                    >
                                        {op.name}
                                    </h3>
                                    <div style={{ fontSize: '13.5px', color: '#5B708B', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Wifi size={14} color={op.accentColor} />
                                        <span>{op.tech}</span>
                                    </div>
                                </div>
                            </div>

                            <span
                                style={{
                                    backgroundColor: op.softBg,
                                    color: op.accentColor,
                                    fontSize: '12.5px',
                                    fontWeight: 700,
                                    padding: '5px 12px',
                                    borderRadius: '999px',
                                }}
                            >
                                {op.categoryLabel}
                            </span>
                        </div>

                        <p style={{ fontSize: '15px', color: '#334E68' }}>{op.tagline}</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {op.plans.map((plan) => (
                                <div key={plan.id} {...stylex.props(styles.planRow)}>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '16px', color: '#0F2342' }}>
                                            {plan.name}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#334E68', marginTop: '2px' }}>
                                            <strong>{plan.speed}</strong> •{' '}
                                            <strong style={{ color: '#0066CC', fontSize: '16px' }}>
                                                {plan.price}
                                            </strong>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => onSelectOffer(op, plan)}
                                        {...stylex.props(formStyles.btnPrimary)}
                                        style={{ minHeight: '44px', padding: '9px 18px', fontSize: '14.5px' }}
                                    >
                                        <span>Escolher</span>
                                        <ArrowRight size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </article>
                ))}
            </div>

            {filteredOperators.length === 0 && (
                <div {...stylex.props(formStyles.card)} style={{ textAlign: 'center' }}>
                    <PhoneCall size={32} color="#0066CC" style={{ marginBottom: '10px' }} />
                    <p style={{ fontSize: '17px', fontWeight: 600 }}>
                        Não encontramos nenhuma operadora com "{search}".
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setSearch('');
                            setActiveTab('TODAS');
                        }}
                        {...stylex.props(formStyles.btnSecondary)}
                        style={{ marginTop: '14px' }}
                    >
                        Mostrar todas as 25 operadoras
                    </button>
                </div>
            )}
        </div>
    );
}
