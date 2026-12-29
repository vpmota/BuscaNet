export type BrazilRegion = 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul';
export type OperatorType = 'NACIONAL' | 'REGIONAL' | 'BAIRRO' | 'SATELITE';
export type PixKeyType = 'CPF' | 'TELEFONE' | 'EMAIL' | 'CHAVE_ALEATORIA';
export type IndicationType = 'NENHUMA' | 'INDICADOR' | 'TECNICO';

export type OrderPipelineStage = 'BKO' | 'VENDEDOR' | 'OPERADORA';

export type KanbanStatus =
    | 'EM_ANALISE'
    | 'ANALISADA'
    | 'REVISAO_VENDA'
    | 'INSTALADA';

export interface OperatorPlan {
    id: string;
    name: string;
    speed: string;
    price: string;
    priceValue: number;
    badge?: string;
    benefits: string[];
}

export interface OperatorItem {
    id: string;
    name: string;
    shortName: string;
    type: OperatorType;
    typeLabel: string;
    tech: string;
    accentColor: string;
    tagline: string;
    plans: OperatorPlan[];
}

export interface CityHub {
    id: string;
    name: string;
    uf: string;
    region: BrazilRegion;
    x: number;
    y: number;
    sampleCep: string;
    sampleStreet: string;
    sampleBairro: string;
    highlightPromo: string;
    localProviderHighlight: string;
    operatorIds: string[];
}

export interface OrderHistoryEvent {
    at: string;
    actor: string;
    note: string;
}

export interface OrderItem {
    id: string;
    protocolo: string;
    stage: OrderPipelineStage;
    kanbanStatus: KanbanStatus;
    criadoEm: string;
    cidadeId: string;
    cidade: string;
    uf: string;
    regiao: BrazilRegion;
    operadoraId: string;
    operadoraNome: string;
    planoId: string;
    planoNome: string;
    planoVelocidade: string;
    planoPreco: string;
    clienteNome: string;
    clienteCpf: string;
    clienteNascimento: string;
    clienteNomeMae: string;
    clienteWhatsapp: string;
    clienteTelefone2: string;
    clienteEmail: string;
    cep: string;
    logradouro: string;
    numero: string;
    complemento: string;
    bairro: string;
    pontoReferencia: string;
    isCondominio: boolean;
    nomeCondominio: string;
    diaVencimento: string;
    clientePixTipo: PixKeyType;
    clientePixChave: string;
    indicacaoTipo: IndicationType;
    indicadorNome: string;
    indicadorWhatsapp: string;
    indicadorPixTipo: PixKeyType;
    indicadorPixChave: string;
    documentos: {
        rgFrente: string;
        rgVerso: string;
        comprovanteResidencia: string;
        selfie: string;
    };
    bkoProtocoloOperadora?: string;
    bkoObservacao?: string;
    motivoSemVaga?: string;
    historico: OrderHistoryEvent[];
}

export const KANBAN_COLUMNS: Array<{
    id: KanbanStatus;
    title: string;
    subtitle: string;
    accent: string;
}> = [
    {
        id: 'EM_ANALISE',
        title: 'Em Análise',
        subtitle: 'Recém-chegado da BKO na fila da operadora',
        accent: '#14C8FF',
    },
    {
        id: 'ANALISADA',
        title: 'Analisada',
        subtitle: 'Venda validada e protocolo confirmado',
        accent: '#A78BFA',
    },
    {
        id: 'REVISAO_VENDA',
        title: 'Revisão da Venda',
        subtitle: 'Ajuste cadastral ou reagendamento técnico',
        accent: '#FB923C',
    },
    {
        id: 'INSTALADA',
        title: 'Instalada',
        subtitle: 'Fibra ativa na casa do cliente • Bônus PIX',
        accent: '#00E5B8',
    },
];

export const OPERATORS: OperatorItem[] = [
    {
        id: 'vivo',
        name: 'Vivo Fibra',
        shortName: 'VIVO',
        type: 'NACIONAL',
        typeLabel: 'Operadora Nacional',
        tech: '100% Fibra Óptica + Wi-Fi 6',
        accentColor: '#A855F7',
        tagline: 'Alta estabilidade em todo o país com roteador Wi-Fi 6 incluso.',
        plans: [
            {
                id: 'vivo-500',
                name: 'Vivo Fibra 500 Mega',
                speed: '500 Mega',
                price: 'R$ 109,90/mês',
                priceValue: 109.9,
                benefits: ['Instalação grátis', 'Wi-Fi 6 incluso', 'R$ 100 no PIX pós-instalação'],
            },
            {
                id: 'vivo-600',
                name: 'Vivo Fibra 600 Mega + Wi-Fi 6',
                speed: '600 Mega',
                price: 'R$ 119,90/mês',
                priceValue: 119.9,
                badge: 'Mais Vendido',
                benefits: ['Wi-Fi 6 de longo alcance', 'Amazon Prime incluso', 'R$ 100 no PIX pós-instalação'],
            },
            {
                id: 'vivo-1000',
                name: 'Vivo Fibra 1 Giga',
                speed: '1 Giga',
                price: 'R$ 149,90/mês',
                priceValue: 149.9,
                badge: 'Ultra',
                benefits: ['Velocidade máxima', 'Wi-Fi 6 + Prime', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'claro',
        name: 'Claro Fibra',
        shortName: 'CLARO',
        type: 'NACIONAL',
        typeLabel: 'Operadora Nacional',
        tech: 'Fibra / Coaxial + Globoplay',
        accentColor: '#EF4444',
        tagline: 'Internet rápida com streaming Globoplay e opção de combo móvel.',
        plans: [
            {
                id: 'claro-500',
                name: 'Claro 500 Mega + Globoplay',
                speed: '500 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Oferta',
                benefits: ['Globoplay incluso', 'Wi-Fi Plus', 'R$ 100 no PIX pós-instalação'],
            },
            {
                id: 'claro-750',
                name: 'Claro 750 Mega + Wi-Fi 6',
                speed: '750 Mega',
                price: 'R$ 129,90/mês',
                priceValue: 129.9,
                benefits: ['Ultravelocidade', 'Instalação agendada', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'tim',
        name: 'TIM UltraFibra',
        shortName: 'TIM',
        type: 'NACIONAL',
        typeLabel: 'Operadora Nacional',
        tech: '100% Fibra + Streaming',
        accentColor: '#3B82F6',
        tagline: 'Fibra óptica premiada com Paramount+ e Max nos planos selecionados.',
        plans: [
            {
                id: 'tim-500',
                name: 'TIM UltraFibra 500 Mega',
                speed: '500 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Promoção',
                benefits: ['Paramount+ incluso', 'Instalação grátis', 'R$ 100 no PIX pós-instalação'],
            },
            {
                id: 'tim-1000',
                name: 'TIM UltraFibra 1 Giga',
                speed: '1 Giga',
                price: 'R$ 159,90/mês',
                priceValue: 159.9,
                benefits: ['Wi-Fi 6 + Max', 'Estabilidade superior', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'giga-plus',
        name: 'Giga+ Fibra',
        shortName: 'GIGA+',
        type: 'REGIONAL',
        typeLabel: 'ISP Regional',
        tech: '100% Fibra + Giga+ TV',
        accentColor: '#14C8FF',
        tagline: 'Forte presença regional com instalação expressa e preço competitivo.',
        plans: [
            {
                id: 'giga-400',
                name: 'Giga+ Fibra 400 Mega',
                speed: '400 Mega',
                price: 'R$ 89,90/mês',
                priceValue: 89.9,
                benefits: ['Wi-Fi Dual Band', 'Atendimento ágil', 'R$ 100 no PIX pós-instalação'],
            },
            {
                id: 'giga-600',
                name: 'Giga+ Fibra 600 Mega',
                speed: '600 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Campeã Regional',
                benefits: ['Wi-Fi 6 + Giga+ TV', 'Instalação rápida', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'nio',
        name: 'Nio Internet',
        shortName: 'NIO',
        type: 'REGIONAL',
        typeLabel: 'Nova Geração Fibra',
        tech: '100% Fibra • Preço Fixo',
        accentColor: '#00E5B8',
        tagline: 'Nova experiência em fibra óptica com preço fixo e transparência total.',
        plans: [
            {
                id: 'nio-500',
                name: 'Nio Fibra 500 Mega Essencial',
                speed: '500 Mega',
                price: 'R$ 99,00/mês',
                priceValue: 99.0,
                badge: 'Lançamento',
                benefits: ['Preço fixo sem sustos', 'Wi-Fi potente', 'R$ 100 no PIX pós-instalação'],
            },
            {
                id: 'nio-700',
                name: 'Nio Fibra 700 Mega Super',
                speed: '700 Mega',
                price: 'R$ 119,00/mês',
                priceValue: 119.0,
                benefits: ['Wi-Fi 6 incluso', 'Instalação prioritária', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'brisanet',
        name: 'Brisanet Fibra',
        shortName: 'BRISANET',
        type: 'REGIONAL',
        typeLabel: 'Regional Nordeste',
        tech: 'Fibra + Chip 5G Regional',
        accentColor: '#F97316',
        tagline: 'Líder no Nordeste com combo fibra + chip móvel 5G.',
        plans: [
            {
                id: 'brisa-500',
                name: 'Brisanet 500 Mega + Chip 5G',
                speed: '500 Mega',
                price: 'R$ 94,90/mês',
                priceValue: 94.9,
                badge: 'Combo NE',
                benefits: ['Chip 5G incluso', 'Instalação rápida', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'desktop',
        name: 'Desktop Fibra',
        shortName: 'DESKTOP',
        type: 'REGIONAL',
        typeLabel: 'Regional SP',
        tech: '100% Fibra Óptica',
        accentColor: '#F43F5E',
        tagline: 'Forte presença na Grande SP, interior e litoral paulista.',
        plans: [
            {
                id: 'desktop-500',
                name: 'Desktop Fibra 500 Mega',
                speed: '500 Mega',
                price: 'R$ 89,90/mês',
                priceValue: 89.9,
                badge: 'Destaque SP',
                benefits: ['Wi-Fi 6', 'Instalação expressa', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'unifique',
        name: 'Unifique Fibra',
        shortName: 'UNIFIQUE',
        type: 'REGIONAL',
        typeLabel: 'Regional Sul',
        tech: 'Fibra Premiada + 5G Sul',
        accentColor: '#38BDF8',
        tagline: 'Referência nº 1 em qualidade de banda larga em SC, PR e RS.',
        plans: [
            {
                id: 'unifique-600',
                name: 'Unifique 600 Mega Fibra',
                speed: '600 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Top Sul',
                benefits: ['Melhor qualidade Sul', 'Wi-Fi 6 incluso', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'ligga',
        name: 'Ligga Telecom',
        shortName: 'LIGGA',
        type: 'REGIONAL',
        typeLabel: 'Regional PR & Norte',
        tech: 'Fibra Óptica Simétrica',
        accentColor: '#22D3EE',
        tagline: 'Antiga Copel Telecom, destaque no Paraná e Região Norte.',
        plans: [
            {
                id: 'ligga-500',
                name: 'Ligga Fibra 500 Mega',
                speed: '500 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                benefits: ['Upload turbinado', 'Suporte regional', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    // ==================== PROVEDORES DE BAIRRO / LOCAIS ====================
    {
        id: 'neon-local',
        name: 'Neon Fibra (Bairro)',
        shortName: 'NEON',
        type: 'BAIRRO',
        typeLabel: 'Provedor de Bairro',
        tech: 'Fibra Local • Palmas/TO',
        accentColor: '#FFD426',
        tagline: 'Provedor local de Palmas com técnico no mesmo dia e atendimento direto.',
        plans: [
            {
                id: 'neon-400',
                name: 'Neon Bairro 400 Mega',
                speed: '400 Mega',
                price: 'R$ 84,90/mês',
                priceValue: 84.9,
                badge: 'Provedor Local',
                benefits: ['Instalação em até 24h', 'Suporte WhatsApp local', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'sumicity-local',
        name: 'SerraNet / Sumicity (Bairro)',
        shortName: 'SERRANET',
        type: 'BAIRRO',
        typeLabel: 'Provedor de Bairro',
        tech: 'Fibra Local • Interior RJ',
        accentColor: '#FFD426',
        tagline: 'Cobertura capilar nos bairros e distritos do Rio de Janeiro.',
        plans: [
            {
                id: 'serra-500',
                name: 'SerraNet Bairro 500 Mega',
                speed: '500 Mega',
                price: 'R$ 89,90/mês',
                priceValue: 89.9,
                badge: 'Provedor Local',
                benefits: ['Chega onde grandes não vão', 'Roteador incluso', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'canaa-local',
        name: 'Canaã Fibra (Bairro)',
        shortName: 'CANAÃ',
        type: 'BAIRRO',
        typeLabel: 'Provedor de Bairro',
        tech: 'Fibra Local • DF / GO',
        accentColor: '#FFD426',
        tagline: 'Provedor de bairro com forte cobertura no Entorno, DF e Goiás.',
        plans: [
            {
                id: 'canaa-500',
                name: 'Canaã Local 500 Mega',
                speed: '500 Mega',
                price: 'R$ 89,00/mês',
                priceValue: 89.0,
                badge: 'Provedor Local',
                benefits: ['Sem taxa de adesão', 'Equipe técnica no bairro', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'conectja-local',
        name: 'ConectJA Fibra (Bairro)',
        shortName: 'CONECTJA',
        type: 'BAIRRO',
        typeLabel: 'Provedor de Bairro',
        tech: 'Fibra Local • Manaus/AM',
        accentColor: '#FFD426',
        tagline: 'Fibra de bairro especializada nas zonas Norte, Leste e Centro de Manaus.',
        plans: [
            {
                id: 'conectja-400',
                name: 'ConectJA Bairro 400 Mega',
                speed: '400 Mega',
                price: 'R$ 89,90/mês',
                priceValue: 89.9,
                badge: 'Provedor Local',
                benefits: ['Instalação super rápida', 'Wi-Fi 5GHz', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
    {
        id: 'starlink',
        name: 'Starlink (Satélite)',
        shortName: 'STARLINK',
        type: 'SATELITE',
        typeLabel: 'Satélite 100% Brasil',
        tech: 'Órbita Baixa • Rural/Remoto',
        accentColor: '#E2E8F0',
        tagline: 'Cobertura em 100% do território nacional para sítios, fazendas e áreas remotas.',
        plans: [
            {
                id: 'starlink-res',
                name: 'Starlink Residencial / Rural',
                speed: '250 Mega',
                price: 'R$ 184,00/mês',
                priceValue: 184.0,
                badge: 'Todo Brasil',
                benefits: ['Baixa latência (35ms)', 'Pega em qualquer CEP', 'R$ 100 no PIX pós-instalação'],
            },
        ],
    },
];

// 15 Cidades mapeadas nas 5 Regiões do Brasil (coordenadas ajustadas ao SVG 560x560)
export const BRAZIL_CITIES: CityHub[] = [
    // NORTE
    {
        id: 'manaus-am',
        name: 'Manaus',
        uf: 'AM',
        region: 'Norte',
        x: 192,
        y: 138,
        sampleCep: '69005-040',
        sampleStreet: 'Av. Eduardo Ribeiro',
        sampleBairro: 'Centro',
        highlightPromo: 'ConectJA 400M R$ 89,90 • Vivo • Starlink',
        localProviderHighlight: 'ConectJA Fibra (Bairro)',
        operatorIds: ['conectja-local', 'vivo', 'claro', 'ligga', 'nio', 'starlink'],
    },
    {
        id: 'belem-pa',
        name: 'Belém',
        uf: 'PA',
        region: 'Norte',
        x: 326,
        y: 122,
        sampleCep: '66055-090',
        sampleStreet: 'Av. Nazaré',
        sampleBairro: 'Nazaré',
        highlightPromo: 'Ligga 500M • Vivo • Claro • TIM',
        localProviderHighlight: 'Ligga Norte + Provedores Locais',
        operatorIds: ['ligga', 'vivo', 'claro', 'tim', 'nio', 'starlink'],
    },
    {
        id: 'palmas-to',
        name: 'Palmas',
        uf: 'TO',
        region: 'Norte',
        x: 332,
        y: 228,
        sampleCep: '77020-020',
        sampleStreet: 'Quadra 104 Sul, Av. LO-03',
        sampleBairro: 'Plano Diretor Sul',
        highlightPromo: 'Neon Bairro 400M R$ 84,90 • Vivo • Nio',
        localProviderHighlight: 'Neon Fibra (Bairro)',
        operatorIds: ['neon-local', 'vivo', 'claro', 'nio', 'giga-plus', 'starlink'],
    },

    // NORDESTE
    {
        id: 'fortaleza-ce',
        name: 'Fortaleza',
        uf: 'CE',
        region: 'Nordeste',
        x: 444,
        y: 146,
        sampleCep: '60160-230',
        sampleStreet: 'Av. Beira Mar',
        sampleBairro: 'Meireles',
        highlightPromo: 'Brisanet 500M + 5G R$ 94,90 • Giga+ • TIM',
        localProviderHighlight: 'Brisanet & Giga+ Fibra',
        operatorIds: ['brisanet', 'giga-plus', 'vivo', 'tim', 'claro', 'nio'],
    },
    {
        id: 'recife-pe',
        name: 'Recife',
        uf: 'PE',
        region: 'Nordeste',
        x: 486,
        y: 196,
        sampleCep: '51020-000',
        sampleStreet: 'Av. Boa Viagem',
        sampleBairro: 'Boa Viagem',
        highlightPromo: 'Brisanet 500M • Claro • TIM • Nio',
        localProviderHighlight: 'Brisanet Regional + Nio',
        operatorIds: ['brisanet', 'claro', 'tim', 'vivo', 'nio', 'giga-plus'],
    },
    {
        id: 'salvador-ba',
        name: 'Salvador',
        uf: 'BA',
        region: 'Nordeste',
        x: 444,
        y: 254,
        sampleCep: '40140-110',
        sampleStreet: 'Av. Oceânica',
        sampleBairro: 'Barra',
        highlightPromo: 'Giga+ 600M R$ 99,90 • TIM • Vivo • Nio',
        localProviderHighlight: 'Giga+ Fibra & Brisanet',
        operatorIds: ['giga-plus', 'brisanet', 'vivo', 'claro', 'tim', 'nio'],
    },

    // CENTRO-OESTE
    {
        id: 'cuiaba-mt',
        name: 'Cuiabá',
        uf: 'MT',
        region: 'Centro-Oeste',
        x: 236,
        y: 288,
        sampleCep: '78005-100',
        sampleStreet: 'Av. Getúlio Vargas',
        sampleBairro: 'Centro Norte',
        highlightPromo: 'Vivo 600M • Claro • Nio • Starlink',
        localProviderHighlight: 'Nio Fibra & Starlink Rural',
        operatorIds: ['nio', 'vivo', 'claro', 'tim', 'starlink'],
    },
    {
        id: 'brasilia-df',
        name: 'Brasília',
        uf: 'DF',
        region: 'Centro-Oeste',
        x: 334,
        y: 294,
        sampleCep: '70040-010',
        sampleStreet: 'Asa Sul SQS 108',
        sampleBairro: 'Asa Sul',
        highlightPromo: 'Canaã Bairro 500M R$ 89 • Claro • Vivo',
        localProviderHighlight: 'Canaã Fibra (Bairro)',
        operatorIds: ['canaa-local', 'vivo', 'claro', 'tim', 'nio', 'giga-plus'],
    },
    {
        id: 'goiania-go',
        name: 'Goiânia',
        uf: 'GO',
        region: 'Centro-Oeste',
        x: 308,
        y: 318,
        sampleCep: '74120-020',
        sampleStreet: 'Av. T-63',
        sampleBairro: 'Setor Bueno',
        highlightPromo: 'Canaã 500M • Claro • Vivo • Nio',
        localProviderHighlight: 'Canaã Fibra (Bairro)',
        operatorIds: ['canaa-local', 'claro', 'vivo', 'tim', 'nio'],
    },

    // SUDESTE
    {
        id: 'bh-mg',
        name: 'Belo Horizonte',
        uf: 'MG',
        region: 'Sudeste',
        x: 386,
        y: 348,
        sampleCep: '30130-110',
        sampleStreet: 'Av. Afonso Pena',
        sampleBairro: 'Centro',
        highlightPromo: 'Giga+ 600M • Claro • Vivo • Nio',
        localProviderHighlight: 'Giga+ Fibra Regional',
        operatorIds: ['giga-plus', 'vivo', 'claro', 'tim', 'nio'],
    },
    {
        id: 'sp-sp',
        name: 'São Paulo',
        uf: 'SP',
        region: 'Sudeste',
        x: 340,
        y: 404,
        sampleCep: '01310-100',
        sampleStreet: 'Avenida Paulista',
        sampleBairro: 'Bela Vista',
        highlightPromo: 'Desktop 500M R$ 89,90 • Vivo • Claro • Nio',
        localProviderHighlight: 'Desktop Fibra + Giga+',
        operatorIds: ['desktop', 'vivo', 'claro', 'tim', 'giga-plus', 'nio'],
    },
    {
        id: 'rj-rj',
        name: 'Rio de Janeiro',
        uf: 'RJ',
        region: 'Sudeste',
        x: 392,
        y: 396,
        sampleCep: '22041-001',
        sampleStreet: 'Av. Nossa Sra. de Copacabana',
        sampleBairro: 'Copacabana',
        highlightPromo: 'Giga+ 600M • Claro • TIM • Nio',
        localProviderHighlight: 'Giga+ & SerraNet (Bairro)',
        operatorIds: ['giga-plus', 'sumicity-local', 'claro', 'vivo', 'tim', 'nio'],
    },
    {
        id: 'cachoeiras-rj',
        name: 'Cachoeiras de Macacu',
        uf: 'RJ',
        region: 'Sudeste',
        x: 416,
        y: 380,
        sampleCep: '28680-000',
        sampleStreet: 'Rua Coronel João de Moraes',
        sampleBairro: 'Centro',
        highlightPromo: 'SerraNet Bairro 500M • Giga+ 600M • Nio',
        localProviderHighlight: 'SerraNet / Sumicity (Bairro)',
        operatorIds: ['sumicity-local', 'giga-plus', 'nio', 'claro', 'vivo'],
    },

    // SUL
    {
        id: 'curitiba-pr',
        name: 'Curitiba',
        uf: 'PR',
        region: 'Sul',
        x: 312,
        y: 432,
        sampleCep: '80020-310',
        sampleStreet: 'Rua XV de Novembro',
        sampleBairro: 'Centro',
        highlightPromo: 'Ligga 500M • Unifique 600M • Vivo • Nio',
        localProviderHighlight: 'Ligga Telecom & Unifique',
        operatorIds: ['ligga', 'unifique', 'vivo', 'claro', 'tim', 'nio'],
    },
    {
        id: 'floripa-sc',
        name: 'Florianópolis',
        uf: 'SC',
        region: 'Sul',
        x: 320,
        y: 468,
        sampleCep: '88015-200',
        sampleStreet: 'Av. Beira-Mar Norte',
        sampleBairro: 'Centro',
        highlightPromo: 'Unifique 600M R$ 99,90 • Claro • Vivo',
        localProviderHighlight: 'Unifique Fibra (Top Sul)',
        operatorIds: ['unifique', 'vivo', 'claro', 'nio', 'tim'],
    },
    {
        id: 'poa-rs',
        name: 'Porto Alegre',
        uf: 'RS',
        region: 'Sul',
        x: 294,
        y: 504,
        sampleCep: '90010-270',
        sampleStreet: 'Av. Borges de Medeiros',
        sampleBairro: 'Centro Histórico',
        highlightPromo: 'Unifique 600M • Claro • Vivo • Nio',
        localProviderHighlight: 'Unifique Sul & Claro',
        operatorIds: ['unifique', 'claro', 'vivo', 'tim', 'nio'],
    },
];

export const INITIAL_DEMO_ORDERS: OrderItem[] = [
    // 1 pedido aguardando BKO verificar vaga
    {
        id: 'ord-demo-bko-1',
        protocolo: 'BN-2026-501120',
        stage: 'BKO',
        kanbanStatus: 'EM_ANALISE',
        criadoEm: 'Hoje às 21:10',
        cidadeId: 'palmas-to',
        cidade: 'Palmas',
        uf: 'TO',
        regiao: 'Norte',
        operadoraId: 'neon-local',
        operadoraNome: 'Neon Fibra (Bairro)',
        planoId: 'neon-400',
        planoNome: 'Neon Bairro 400 Mega',
        planoVelocidade: '400 Mega',
        planoPreco: 'R$ 84,90/mês',
        clienteNome: 'Roberto Carlos Almeida',
        clienteCpf: '234.567.890-12',
        clienteNascimento: '1972-03-15',
        clienteNomeMae: 'Maria das Dores Almeida',
        clienteWhatsapp: '(63) 99912-3456',
        clienteTelefone2: '(63) 98401-2299',
        clienteEmail: 'roberto.almeida@email.com',
        cep: '77020-020',
        logradouro: 'Quadra 104 Sul, Av. LO-03',
        numero: '18',
        complemento: 'Casa 02',
        bairro: 'Plano Diretor Sul',
        pontoReferencia: 'Próximo ao supermercado',
        isCondominio: false,
        nomeCondominio: '',
        diaVencimento: '10',
        clientePixTipo: 'CPF',
        clientePixChave: '234.567.890-12',
        indicacaoTipo: 'INDICADOR',
        indicadorNome: 'Marcos Silva (Indicador)',
        indicadorWhatsapp: '(63) 99800-1122',
        indicadorPixTipo: 'TELEFONE',
        indicadorPixChave: '(63) 99800-1122',
        documentos: {
            rgFrente: 'rg_frente_roberto.jpg',
            rgVerso: 'rg_verso_roberto.jpg',
            comprovanteResidencia: 'conta_luz_palmas.pdf',
            selfie: 'selfie_roberto.jpg',
        },
        historico: [
            { at: 'Hoje às 21:10', actor: 'Cliente', note: 'Selecionou Palmas/TO no mapa e enviou cadastro para Neon Fibra (Bairro).' },
        ],
    },
    // 1 pedido que a BKO marcou SEM VAGA (está com o Vendedor)
    {
        id: 'ord-demo-vend-1',
        protocolo: 'BN-2026-501088',
        stage: 'VENDEDOR',
        kanbanStatus: 'EM_ANALISE',
        criadoEm: 'Hoje às 20:25',
        cidadeId: 'cachoeiras-rj',
        cidade: 'Cachoeiras de Macacu',
        uf: 'RJ',
        regiao: 'Sudeste',
        operadoraId: 'giga-plus',
        operadoraNome: 'Giga+ Fibra',
        planoId: 'giga-600',
        planoNome: 'Giga+ Fibra 600 Mega',
        planoVelocidade: '600 Mega',
        planoPreco: 'R$ 99,90/mês',
        clienteNome: 'Dona Maria Helena Ferreira',
        clienteCpf: '345.678.901-23',
        clienteNascimento: '1959-09-22',
        clienteNomeMae: 'Terezinha Ferreira',
        clienteWhatsapp: '(21) 99612-8877',
        clienteTelefone2: '',
        clienteEmail: 'maria.helena@email.com',
        cep: '28680-000',
        logradouro: 'Rua Coronel João de Moraes',
        numero: '88',
        complemento: 'Casa B',
        bairro: 'Centro',
        pontoReferencia: 'Ao lado da igreja',
        isCondominio: false,
        nomeCondominio: '',
        diaVencimento: '5',
        clientePixTipo: 'TELEFONE',
        clientePixChave: '(21) 99612-8877',
        indicacaoTipo: 'TECNICO',
        indicadorNome: 'Carlos Técnico',
        indicadorWhatsapp: '(21) 99800-5511',
        indicadorPixTipo: 'CPF',
        indicadorPixChave: '111.222.333-44',
        documentos: {
            rgFrente: 'rg_frente_maria.jpg',
            rgVerso: 'rg_verso_maria.jpg',
            comprovanteResidencia: 'conta_agua.pdf',
            selfie: 'selfie_maria.jpg',
        },
        motivoSemVaga: 'Caixa da rua (CTO) da Giga+ sem porta livre no momento.',
        bkoObservacao: 'Oferecer SerraNet (Bairro) ou Nio Internet disponíveis em Cachoeiras de Macacu.',
        historico: [
            { at: 'Hoje às 20:25', actor: 'Cliente', note: 'Cadastro enviado em Cachoeiras de Macacu/RJ para Giga+ Fibra.' },
            { at: 'Hoje às 20:40', actor: 'BKO', note: 'Sem vaga na Giga+ — devolvido ao vendedor para sugerir outra operadora da cidade.' },
        ],
    },
    // Pedidos já aprovados pela BKO -> na Esteira/Kanban das Operadoras!
    {
        id: 'ord-demo-op-1',
        protocolo: 'BN-2026-500940',
        stage: 'OPERADORA',
        kanbanStatus: 'EM_ANALISE',
        criadoEm: 'Hoje às 19:45',
        cidadeId: 'sp-sp',
        cidade: 'São Paulo',
        uf: 'SP',
        regiao: 'Sudeste',
        operadoraId: 'vivo',
        operadoraNome: 'Vivo Fibra',
        planoId: 'vivo-600',
        planoNome: 'Vivo Fibra 600 Mega + Wi-Fi 6',
        planoVelocidade: '600 Mega',
        planoPreco: 'R$ 119,90/mês',
        clienteNome: 'Fernanda Oliveira Santos',
        clienteCpf: '456.789.012-34',
        clienteNascimento: '1988-11-03',
        clienteNomeMae: 'Sônia Oliveira Santos',
        clienteWhatsapp: '(11) 98711-2233',
        clienteTelefone2: '',
        clienteEmail: 'fernanda.santos@email.com',
        cep: '01310-100',
        logradouro: 'Avenida Paulista',
        numero: '1540',
        complemento: 'Apto 81',
        bairro: 'Bela Vista',
        pontoReferencia: 'Metrô Trianon',
        isCondominio: true,
        nomeCondominio: 'Edifício Bela Vista',
        diaVencimento: '10',
        clientePixTipo: 'CPF',
        clientePixChave: '456.789.012-34',
        indicacaoTipo: 'NENHUMA',
        indicadorNome: '',
        indicadorWhatsapp: '',
        indicadorPixTipo: 'CPF',
        indicadorPixChave: '',
        documentos: {
            rgFrente: 'cnh_frente.jpg',
            rgVerso: 'cnh_verso.jpg',
            comprovanteResidencia: 'fatura_sp.pdf',
            selfie: 'selfie_fernanda.jpg',
        },
        bkoProtocoloOperadora: 'VIVO-2026-88410',
        historico: [
            { at: 'Hoje às 19:45', actor: 'Cliente', note: 'Cadastro enviado em São Paulo/SP para Vivo Fibra.' },
            { at: 'Hoje às 19:58', actor: 'BKO', note: 'OK — Tem vaga! Enviado para a fila de vendas da Vivo Fibra (Em Análise).' },
        ],
    },
    {
        id: 'ord-demo-op-2',
        protocolo: 'BN-2026-500812',
        stage: 'OPERADORA',
        kanbanStatus: 'ANALISADA',
        criadoEm: 'Hoje às 18:20',
        cidadeId: 'rj-rj',
        cidade: 'Rio de Janeiro',
        uf: 'RJ',
        regiao: 'Sudeste',
        operadoraId: 'claro',
        operadoraNome: 'Claro Fibra',
        planoId: 'claro-500',
        planoNome: 'Claro 500 Mega + Globoplay',
        planoVelocidade: '500 Mega',
        planoPreco: 'R$ 99,90/mês',
        clienteNome: 'Paulo Henrique Costa',
        clienteCpf: '567.890.123-45',
        clienteNascimento: '1983-05-19',
        clienteNomeMae: 'Regina Célia Costa',
        clienteWhatsapp: '(21) 99234-5566',
        clienteTelefone2: '',
        clienteEmail: 'paulo.costa@email.com',
        cep: '22041-001',
        logradouro: 'Av. Nossa Sra. de Copacabana',
        numero: '420',
        complemento: 'Apto 502',
        bairro: 'Copacabana',
        pontoReferencia: 'Posto 3',
        isCondominio: true,
        nomeCondominio: 'Residencial Atlântico',
        diaVencimento: '8',
        clientePixTipo: 'EMAIL',
        clientePixChave: 'paulo.costa@email.com',
        indicacaoTipo: 'INDICADOR',
        indicadorNome: 'Juliana Parceira',
        indicadorWhatsapp: '(21) 98111-9090',
        indicadorPixTipo: 'TELEFONE',
        indicadorPixChave: '(21) 98111-9090',
        documentos: {
            rgFrente: 'rg_paulo_f.jpg',
            rgVerso: 'rg_paulo_v.jpg',
            comprovanteResidencia: 'conta_rj.pdf',
            selfie: 'selfie_paulo.jpg',
        },
        bkoProtocoloOperadora: 'CLARO-2026-44109',
        historico: [
            { at: 'Hoje às 18:20', actor: 'Cliente', note: 'Cadastro enviado em Rio de Janeiro/RJ para Claro Fibra.' },
            { at: 'Hoje às 18:35', actor: 'BKO', note: 'Vaga aprovada — movido para fila Claro Fibra.' },
            { at: 'Hoje às 19:02', actor: 'Operadora Claro', note: 'Status atualizado para Analisada (agendamento liberado).' },
        ],
    },
    {
        id: 'ord-demo-op-3',
        protocolo: 'BN-2026-500701',
        stage: 'OPERADORA',
        kanbanStatus: 'REVISAO_VENDA',
        criadoEm: 'Hoje às 16:50',
        cidadeId: 'fortaleza-ce',
        cidade: 'Fortaleza',
        uf: 'CE',
        regiao: 'Nordeste',
        operadoraId: 'nio',
        operadoraNome: 'Nio Internet',
        planoId: 'nio-500',
        planoNome: 'Nio Fibra 500 Mega Essencial',
        planoVelocidade: '500 Mega',
        planoPreco: 'R$ 99,00/mês',
        clienteNome: 'Ana Beatriz Nogueira',
        clienteCpf: '678.901.234-56',
        clienteNascimento: '1994-02-11',
        clienteNomeMae: 'Cláudia Nogueira',
        clienteWhatsapp: '(85) 99811-4477',
        clienteTelefone2: '',
        clienteEmail: 'ana.nogueira@email.com',
        cep: '60160-230',
        logradouro: 'Av. Beira Mar',
        numero: '1120',
        complemento: 'Bloco B',
        bairro: 'Meireles',
        pontoReferencia: 'Prédio espelhado',
        isCondominio: true,
        nomeCondominio: 'Torre Meireles',
        diaVencimento: '5',
        clientePixTipo: 'CPF',
        clientePixChave: '678.901.234-56',
        indicacaoTipo: 'NENHUMA',
        indicadorNome: '',
        indicadorWhatsapp: '',
        indicadorPixTipo: 'CPF',
        indicadorPixChave: '',
        documentos: {
            rgFrente: 'rg_ana_f.jpg',
            rgVerso: 'rg_ana_v.jpg',
            comprovanteResidencia: 'conta_ce.pdf',
            selfie: 'selfie_ana.jpg',
        },
        bkoProtocoloOperadora: 'NIO-2026-77201',
        bkoObservacao: 'Confirmar horário de liberação na portaria do condomínio.',
        historico: [
            { at: 'Hoje às 16:50', actor: 'Cliente', note: 'Cadastro enviado em Fortaleza/CE para Nio Internet.' },
            { at: 'Hoje às 17:10', actor: 'BKO', note: 'Vaga aprovada — enviado para fila Nio Internet.' },
            { at: 'Hoje às 17:45', actor: 'Operadora Nio', note: 'Movido para Revisão da Venda (confirmar turno com portaria).' },
        ],
    },
    {
        id: 'ord-demo-op-4',
        protocolo: 'BN-2026-500519',
        stage: 'OPERADORA',
        kanbanStatus: 'INSTALADA',
        criadoEm: 'Ontem às 15:30',
        cidadeId: 'curitiba-pr',
        cidade: 'Curitiba',
        uf: 'PR',
        regiao: 'Sul',
        operadoraId: 'vivo',
        operadoraNome: 'Vivo Fibra',
        planoId: 'vivo-1000',
        planoNome: 'Vivo Fibra 1 Giga',
        planoVelocidade: '1 Giga',
        planoPreco: 'R$ 149,90/mês',
        clienteNome: 'Eduardo Mendes Vieira',
        clienteCpf: '789.012.345-67',
        clienteNascimento: '1980-08-29',
        clienteNomeMae: 'Lúcia Mendes Vieira',
        clienteWhatsapp: '(41) 99123-7788',
        clienteTelefone2: '',
        clienteEmail: 'eduardo.vieira@email.com',
        cep: '80020-310',
        logradouro: 'Rua XV de Novembro',
        numero: '710',
        complemento: 'Casa',
        bairro: 'Centro',
        pontoReferencia: 'Praça Osório',
        isCondominio: false,
        nomeCondominio: '',
        diaVencimento: '10',
        clientePixTipo: 'CPF',
        clientePixChave: '789.012.345-67',
        indicacaoTipo: 'TECNICO',
        indicadorNome: 'Rafael Técnico Sul',
        indicadorWhatsapp: '(41) 99777-3030',
        indicadorPixTipo: 'TELEFONE',
        indicadorPixChave: '(41) 99777-3030',
        documentos: {
            rgFrente: 'rg_edu_f.jpg',
            rgVerso: 'rg_edu_v.jpg',
            comprovanteResidencia: 'conta_pr.pdf',
            selfie: 'selfie_edu.jpg',
        },
        bkoProtocoloOperadora: 'VIVO-2026-79004',
        historico: [
            { at: 'Ontem às 15:30', actor: 'Cliente', note: 'Cadastro enviado em Curitiba/PR para Vivo Fibra 1 Giga.' },
            { at: 'Ontem às 16:00', actor: 'BKO', note: 'Vaga aprovada — enviado para fila Vivo Fibra.' },
            { at: 'Hoje às 11:20', actor: 'Operadora Vivo', note: 'Instalação concluída com sinal ativo! Status: Instalada.' },
        ],
    },
];

export function getOperatorsForCity(city: CityHub): OperatorItem[] {
    const list = city.operatorIds
        .map((id) => OPERATORS.find((op) => op.id === id))
        .filter((x): x is OperatorItem => Boolean(x));
    return list.length > 0 ? list : OPERATORS.slice(0, 5);
}

export function maskCPF(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    return digits
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function maskPhone(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 10) {
        return digits
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{4})(\d)/, '$1-$2');
    }
    return digits
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2');
}

export function maskCEP(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    return digits.replace(/(\d{5})(\d)/, '$1-$2');
}

export function generateProtocol(): string {
    const num = Math.floor(100000 + Math.random() * 899999);
    return `BN-2026-${num}`;
}

export function nowLabel(): string {
    const d = new Date();
    return `Hoje às ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
