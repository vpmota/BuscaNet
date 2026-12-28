export type OperatorCategory = 'DESTAQUE' | 'NACIONAL' | 'REGIONAL' | 'MVNO' | 'SATELITE';
export type PixKeyType = 'CPF' | 'TELEFONE' | 'EMAIL' | 'CHAVE_ALEATORIA';
export type IndicationType = 'NENHUMA' | 'INDICADOR' | 'TECNICO';

export type OrderStatus =
    | 'AGUARDANDO_BKO'
    | 'APROVADO_COM_VAGA'
    | 'SEM_VAGA_VENDEDOR';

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
    featured?: boolean;
    category: Exclude<OperatorCategory, 'DESTAQUE'>;
    categoryLabel: string;
    tech: string;
    accentColor: string;
    softBg: string;
    tagline: string;
    promoHeadline: string;
    plans: OperatorPlan[];
}

export interface OrderHistoryEvent {
    at: string;
    actor: string;
    note: string;
}

export interface OrderItem {
    id: string;
    protocolo: string;
    status: OrderStatus;
    criadoEm: string;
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
    cidade: string;
    uf: string;
    pontoReferencia: string;
    isCondominio: boolean;
    nomeCondominio: string;
    diaVencimento: string;
    // PIX do Cliente (sempre presente)
    clientePixTipo: PixKeyType;
    clientePixChave: string;
    // Indicação (Indicador ou Técnico — opcional)
    indicacaoTipo: IndicationType;
    indicadorNome: string;
    indicadorWhatsapp: string;
    indicadorPixTipo: PixKeyType;
    indicadorPixChave: string;
    // Documentos anexados
    documentos: {
        rgFrente: string;
        rgVerso: string;
        comprovanteResidencia: string;
        selfie: string;
    };
    // Retorno da BKO
    bkoProtocoloOperadora?: string;
    bkoObservacao?: string;
    motivoSemVaga?: string;
    historico: OrderHistoryEvent[];
}

export const CATEGORY_TABS: Array<{ id: 'DESTAQUE' | 'TODAS' | 'FIBRA' | 'MOVEL' | 'SATELITE'; label: string }> = [
    { id: 'DESTAQUE', label: '⭐ Principais (Vivo, Claro, TIM, Giga+, Nio)' },
    { id: 'TODAS', label: '🌐 Todas as Operadoras (25)' },
    { id: 'FIBRA', label: '🏠 Internet Residencial (Fibra)' },
    { id: 'MOVEL', label: '📱 Celular / Chip' },
    { id: 'SATELITE', label: '🛰️ Internet Rural / Satélite' },
];

export const OPERATORS: OperatorItem[] = [
    // ==================== 5 PRINCIPAIS EM DESTAQUE ====================
    {
        id: 'vivo',
        name: 'Vivo Fibra',
        shortName: 'VIVO',
        featured: true,
        category: 'NACIONAL',
        categoryLabel: 'Internet Fibra Nacional',
        tech: '100% Fibra Óptica + Wi-Fi 6',
        accentColor: '#660099',
        softBg: '#F5ECFA',
        tagline: 'Sinal estável para a casa toda, TV, celular e chamadas de vídeo.',
        promoHeadline: 'Instalação Grátis + Wi-Fi 6 Potente',
        plans: [
            {
                id: 'vivo-500',
                name: 'Vivo Fibra 500 Mega',
                speed: '500 Mega',
                price: 'R$ 109,90/mês',
                priceValue: 109.9,
                benefits: ['Instalação 100% gratuita', 'Modem Wi-Fi moderno incluso', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'vivo-600',
                name: 'Vivo Fibra 600 Mega + Wi-Fi 6',
                speed: '600 Mega',
                price: 'R$ 119,90/mês',
                priceValue: 119.9,
                badge: 'Mais Escolhido',
                benefits: ['Wi-Fi 6 que pega longe', 'Ideal para TV e família toda', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'vivo-1000',
                name: 'Vivo Fibra 1 Giga',
                speed: '1 Giga',
                price: 'R$ 149,90/mês',
                priceValue: 149.9,
                badge: 'Super Oferta',
                benefits: ['Velocidade máxima na casa', 'Amazon Prime incluso', 'R$ 100 no PIX após instalar'],
            },
        ],
    },
    {
        id: 'claro',
        name: 'Claro Fibra',
        shortName: 'CLARO',
        featured: true,
        category: 'NACIONAL',
        categoryLabel: 'Internet Fibra + TV',
        tech: 'Fibra / Cabo + Globoplay',
        accentColor: '#DA291C',
        softBg: '#FDECEC',
        tagline: 'Internet rápida com Globoplay incluso e opção de combinar com celular.',
        promoHeadline: '500 Mega com Globoplay Incluso',
        plans: [
            {
                id: 'claro-500',
                name: 'Claro 500 Mega + Globoplay',
                speed: '500 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Preço Baixo',
                benefits: ['Globoplay incluso sem custo', 'Wi-Fi Plus para toda casa', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'claro-750',
                name: 'Claro 750 Mega + Wi-Fi 6',
                speed: '750 Mega',
                price: 'R$ 129,90/mês',
                priceValue: 129.9,
                benefits: ['Ultravelocidade estável', 'Suporte técnico rápido', 'R$ 100 no PIX após instalar'],
            },
        ],
    },
    {
        id: 'tim',
        name: 'TIM UltraFibra',
        shortName: 'TIM',
        featured: true,
        category: 'NACIONAL',
        categoryLabel: 'Internet UltraFibra',
        tech: '100% Fibra + Streaming',
        accentColor: '#004691',
        softBg: '#EAF2FC',
        tagline: 'Fibra óptica premiada pela velocidade com filmes e séries inclusos.',
        promoHeadline: '500 Mega com Paramount+ Grátis',
        plans: [
            {
                id: 'tim-500',
                name: 'TIM UltraFibra 500 Mega',
                speed: '500 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Promoção',
                benefits: ['Paramount+ incluso', 'Instalação rápida agendada', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'tim-1000',
                name: 'TIM UltraFibra 1 Giga',
                speed: '1 Giga',
                price: 'R$ 159,90/mês',
                priceValue: 159.9,
                benefits: ['Wi-Fi 6 + Max incluso', 'Ótima para vários aparelhos', 'R$ 100 no PIX após instalar'],
            },
        ],
    },
    {
        id: 'giga-plus',
        name: 'Giga+ Fibra',
        shortName: 'GIGA+',
        featured: true,
        category: 'REGIONAL',
        categoryLabel: 'Internet Fibra Regional',
        tech: '100% Fibra Óptica + Giga+ TV',
        accentColor: '#0077CC',
        softBg: '#E6F4FE',
        tagline: 'Forte presença regional, preço acessível e instalação descomplicada.',
        promoHeadline: '600 Mega por R$ 99,90 + Instalação Grátis',
        plans: [
            {
                id: 'giga-400',
                name: 'Giga+ Fibra 400 Mega',
                speed: '400 Mega',
                price: 'R$ 89,90/mês',
                priceValue: 89.9,
                benefits: ['Ótimo custo-benefício', 'Wi-Fi Dual Band incluso', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'giga-600',
                name: 'Giga+ Fibra 600 Mega',
                speed: '600 Mega',
                price: 'R$ 99,90/mês',
                priceValue: 99.9,
                badge: 'Campeã de Vendas',
                benefits: ['Wi-Fi 6 + Giga+ TV', 'Instalação rápida no bairro', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'giga-920',
                name: 'Giga+ Fibra 920 Mega',
                speed: '920 Mega',
                price: 'R$ 129,90/mês',
                priceValue: 129.9,
                benefits: ['Máxima velocidade Giga+', 'Atendimento humanizado', 'R$ 100 no PIX após instalar'],
            },
        ],
    },
    {
        id: 'nio',
        name: 'Nio Internet',
        shortName: 'NIO',
        featured: true,
        category: 'REGIONAL',
        categoryLabel: 'Nova Geração Fibra',
        tech: '100% Fibra Óptica • Preço Fixo',
        accentColor: '#0D9488',
        softBg: '#E6F7F5',
        tagline: 'A nova internet fibra simples, transparente e sem surpresas na conta.',
        promoHeadline: '500 Mega com Preço Fixo e Zero Complicação',
        plans: [
            {
                id: 'nio-500',
                name: 'Nio Fibra 500 Mega Essencial',
                speed: '500 Mega',
                price: 'R$ 99,00/mês',
                priceValue: 99.0,
                badge: 'Novidade',
                benefits: ['Preço fixo transparente', 'Wi-Fi de longo alcance', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'nio-700',
                name: 'Nio Fibra 700 Mega Super',
                speed: '700 Mega',
                price: 'R$ 119,00/mês',
                priceValue: 119.0,
                benefits: ['Wi-Fi 6 incluso', 'Instalação ágil na sua casa', 'R$ 100 no PIX após instalar'],
            },
            {
                id: 'nio-1000',
                name: 'Nio Fibra 1 Giga Ultra',
                speed: '1 Giga',
                price: 'R$ 149,00/mês',
                priceValue: 149.0,
                benefits: ['100% fibra até o roteador', 'Ideal para família grande', 'R$ 100 no PIX após instalar'],
            },
        ],
    },

    // ==================== DEMAIS OPERADORAS EXISTENTES ====================
    {
        id: 'oi',
        name: 'Oi Fibra',
        shortName: 'OI',
        category: 'NACIONAL',
        categoryLabel: 'Internet Fibra Nacional',
        tech: 'Fibra Óptica (V.tal)',
        accentColor: '#D97706',
        softBg: '#FEF5E7',
        tagline: 'Cobertura em todo o país com fibra estável.',
        promoHeadline: 'Oi Fibra 500 Mega com Instalação Grátis',
        plans: [
            { id: 'oi-500', name: 'Oi Fibra 500 Mega', speed: '500 Mega', price: 'R$ 99,90/mês', priceValue: 99.9, benefits: ['Fibra nacional V.tal', 'Wi-Fi incluso', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'brisanet',
        name: 'Brisanet',
        shortName: 'BRISANET',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Regional + 5G',
        tech: 'Fibra Óptica + Chip 5G',
        accentColor: '#EA580C',
        softBg: '#FFF1E6',
        tagline: 'Líder no Nordeste com internet fixa + chip de celular.',
        promoHeadline: '500 Mega + Chip 5G por R$ 99,90',
        plans: [
            { id: 'brisa-500', name: 'Brisanet 500 Mega + Chip 5G', speed: '500 Mega', price: 'R$ 99,90/mês', priceValue: 99.9, benefits: ['Chip 5G incluso', 'Atendimento premiado', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'desktop',
        name: 'Desktop Fibra',
        shortName: 'DESKTOP',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Regional SP',
        tech: '100% Fibra Óptica',
        accentColor: '#B91C1C',
        softBg: '#FDECEC',
        tagline: 'Referência no interior e litoral de São Paulo.',
        promoHeadline: '500 Mega por R$ 89,90/mês',
        plans: [
            { id: 'desktop-500', name: 'Desktop Fibra 500 Mega', speed: '500 Mega', price: 'R$ 89,90/mês', priceValue: 89.9, benefits: ['Instalação expressa', 'Wi-Fi potente', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'algar',
        name: 'Algar Telecom',
        shortName: 'ALGAR',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Regional',
        tech: 'Fibra Óptica',
        accentColor: '#047857',
        softBg: '#E7F6F0',
        tagline: 'Forte em MG, interior de SP, GO e MS.',
        promoHeadline: '400 Mega com Suporte 24h',
        plans: [
            { id: 'algar-400', name: 'Algar Fibra 400 Mega', speed: '400 Mega', price: 'R$ 99,90/mês', priceValue: 99.9, benefits: ['Suporte 24 horas', 'Wi-Fi Dual Band', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'vero',
        name: 'Vero Internet',
        shortName: 'VERO',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Sul & Sudeste',
        tech: 'Fibra (+Americanet)',
        accentColor: '#BE185D',
        softBg: '#FCEBF3',
        tagline: 'Internet de verdade no Sul e Sudeste.',
        promoHeadline: '500 Mega + Vero Vídeo',
        plans: [
            { id: 'vero-500', name: 'Vero Fibra 500 Mega', speed: '500 Mega', price: 'R$ 95,00/mês', priceValue: 95.0, benefits: ['Vero Vídeo incluso', 'Wi-Fi grátis', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'unifique',
        name: 'Unifique',
        shortName: 'UNIFIQUE',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Sul',
        tech: 'Fibra + 5G Sul',
        accentColor: '#1D4ED8',
        softBg: '#EBF1FD',
        tagline: 'Eleita a melhor internet fixa do Sul do Brasil.',
        promoHeadline: '600 Mega com Qualidade Premiada',
        plans: [
            { id: 'unifique-600', name: 'Unifique 600 Mega', speed: '600 Mega', price: 'R$ 99,90/mês', priceValue: 99.9, benefits: ['Qualidade nº 1 no Sul', 'Wi-Fi incluso', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'ligga',
        name: 'Ligga Telecom',
        shortName: 'LIGGA',
        category: 'REGIONAL',
        categoryLabel: 'Fibra PR & Norte',
        tech: 'Fibra Óptica (ex-Copel)',
        accentColor: '#0369A1',
        softBg: '#E6F3FA',
        tagline: 'Antiga Copel Telecom, com forte presença no PR e Norte.',
        promoHeadline: '500 Mega Upload Rápido',
        plans: [
            { id: 'ligga-500', name: 'Ligga Fibra 500 Mega', speed: '500 Mega', price: 'R$ 99,90/mês', priceValue: 99.9, benefits: ['Fibra estável', 'Suporte local', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'tecpar',
        name: 'Brasil TecPar (Amigo)',
        shortName: 'AMIGO',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Regional',
        tech: 'Fibra Óptica',
        accentColor: '#15803D',
        softBg: '#EAF7EE',
        tagline: 'Atendimento próximo no Sul, Sudeste e Centro-Oeste.',
        promoHeadline: '500 Mega por R$ 89,90',
        plans: [
            { id: 'tecpar-500', name: 'Amigo Fibra 500 Mega', speed: '500 Mega', price: 'R$ 89,90/mês', priceValue: 89.9, benefits: ['Wi-Fi 5GHz', 'Instalação rápida', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'cabo',
        name: 'Cabo Telecom / Conexão',
        shortName: 'CABO',
        category: 'REGIONAL',
        categoryLabel: 'Fibra Regional',
        tech: 'Fibra Óptica',
        accentColor: '#0F766E',
        softBg: '#E7F6F5',
        tagline: 'Internet residencial rápida e estável na sua região.',
        promoHeadline: '400 Mega Fibra por R$ 89,90',
        plans: [
            { id: 'cabo-400', name: 'Conexão Fibra 400 Mega', speed: '400 Mega', price: 'R$ 89,90/mês', priceValue: 89.9, benefits: ['Suporte regional', 'Wi-Fi incluso', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'sky-fibra',
        name: 'Sky Fibra',
        shortName: 'SKY',
        category: 'REGIONAL',
        categoryLabel: 'Fibra + TV',
        tech: 'Fibra Rede Neutra',
        accentColor: '#C81E1E',
        softBg: '#FDECEC',
        tagline: 'Internet fibra da Sky com opção de canais Sky+.',
        promoHeadline: '400 Mega com Sky+ Incluso',
        plans: [
            { id: 'sky-400', name: 'Sky Fibra 400 Mega', speed: '400 Mega', price: 'R$ 99,90/mês', priceValue: 99.9, benefits: ['Sky+ incluso', 'Cobertura nacional', 'R$ 100 no PIX após instalar'] },
        ],
    },
    // MVNOs (Celular / Chip)
    {
        id: 'nucel',
        name: 'Nubank (NuCel)',
        shortName: 'NUCEL',
        category: 'MVNO',
        categoryLabel: 'Celular Digital',
        tech: 'Chip / eSIM 5G',
        accentColor: '#7E22CE',
        softBg: '#F4EBFC',
        tagline: 'Plano de celular simples sem fidelidade.',
        promoHeadline: '25GB no Celular sem Fidelidade',
        plans: [
            { id: 'nucel-25', name: 'NuCel 25GB 5G', speed: '25GB 5G', price: 'R$ 55,00/mês', priceValue: 55.0, benefits: ['Sem fidelidade', 'WhatsApp ilimitado', 'Ativação fácil'] },
        ],
    },
    {
        id: 'correios',
        name: 'Correios Celular',
        shortName: 'CORREIOS',
        category: 'MVNO',
        categoryLabel: 'Celular Nacional',
        tech: 'Chip 4G / 5G',
        accentColor: '#CA8A04',
        softBg: '#FEF9E3',
        tagline: 'Sinal nacional com WhatsApp livre.',
        promoHeadline: '20GB + WhatsApp Livre por R$ 40',
        plans: [
            { id: 'correios-20', name: 'Correios Controle 20GB', speed: '20GB', price: 'R$ 40,00/mês', priceValue: 40.0, benefits: ['WhatsApp ilimitado', 'Ligações ilimitadas', 'Cobertura nacional'] },
        ],
    },
    {
        id: 'intercel',
        name: 'Inter Cel',
        shortName: 'INTER',
        category: 'MVNO',
        categoryLabel: 'Celular Digital',
        tech: 'Chip 5G',
        accentColor: '#EA580C',
        softBg: '#FFF1E6',
        tagline: 'Celular econômico integrado ao Banco Inter.',
        promoHeadline: '15GB por R$ 35/mês',
        plans: [
            { id: 'inter-15', name: 'Inter Cel 15GB', speed: '15GB', price: 'R$ 35,00/mês', priceValue: 35.0, benefits: ['Sem multa', 'Cashback no app', 'Ligações ilimitadas'] },
        ],
    },
    {
        id: 'laricel',
        name: 'Laricel',
        shortName: 'LARICEL',
        category: 'MVNO',
        categoryLabel: 'Celular Digital',
        tech: 'Chip 4G / 5G',
        accentColor: '#DB2777',
        softBg: '#FCEBF4',
        tagline: 'Planos móveis práticos para o dia a dia.',
        promoHeadline: '20GB por R$ 39,90',
        plans: [
            { id: 'lari-20', name: 'Laricel 20GB', speed: '20GB', price: 'R$ 39,90/mês', priceValue: 39.9, benefits: ['WhatsApp incluso', 'Sem fidelidade', 'Sinal nacional'] },
        ],
    },
    {
        id: 'fluke',
        name: 'Fluke',
        shortName: 'FLUKE',
        category: 'MVNO',
        categoryLabel: 'Celular Sob Medida',
        tech: 'Chip Digital',
        accentColor: '#16A34A',
        softBg: '#EAF8EE',
        tagline: 'Monte o plano do jeito que você usa.',
        promoHeadline: '15GB por R$ 34,90',
        plans: [
            { id: 'fluke-15', name: 'Fluke 15GB', speed: '15GB', price: 'R$ 34,90/mês', priceValue: 34.9, benefits: ['Sem sustos na fatura', 'Tudo pelo celular', 'Sinal nacional'] },
        ],
    },
    {
        id: 'veek',
        name: 'Veek',
        shortName: 'VEEK',
        category: 'MVNO',
        categoryLabel: 'Celular Flexível',
        tech: 'Chip Digital',
        accentColor: '#4F46E5',
        softBg: '#EEF0FE',
        tagline: 'Telefonia móvel acessível no aplicativo.',
        promoHeadline: '12GB por R$ 39,00',
        plans: [
            { id: 'veek-12', name: 'Veek Ultra 12GB', speed: '12GB', price: 'R$ 39,00/mês', priceValue: 39.0, benefits: ['Sem contrato fixo', 'Sinal em todo Brasil', 'Fácil de usar'] },
        ],
    },
    {
        id: 'varejo-chip',
        name: 'Magalu / Americanas Chip',
        shortName: 'MAGALU',
        category: 'MVNO',
        categoryLabel: 'Celular Varejo',
        tech: 'Chip 4G / 5G',
        accentColor: '#0284C7',
        softBg: '#E6F4FC',
        tagline: 'Chip prático com vantagens nas lojas parceiras.',
        promoHeadline: '15GB por R$ 30,00',
        plans: [
            { id: 'varejo-15', name: 'Chip Varejo 15GB', speed: '15GB', price: 'R$ 30,00/mês', priceValue: 30.0, benefits: ['Preço econômico', 'WhatsApp incluso', 'Cobertura nacional'] },
        ],
    },
    // Satélite (Rural / Sítio / Fazenda)
    {
        id: 'starlink',
        name: 'Starlink (Satélite)',
        shortName: 'STARLINK',
        category: 'SATELITE',
        categoryLabel: 'Internet Rural / Sítio',
        tech: 'Antena via Satélite',
        accentColor: '#1E293B',
        softBg: '#EDF1F6',
        tagline: 'Internet rápida para fazendas, sítios e locais onde não chega fibra.',
        promoHeadline: 'Pega em 100% do Brasil (Sítios e Fazendas)',
        plans: [
            { id: 'starlink-res', name: 'Starlink Residencial / Rural', speed: '250 Mega', price: 'R$ 184,00/mês', priceValue: 184.0, badge: 'Área Rural', benefits: ['Pega em qualquer lugar do Brasil', 'Ótima para fazendas e sítios', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'hughesnet',
        name: 'HughesNet',
        shortName: 'HUGHESNET',
        category: 'SATELITE',
        categoryLabel: 'Internet Rural',
        tech: 'Satélite Rural',
        accentColor: '#0369A1',
        softBg: '#E6F3FA',
        tagline: 'Internet via satélite tradicional para área rural.',
        promoHeadline: 'Internet onde a fibra não chega',
        plans: [
            { id: 'hughes-rural', name: 'HughesNet Rural Plus', speed: '50 Mega', price: 'R$ 179,90/mês', priceValue: 179.9, benefits: ['Wi-Fi incluso', 'Instalação em zona rural', 'R$ 100 no PIX após instalar'] },
        ],
    },
    {
        id: 'viasat',
        name: 'Viasat',
        shortName: 'VIASAT',
        category: 'SATELITE',
        categoryLabel: 'Satélite Brasil',
        tech: 'Satélite Alta Capacidade',
        accentColor: '#0F766E',
        softBg: '#E7F6F5',
        tagline: 'Internet via satélite para casas e comércios no interior.',
        promoHeadline: 'Cobertura Rural em Todo o País',
        plans: [
            { id: 'viasat-100', name: 'Viasat Rural Ilimitado', speed: '100 Mega', price: 'R$ 199,90/mês', priceValue: 199.9, benefits: ['Cobertura remota', 'Atendimento especializado', 'R$ 100 no PIX após instalar'] },
        ],
    },
];

export const MOCK_CEPS: Record<string, { logradouro: string; bairro: string; cidade: string; uf: string }> = {
    '77020020': { logradouro: 'Quadra 104 Sul, Av. LO-03', bairro: 'Plano Diretor Sul', cidade: 'Palmas', uf: 'TO' },
    '01310100': { logradouro: 'Avenida Paulista', bairro: 'Bela Vista', cidade: 'São Paulo', uf: 'SP' },
    '28680000': { logradouro: 'Rua Coronel João de Moraes', bairro: 'Centro', cidade: 'Cachoeiras de Macacu', uf: 'RJ' },
};

export const INITIAL_DEMO_ORDERS: OrderItem[] = [
    {
        id: 'demo-1',
        protocolo: 'BN-2026-482190',
        status: 'AGUARDANDO_BKO',
        criadoEm: 'Hoje às 18:10',
        operadoraId: 'vivo',
        operadoraNome: 'Vivo Fibra',
        planoId: 'vivo-600',
        planoNome: 'Vivo Fibra 600 Mega + Wi-Fi 6',
        planoVelocidade: '600 Mega',
        planoPreco: 'R$ 119,90/mês',
        clienteNome: 'Seu José Antônio da Silva',
        clienteCpf: '234.567.890-12',
        clienteNascimento: '1962-04-18',
        clienteNomeMae: 'Dona Aparecida da Silva',
        clienteWhatsapp: '(11) 98765-4321',
        clienteTelefone2: '(11) 99120-3344',
        clienteEmail: 'jose.silva@email.com',
        cep: '01310-100',
        logradouro: 'Avenida Paulista',
        numero: '1540',
        complemento: 'Apto 42',
        bairro: 'Bela Vista',
        cidade: 'São Paulo',
        uf: 'SP',
        pontoReferencia: 'Em frente à padaria',
        isCondominio: true,
        nomeCondominio: 'Edifício Bela Vista',
        diaVencimento: '10',
        clientePixTipo: 'CPF',
        clientePixChave: '234.567.890-12',
        indicacaoTipo: 'INDICADOR',
        indicadorNome: 'Marcos (Sobrinho)',
        indicadorWhatsapp: '(11) 97444-1100',
        indicadorPixTipo: 'TELEFONE',
        indicadorPixChave: '(11) 97444-1100',
        documentos: {
            rgFrente: 'rg_frente_jose.jpg',
            rgVerso: 'rg_verso_jose.jpg',
            comprovanteResidencia: 'conta_luz_jose.pdf',
            selfie: 'selfie_jose.jpg',
        },
        historico: [
            { at: 'Hoje às 18:10', actor: 'Cliente', note: 'Cadastro enviado pela promoção Vivo Fibra 600 Mega (com indicação de Marcos).' },
        ],
    },
    {
        id: 'demo-2',
        protocolo: 'BN-2026-482155',
        status: 'SEM_VAGA_VENDEDOR',
        criadoEm: 'Hoje às 17:35',
        operadoraId: 'giga-plus',
        operadoraNome: 'Giga+ Fibra',
        planoId: 'giga-600',
        planoNome: 'Giga+ Fibra 600 Mega',
        planoVelocidade: '600 Mega',
        planoPreco: 'R$ 99,90/mês',
        clienteNome: 'Dona Maria Helena Ferreira',
        clienteCpf: '345.678.901-23',
        clienteNascimento: '1958-09-22',
        clienteNomeMae: 'Terezinha Ferreira',
        clienteWhatsapp: '(21) 99612-8877',
        clienteTelefone2: '',
        clienteEmail: 'maria.helena@email.com',
        cep: '28680-000',
        logradouro: 'Rua Coronel João de Moraes',
        numero: '88',
        complemento: 'Casa B',
        bairro: 'Centro',
        cidade: 'Cachoeiras de Macacu',
        uf: 'RJ',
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
            comprovanteResidencia: 'conta_agua_maria.pdf',
            selfie: 'selfie_maria.jpg',
        },
        motivoSemVaga: 'Caixa da rua (CTO) da Giga+ está sem porta livre no momento.',
        bkoObservacao: 'Verificar disponibilidade na Nio Internet ou Claro Fibra para esse CEP.',
        historico: [
            { at: 'Hoje às 17:35', actor: 'Cliente', note: 'Cadastro enviado pela promoção Giga+ Fibra 600 Mega (indicação de técnico).' },
            { at: 'Hoje às 17:48', actor: 'BKO (Análise)', note: 'Sem vaga na Giga+ — Caixa da rua lotada. Devolvido ao vendedor para sugerir nova operadora.' },
        ],
    },
];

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
