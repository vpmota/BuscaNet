import { useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    ArrowRight,
    MapPin,
    Pause,
    Play,
    Radio,
    Search,
    Sparkles,
    Wifi,
} from 'lucide-react';
import { colors, fonts, radii, shadows } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    BRAZIL_CITIES,
    type BrazilRegion,
    type CityHub,
} from '../data/mockCatalog';

interface HomeBrazilMapProps {
    onSelectCity: (city: CityHub) => void;
}

const REGIONS: Array<'Todas' | BrazilRegion> = [
    'Todas',
    'Norte',
    'Nordeste',
    'Centro-Oeste',
    'Sudeste',
    'Sul',
];

// Conexões luminosas de fibra entre hubs do Brasil (inspiradas no frame 00:03 do vídeo)
const FIBER_LINKS: Array<[string, string, string]> = [
    ['manaus-am', 'belem-pa', '#00E5B8'],
    ['belem-pa', 'fortaleza-ce', '#14C8FF'],
    ['belem-pa', 'palmas-to', '#00E5B8'],
    ['manaus-am', 'cuiaba-mt', '#00E5B8'],
    ['palmas-to', 'brasilia-df', '#FFD426'],
    ['fortaleza-ce', 'recife-pe', '#FFD426'],
    ['recife-pe', 'salvador-ba', '#14C8FF'],
    ['salvador-ba', 'brasilia-df', '#FFD426'],
    ['cuiaba-mt', 'goiania-go', '#14C8FF'],
    ['brasilia-df', 'bh-mg', '#FFD426'],
    ['goiania-go', 'sp-sp', '#00E5B8'],
    ['bh-mg', 'rj-rj', '#FFD426'],
    ['rj-rj', 'cachoeiras-rj', '#00E5B8'],
    ['bh-mg', 'sp-sp', '#14C8FF'],
    ['sp-sp', 'rj-rj', '#FFD426'],
    ['sp-sp', 'curitiba-pr', '#00E5B8'],
    ['curitiba-pr', 'floripa-sc', '#14C8FF'],
    ['floripa-sc', 'poa-rs', '#FFD426'],
];

const styles = stylex.create({
    heroSection: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'minmax(0, 1.35fr) 260px',
            '@media (max-width: 900px)': '1fr',
        },
        gap: '24px',
        alignItems: 'center',
        backgroundImage:
            'radial-gradient(circle at 78% 25%, rgba(0, 229, 184, 0.16) 0%, rgba(8, 22, 46, 0.90) 55%, rgba(3, 9, 22, 0.96) 100%)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.fiberBorder,
        borderRadius: radii.xl,
        boxShadow: shadows.glowFiber,
        paddingTop: 'clamp(22px, 3vw, 34px)',
        paddingBottom: 'clamp(22px, 3vw, 34px)',
        paddingLeft: 'clamp(20px, 3.5vw, 38px)',
        paddingRight: 'clamp(20px, 3.5vw, 38px)',
        marginBottom: '26px',
        position: 'relative',
        overflow: 'hidden',
    },
    heroBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        paddingTop: '6px',
        paddingBottom: '6px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.pill,
        backgroundColor: colors.fiberSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.fiberBorder,
        color: colors.fiber,
        fontFamily: fonts.display,
        fontSize: '12px',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        marginBottom: '14px',
    },
    heroTitle: {
        fontFamily: fonts.display,
        fontSize: 'clamp(28px, 3.8vw, 46px)',
        fontWeight: 700,
        lineHeight: 1.08,
        color: colors.white,
        marginBottom: '14px',
    },
    heroSub: {
        fontSize: '16px',
        color: colors.textSoft,
        maxWidth: '640px',
        lineHeight: 1.6,
        marginBottom: '20px',
    },
    heroStats: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 600px)': '1fr',
        },
        gap: '12px',
        maxWidth: '620px',
    },
    statBox: {
        backgroundColor: 'rgba(3, 9, 22, 0.72)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.md,
        paddingTop: '11px',
        paddingBottom: '11px',
        paddingLeft: '14px',
        paddingRight: '14px',
    },
    videoFrame: {
        position: 'relative',
        width: {
            default: '240px',
            '@media (max-width: 900px)': '220px',
        },
        height: '330px',
        marginLeft: 'auto',
        marginRight: 'auto',
        borderRadius: radii.lg,
        overflow: 'hidden',
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.fiberBorder,
        boxShadow: '0 0 36px rgba(0, 229, 184, 0.28)',
        backgroundColor: '#02060F',
    },
    videoEl: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
    },
    videoOverlay: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingTop: '24px',
        paddingBottom: '10px',
        paddingLeft: '12px',
        paddingRight: '12px',
        backgroundImage: 'linear-gradient(180deg, transparent 0%, rgba(3, 9, 22, 0.94) 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '8px',
    },
    videoBtn: {
        width: '32px',
        height: '32px',
        borderRadius: radii.pill,
        backgroundColor: 'rgba(0, 229, 184, 0.22)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.fiber,
        color: colors.fiber,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
    },
    mapWorkspace: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
            '@media (max-width: 1020px)': '1fr',
        },
        gap: '22px',
        alignItems: 'start',
    },
    mapPanel: {
        backgroundImage:
            'radial-gradient(circle at 52% 44%, rgba(0, 229, 184, 0.14) 0%, rgba(8, 22, 46, 0.88) 58%, rgba(3, 9, 22, 0.95) 100%)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        borderRadius: radii.xl,
        boxShadow: shadows.glowCyan,
        paddingTop: '22px',
        paddingBottom: '22px',
        paddingLeft: '22px',
        paddingRight: '22px',
    },
    mapSvgWrap: {
        width: '100%',
        maxWidth: '540px',
        marginLeft: 'auto',
        marginRight: 'auto',
        position: 'relative',
    },
    hoverTelemetry: {
        marginTop: '14px',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: 'rgba(3, 9, 22, 0.82)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.fiberBorder,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
    },
    listPanel: {
        backgroundColor: colors.bgPanel,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        borderRadius: radii.xl,
        backdropFilter: 'blur(18px)',
        paddingTop: '22px',
        paddingBottom: '22px',
        paddingLeft: '20px',
        paddingRight: '20px',
    },
    cityList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxHeight: '500px',
        overflowY: 'auto',
        paddingRight: '4px',
        marginTop: '14px',
    },
    cityRow: {
        textAlign: 'left',
        width: '100%',
        paddingTop: '13px',
        paddingBottom: '13px',
        paddingLeft: '15px',
        paddingRight: '15px',
        borderRadius: radii.md,
        backgroundColor: {
            default: colors.bgInput,
            ':hover': colors.bgCardHover,
        },
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: {
            default: colors.border,
            ':hover': colors.fiber,
        },
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        transition: 'all 0.2s ease',
    },
    cityRowHovered: {
        borderColor: colors.fiber,
        backgroundColor: colors.bgCardHover,
    },
    searchWrap: {
        position: 'relative',
        marginTop: '12px',
    },
    searchIcon: {
        position: 'absolute',
        left: '14px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: colors.muted,
        pointerEvents: 'none',
    },
});

export function HomeBrazilMap({ onSelectCity }: HomeBrazilMapProps) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [playing, setPlaying] = useState(true);
    const [regionFilter, setRegionFilter] = useState<'Todas' | BrazilRegion>('Todas');
    const [query, setQuery] = useState('');
    const [hoveredCity, setHoveredCity] = useState<CityHub>(BRAZIL_CITIES[2]); // Palmas default preview

    const toggleVideo = () => {
        const v = videoRef.current;
        if (!v) return;
        if (v.paused) {
            v.play().catch(() => {});
            setPlaying(true);
        } else {
            v.pause();
            setPlaying(false);
        }
    };

    const filteredCities = BRAZIL_CITIES.filter((c) => {
        const matchReg = regionFilter === 'Todas' || c.region === regionFilter;
        const q = query.trim().toLowerCase();
        const matchQ =
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.uf.toLowerCase().includes(q) ||
            c.region.toLowerCase().includes(q) ||
            c.localProviderHighlight.toLowerCase().includes(q);
        return matchReg && matchQ;
    });

    const cityById = (id: string) => BRAZIL_CITIES.find((c) => c.id === id);

    return (
        <div>
            {/* ==================== HERO FUTURISTA COM VÍDEO DA FIBRA DE LUZ ==================== */}
            <section {...stylex.props(styles.heroSection)}>
                <div>
                    <div {...stylex.props(styles.heroBadge)}>
                        <Radio size={14} />
                        <span>Cobertura Nacional • Provedores de Bairro &amp; Grandes Operadoras</span>
                    </div>

                    <h1 {...stylex.props(styles.heroTitle)}>
                        Clique na sua{' '}
                        <span style={{ color: '#00E5B8' }}>Cidade no Mapa</span> e Descubra a Fibra
                        Ideal
                    </h1>

                    <p {...stylex.props(styles.heroSub)}>
                        Cada região do Brasil tem seus <strong>provedores de bairro</strong> e{' '}
                        <strong>promoções exclusivas</strong> (Vivo, Claro, TIM, Giga+, Nio e
                        locais). Com <strong>1 clique na sua cidade</strong>, você abre o cadastro
                        já configurado para o seu CEP e garante{' '}
                        <strong style={{ color: '#FFD426' }}>R$ 100 no PIX</strong> após a
                        instalação.
                    </p>

                    <div {...stylex.props(styles.heroStats)}>
                        <div {...stylex.props(styles.statBox)}>
                            <strong style={{ display: 'block', fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: '#00E5B8' }}>
                                5 Regiões
                            </strong>
                            <span style={{ fontSize: '12.5px', color: '#829EC2' }}>
                                Mapa nacional interativo
                            </span>
                        </div>
                        <div {...stylex.props(styles.statBox)}>
                            <strong style={{ display: 'block', fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: '#FFD426' }}>
                                R$ 100 PIX
                            </strong>
                            <span style={{ fontSize: '12.5px', color: '#829EC2' }}>
                                Cliente + bônus p/ indicador
                            </span>
                        </div>
                        <div {...stylex.props(styles.statBox)}>
                            <strong style={{ display: 'block', fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: '#14C8FF' }}>
                                1 Clique
                            </strong>
                            <span style={{ fontSize: '12.5px', color: '#829EC2' }}>
                                Cidade → Cadastro → BKO → Kanban
                            </span>
                        </div>
                    </div>
                </div>

                {/* Vídeo oficial da ideia: cliente no escuro + fibra de luz iluminando o Brasil */}
                <div {...stylex.props(styles.videoFrame)}>
                    <video
                        ref={videoRef}
                        src="/videos/hero-fibra.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        {...stylex.props(styles.videoEl)}
                    />
                    <div {...stylex.props(styles.videoOverlay)}>
                        <div>
                            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', color: '#00E5B8' }}>
                                BUSCA.NET FIBRA
                            </div>
                            <div style={{ fontSize: '11.5px', color: '#C2D5EE' }}>
                                Luz conectando o Brasil
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={toggleVideo}
                            title={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                            {...stylex.props(styles.videoBtn)}
                        >
                            {playing ? <Pause size={14} /> : <Play size={14} />}
                        </button>
                    </div>
                </div>
            </section>

            {/* ==================== MAPA INTERATIVO DO BRASIL + LISTA DE CIDADES ==================== */}
            <section {...stylex.props(styles.mapWorkspace)}>
                {/* Coluna Esquerda: Mapa Futurista do Brasil com Nós de Fibra Clicáveis */}
                <div {...stylex.props(styles.mapPanel)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                        <div>
                            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.18em', color: '#14C8FF', textTransform: 'uppercase' }}>
                                Passo 1 • Mapa Nacional por Cidade
                            </div>
                            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '22px', fontWeight: 700, color: '#F8FBFF' }}>
                                Toque em 1 Cidade para Iniciar o Cadastro
                            </h2>
                        </div>
                        <span style={{ fontSize: '12px', color: '#00E5B8', fontWeight: 600 }}>
                            ● {filteredCities.length} cidades ativas
                        </span>
                    </div>

                    <div {...stylex.props(styles.mapSvgWrap)}>
                        <svg viewBox="0 0 560 560" width="100%" role="img" aria-label="Mapa interativo do Brasil por cidades">
                            <defs>
                                <linearGradient id="brBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#00E5B8" />
                                    <stop offset="50%" stopColor="#14C8FF" />
                                    <stop offset="100%" stopColor="#FFD426" />
                                </linearGradient>
                                <radialGradient id="brFillGrad" cx="52%" cy="46%" r="55%">
                                    <stop offset="0%" stopColor="rgba(0, 229, 184, 0.20)" />
                                    <stop offset="55%" stopColor="rgba(8, 35, 82, 0.72)" />
                                    <stop offset="100%" stopColor="rgba(3, 12, 30, 0.92)" />
                                </radialGradient>
                                <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
                                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            {/* Grade futurista orbital de fundo */}
                            <circle cx="290" cy="285" r="245" fill="none" stroke="rgba(20, 200, 255, 0.08)" strokeDasharray="4 6" />
                            <circle cx="290" cy="285" r="175" fill="none" stroke="rgba(0, 229, 184, 0.09)" strokeDasharray="3 8" />
                            <path d="M 35 285 Q 290 215 535 295" fill="none" stroke="rgba(20, 200, 255, 0.14)" strokeWidth="1" />

                            {/* Satélite orbitando o Brasil (inspirado no vídeo) */}
                            <g transform="translate(465, 68) rotate(24)">
                                <polygon points="0,12 -38,88 26,96" fill="rgba(255, 212, 38, 0.10)" />
                                <rect x="-26" y="-5" width="16" height="10" fill="#0B2D62" stroke="#14C8FF" strokeWidth="1.2" />
                                <rect x="10" y="-5" width="16" height="10" fill="#0B2D62" stroke="#14C8FF" strokeWidth="1.2" />
                                <rect x="-8" y="-7" width="16" height="14" rx="2" fill="#E2E8F0" />
                            </g>

                            {/* Silhueta estilizada do Brasil */}
                            <path
                                d="M 178 44 L 222 36 L 258 58 L 288 46 L 318 76 L 352 96 L 392 108 L 444 128 L 490 156 L 504 192 L 492 224 L 466 254 L 456 296 L 440 342 L 424 388 L 384 410 L 348 424 L 336 456 L 328 492 L 298 534 L 266 516 L 252 478 L 274 446 L 262 414 L 246 376 L 218 352 L 210 310 L 182 288 L 154 252 L 106 236 L 78 212 L 96 172 L 88 134 L 116 96 L 146 78 Z"
                                fill="url(#brFillGrad)"
                                stroke="url(#brBorderGrad)"
                                strokeWidth="2.6"
                                filter="url(#neonGlow)"
                            />

                            {/* Divisórias sutis das 5 regiões */}
                            <path d="M 182 246 L 342 252 L 368 186" fill="none" stroke="rgba(148, 190, 235, 0.22)" strokeWidth="1.1" strokeDasharray="4 4" />
                            <path d="M 342 252 L 444 276" fill="none" stroke="rgba(148, 190, 235, 0.22)" strokeWidth="1.1" strokeDasharray="4 4" />
                            <path d="M 248 372 L 342 356 L 426 352" fill="none" stroke="rgba(148, 190, 235, 0.22)" strokeWidth="1.1" strokeDasharray="4 4" />
                            <path d="M 262 414 L 346 418" fill="none" stroke="rgba(148, 190, 235, 0.22)" strokeWidth="1.1" strokeDasharray="4 4" />

                            {/* Nomes discretos das Regiões */}
                            <text x="174" y="182" fill="rgba(194, 213, 238, 0.36)" fontSize="11" fontWeight="700" fontFamily="Space Grotesk" letterSpacing="2">NORTE</text>
                            <text x="386" y="218" fill="rgba(194, 213, 238, 0.36)" fontSize="11" fontWeight="700" fontFamily="Space Grotesk" letterSpacing="2">NORDESTE</text>
                            <text x="234" y="336" fill="rgba(194, 213, 238, 0.36)" fontSize="10" fontWeight="700" fontFamily="Space Grotesk" letterSpacing="1.6">CENTRO-OESTE</text>
                            <text x="346" y="374" fill="rgba(194, 213, 238, 0.36)" fontSize="10" fontWeight="700" fontFamily="Space Grotesk" letterSpacing="1.6">SUDESTE</text>
                            <text x="282" y="476" fill="rgba(194, 213, 238, 0.36)" fontSize="10" fontWeight="700" fontFamily="Space Grotesk" letterSpacing="1.6">SUL</text>

                            {/* Feixes luminosos de fibra conectando as cidades */}
                            {FIBER_LINKS.map(([fromId, toId, strokeColor]) => {
                                const a = cityById(fromId);
                                const b = cityById(toId);
                                if (!a || !b) return null;
                                const isHighlighted =
                                    hoveredCity.id === a.id || hoveredCity.id === b.id;
                                return (
                                    <line
                                        key={`${fromId}-${toId}`}
                                        x1={a.x}
                                        y1={a.y}
                                        x2={b.x}
                                        y2={b.y}
                                        stroke={strokeColor}
                                        strokeWidth={isHighlighted ? 2.4 : 1.1}
                                        strokeOpacity={isHighlighted ? 0.92 : 0.35}
                                    />
                                );
                            })}

                            {/* Pinos interativos das cidades */}
                            {filteredCities.map((city) => {
                                const isHovered = hoveredCity.id === city.id;
                                return (
                                    <g
                                        key={city.id}
                                        transform={`translate(${city.x}, ${city.y})`}
                                        style={{ cursor: 'pointer' }}
                                        onMouseEnter={() => setHoveredCity(city)}
                                        onClick={() => onSelectCity(city)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Selecionar ${city.name} - ${city.uf} e abrir cadastro`}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                onSelectCity(city);
                                            }
                                        }}
                                    >
                                        <circle
                                            r={isHovered ? 13 : 9}
                                            fill="none"
                                            stroke={isHovered ? '#FFD426' : '#00E5B8'}
                                            strokeWidth="1.5"
                                            className="bn-pin-pulse"
                                        />
                                        <circle
                                            r={isHovered ? 8.5 : 6}
                                            fill={isHovered ? '#FFD426' : '#00E5B8'}
                                            stroke="#030916"
                                            strokeWidth="2"
                                        />
                                        <text
                                            x={city.x > 400 || city.id === 'sp-sp' || city.id === 'curitiba-pr' ? -10 : 10}
                                            y={city.id === 'cachoeiras-rj' ? -8 : 4}
                                            textAnchor={city.x > 400 || city.id === 'sp-sp' || city.id === 'curitiba-pr' ? 'end' : 'start'}
                                            fill={isHovered ? '#FFD426' : '#F8FBFF'}
                                            fontSize={isHovered ? '12.5' : '11'}
                                            fontWeight={isHovered ? '700' : '600'}
                                            fontFamily="Space Grotesk, Inter, sans-serif"
                                            style={{
                                                paintOrder: 'stroke',
                                                stroke: '#030916',
                                                strokeWidth: '3.5px',
                                                strokeLinejoin: 'round',
                                            }}
                                        >
                                            {city.name}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>
                    </div>

                    {/* Preview da cidade sob o cursor + botão de acesso direto */}
                    <div {...stylex.props(styles.hoverTelemetry)}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFD426', fontWeight: 700, fontSize: '13px' }}>
                                <MapPin size={15} />
                                <span>
                                    {hoveredCity.name} / {hoveredCity.uf} • Região {hoveredCity.region}
                                </span>
                            </div>
                            <div style={{ fontSize: '13.5px', color: '#C2D5EE', marginTop: '4px' }}>
                                <strong style={{ color: '#00E5B8' }}>
                                    {hoveredCity.operatorIds.length} operadoras &amp; provedores:
                                </strong>{' '}
                                {hoveredCity.highlightPromo}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => onSelectCity(hoveredCity)}
                            {...stylex.props(formStyles.btnPrimary)}
                            style={{ minHeight: '42px', padding: '9px 16px', fontSize: '13.5px' }}
                        >
                            <span>Cadastrar em {hoveredCity.name}</span>
                            <ArrowRight size={15} />
                        </button>
                    </div>
                </div>

                {/* Coluna Direita: Filtro por Região + Lista Clicável de Cidades */}
                <div {...stylex.props(styles.listPanel)}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.18em', color: '#00E5B8', textTransform: 'uppercase' }}>
                        Busca Rápida no Brasil
                    </div>
                    <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '21px', fontWeight: 700, color: '#F8FBFF', marginTop: '4px' }}>
                        Escolha sua Região ou Cidade
                    </h2>
                    <p style={{ fontSize: '13.5px', color: '#829EC2', marginTop: '4px', marginBottom: '14px' }}>
                        Clique em qualquer cidade abaixo para abrir direto a tela de cadastro com os
                        provedores de bairro dela.
                    </p>

                    <div {...stylex.props(formStyles.pillRow)}>
                        {REGIONS.map((reg) => (
                            <button
                                key={reg}
                                type="button"
                                onClick={() => setRegionFilter(reg)}
                                {...stylex.props(
                                    formStyles.pillOption,
                                    regionFilter === reg && formStyles.pillOptionActive,
                                )}
                                style={{ minHeight: '36px', padding: '6px 12px', fontSize: '12.5px' }}
                            >
                                {reg}
                            </button>
                        ))}
                    </div>

                    <div {...stylex.props(styles.searchWrap)}>
                        <span {...stylex.props(styles.searchIcon)}>
                            <Search size={16} />
                        </span>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar cidade, estado ou provedor local..."
                            {...stylex.props(formStyles.input)}
                            style={{ paddingLeft: '40px', minHeight: '44px' }}
                        />
                    </div>

                    <div {...stylex.props(styles.cityList)}>
                        {filteredCities.map((city) => {
                            const isHov = hoveredCity.id === city.id;
                            return (
                                <button
                                    key={city.id}
                                    type="button"
                                    onMouseEnter={() => setHoveredCity(city)}
                                    onClick={() => onSelectCity(city)}
                                    {...stylex.props(styles.cityRow, isHov && styles.cityRowHovered)}
                                >
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15.5px', color: '#F8FBFF' }}>
                                                {city.name} — {city.uf}
                                            </strong>
                                            <span
                                                style={{
                                                    fontSize: '10.5px',
                                                    fontWeight: 700,
                                                    padding: '2px 8px',
                                                    borderRadius: '999px',
                                                    backgroundColor: 'rgba(20, 200, 255, 0.14)',
                                                    color: '#14C8FF',
                                                }}
                                            >
                                                {city.region}
                                            </span>
                                        </div>
                                        <div style={{ fontSize: '12.5px', color: '#FFD426', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <Sparkles size={12} />
                                            <span>Destaque local: {city.localProviderHighlight}</span>
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#829EC2', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <Wifi size={12} />
                                            <span>{city.operatorIds.length} operadoras disponíveis</span>
                                        </div>
                                    </div>
                                    <span style={{ color: '#00E5B8', fontFamily: "'Space Grotesk', sans-serif", fontSize: '12.5px', fontWeight: 700, whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                        <span>Cadastrar</span>
                                        <ArrowRight size={14} />
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
