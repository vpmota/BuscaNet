export type OperatorCategory = 'NACIONAL' | 'REGIONAL' | 'MVNO' | 'SATELITE';

export interface OperatorPlan {
    id: string;
    name: string;
    speed: string;
    price: string;
    priceValue: number;
    badge?: string;
    extras: string;
}

export interface OperatorItem {
    id: string;
    name: string;
    category: OperatorCategory;
    categoryLabel: string;
    tech: string;
    description: string;
    plans: OperatorPlan[];
}

export const CATEGORY_LABELS: Record<'TODOS' | OperatorCategory, string> = {
    TODOS: 'Todas (24)',
    NACIONAL: 'Grandes Grupos (4)',
    REGIONAL: 'Regionais / ISPs (10)',
    MVNO: 'MVNOs Virtuais (7)',
    SATELITE: 'Via Satélite (3)',
};

export const OPERATORS: OperatorItem[] = [
    // 1. Grandes Grupos Nacionais (4)
    {
        id: 'vivo',
        name: 'Vivo (Telefônica Brasil)',
        category: 'NACIONAL',
        categoryLabel: 'Grande Grupo',
        tech: 'Vivo Fibra + 5G',
        description: 'Atuação nacional em banda larga por fibra óptica e rede móvel 5G.',
        plans: [
            { id: 'vivo-500', name: 'Vivo Fibra 500 Mega', speed: '500 Mbps', price: 'R$ 109,90/mês', priceValue: 109.9, extras: 'Wi-Fi 6 incluso' },
            { id: 'vivo-600', name: 'Vivo Fibra 600 Mega + Wi-Fi 6', speed: '600 Mbps', price: 'R$ 119,90/mês', priceValue: 119.9, badge: 'Mais Contratado', extras: 'Instalação grátis' },
            { id: 'vivo-1000', name: 'Vivo Fibra 1 Giga', speed: '1.000 Mbps', price: 'R$ 149,90/mês', priceValue: 149.9, badge: 'Lançamento', extras: 'Wi-Fi 6 + Amazon Prime' },
        ],
    },
    {
        id: 'claro',
        name: 'Claro',
        category: 'NACIONAL',
        categoryLabel: 'Grande Grupo',
        tech: 'Fibra / Coaxial + 5G',
        description: 'Atuação nacional via cabo coaxial/fibra (Claro net virtua) e telefonia móvel.',
        plans: [
            { id: 'claro-500', name: 'Claro Fibra 500 Mega', speed: '500 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, badge: 'Oferta', extras: 'Wi-Fi Plus + Globoplay' },
            { id: 'claro-750', name: 'Claro Fibra 750 Mega + 5G', speed: '750 Mbps', price: 'R$ 129,90/mês', priceValue: 129.9, extras: 'Combo móvel 5G' },
        ],
    },
    {
        id: 'tim',
        name: 'TIM',
        category: 'NACIONAL',
        categoryLabel: 'Grande Grupo',
        tech: '5G + TIM UltraFibra',
        description: 'Cobertura nacional na rede móvel 5G e expansão acelerada em TIM UltraFibra.',
        plans: [
            { id: 'tim-500', name: 'TIM UltraFibra 500 Mega', speed: '500 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, extras: 'Paramount+ incluso' },
            { id: 'tim-1000', name: 'TIM UltraFibra 1 Giga', speed: '1.000 Mbps', price: 'R$ 159,90/mês', priceValue: 159.9, extras: 'Wi-Fi 6 + Max' },
        ],
    },
    {
        id: 'oi',
        name: 'Oi (Oi Fibra / V.tal)',
        category: 'NACIONAL',
        categoryLabel: 'Grande Grupo',
        tech: 'Fibra Óptica / B2B',
        description: 'Focada em fibra óptica residencial (Oi Fibra / V.tal) e soluções corporativas.',
        plans: [
            { id: 'oi-400', name: 'Oi Fibra 400 Mega', speed: '400 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, extras: 'Rede neutra V.tal' },
            { id: 'oi-600', name: 'Oi Fibra X 600 Mega', speed: '600 Mbps', price: 'R$ 119,90/mês', priceValue: 119.9, extras: 'Fibra até o cômodo' },
        ],
    },

    // 2. Operadoras Regionais / ISPs (10)
    {
        id: 'giga-plus',
        name: 'Giga+ Fibra (Alloha)',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra Óptica',
        description: 'Grupo Alloha Fibra (Sumicity, Mob, VIP e outros) com atuação multirregional.',
        plans: [
            { id: 'giga-400', name: 'Giga+ Fibra 400 Mega', speed: '400 Mbps', price: 'R$ 89,90/mês', priceValue: 89.9, extras: 'Ficha GIGA+ Padrão' },
            { id: 'giga-600', name: 'Giga+ Fibra 600 Mega', speed: '600 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, badge: 'Destaque Ficha GIGA+', extras: 'Wi-Fi 6 + Giga+ TV' },
            { id: 'giga-920', name: 'Giga+ Fibra 920 Mega', speed: '920 Mbps', price: 'R$ 129,90/mês', priceValue: 129.9, extras: 'Máxima estabilidade' },
        ],
    },
    {
        id: 'brisanet',
        name: 'Brisanet',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra + 5G Regional',
        description: 'Forte atuação no Nordeste e expansão própria em rede móvel 5G regional.',
        plans: [
            { id: 'brisa-500', name: 'Brisanet 500 Mega + Chip 5G', speed: '500 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, badge: 'Combo 5G', extras: 'Chip 5G incluso' },
            { id: 'brisa-1000', name: 'Brisanet 1 Giga Fibra', speed: '1.000 Mbps', price: 'R$ 139,90/mês', priceValue: 139.9, extras: 'Wi-Fi 6 incluso' },
        ],
    },
    {
        id: 'algar',
        name: 'Algar Telecom',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra + B2B Nacional',
        description: 'Triângulo Mineiro, interior de SP, Goiás, MS e atendimento corporativo nacional.',
        plans: [
            { id: 'algar-400', name: 'Algar Fibra 400 Mega', speed: '400 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, extras: 'Suporte 24h' },
            { id: 'algar-600', name: 'Algar Fibra 600 Mega', speed: '600 Mbps', price: 'R$ 119,90/mês', priceValue: 119.9, extras: 'Wi-Fi Dual Band' },
        ],
    },
    {
        id: 'desktop',
        name: 'Desktop',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra Óptica',
        description: 'Um dos maiores ISPs do Brasil, com liderança no interior e litoral de São Paulo.',
        plans: [
            { id: 'desktop-500', name: 'Desktop Fibra 500 Mega', speed: '500 Mbps', price: 'R$ 89,90/mês', priceValue: 89.9, extras: 'Instalação rápida' },
            { id: 'desktop-1000', name: 'Desktop 1 Giga Gamer', speed: '1.000 Mbps', price: 'R$ 139,90/mês', priceValue: 139.9, extras: 'Rota otimizada' },
        ],
    },
    {
        id: 'vero',
        name: 'Vero Internet',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra (+Americanet)',
        description: 'Forte presença no Sul e Sudeste, consolidada após fusão com a Americanet.',
        plans: [
            { id: 'vero-500', name: 'Vero Fibra 500 Mega', speed: '500 Mbps', price: 'R$ 95,00/mês', priceValue: 95.0, extras: 'Vero Vídeo + Segurança' },
        ],
    },
    {
        id: 'unifique',
        name: 'Unifique',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra + 5G Sul',
        description: 'Referência em qualidade de internet fixa e móvel em SC, PR e RS.',
        plans: [
            { id: 'unifique-600', name: 'Unifique 600 Mega Fibra', speed: '600 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, extras: 'Eleita melhor do Sul' },
        ],
    },
    {
        id: 'ligga',
        name: 'Ligga Telecom',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra + 5G Norte',
        description: 'Antiga Copel Telecom, forte no Paraná e expansão na Região Norte.',
        plans: [
            { id: 'ligga-500', name: 'Ligga Fibra 500 Mega', speed: '500 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, extras: 'Upload simétrico' },
        ],
    },
    {
        id: 'tecpar',
        name: 'Brasil TecPar',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Ávato / Amigo Internet',
        description: 'Grupo consolidado com atuação no Sul, Sudeste e Centro-Oeste.',
        plans: [
            { id: 'tecpar-500', name: 'Amigo Fibra 500 Mega', speed: '500 Mbps', price: 'R$ 89,90/mês', priceValue: 89.9, extras: 'Wi-Fi 5GHz' },
        ],
    },
    {
        id: 'cabo',
        name: 'Cabo Telecom / Conexão',
        category: 'REGIONAL',
        categoryLabel: 'ISP Regional',
        tech: 'Fibra Óptica',
        description: 'Operadora regional consolidada em banda larga de ultravelocidade.',
        plans: [
            { id: 'cabo-400', name: 'Conexão Fibra 400 Mega', speed: '400 Mbps', price: 'R$ 89,90/mês', priceValue: 89.9, extras: 'Suporte local' },
        ],
    },
    {
        id: 'sky-fibra',
        name: 'Sky Fibra',
        category: 'REGIONAL',
        categoryLabel: 'Rede Neutra',
        tech: 'Fibra + TV',
        description: 'Banda larga fixa em fibra via rede neutra em todo o país + Sky+.',
        plans: [
            { id: 'sky-400', name: 'Sky Fibra 400 Mega', speed: '400 Mbps', price: 'R$ 99,90/mês', priceValue: 99.9, extras: 'Sky+ streaming' },
        ],
    },

    // 3. MVNOs Virtuais (7)
    {
        id: 'correios',
        name: 'Correios Celular',
        category: 'MVNO',
        categoryLabel: 'MVNO',
        tech: 'Móvel Pré / Controle',
        description: 'Operadora virtual com cobertura nacional e capilaridade nas agências.',
        plans: [
            { id: 'correios-20', name: 'Correios Controle 20GB', speed: '5G / 4G', price: 'R$ 40,00/mês', priceValue: 40.0, extras: 'WhatsApp ilimitado' },
        ],
    },
    {
        id: 'nucel',
        name: 'Nubank (NuCel)',
        category: 'MVNO',
        categoryLabel: 'MVNO Digital',
        tech: 'eSIM 5G',
        description: 'Telefonia móvel 100% digital integrada ao aplicativo Nubank sem fidelidade.',
        plans: [
            { id: 'nucel-25', name: 'NuCel eSIM 25GB 5G', speed: '5G Digital', price: 'R$ 55,00/mês', priceValue: 55.0, badge: 'Sem Fidelidade', extras: 'Ativação instantânea' },
        ],
    },
    {
        id: 'intercel',
        name: 'Inter Cel',
        category: 'MVNO',
        categoryLabel: 'MVNO Digital',
        tech: 'Móvel + Cashback',
        description: 'Operadora virtual do Banco Inter integrada ao Super App com benefícios.',
        plans: [
            { id: 'inter-15', name: 'Inter Cel 15GB', speed: '5G / 4G', price: 'R$ 35,00/mês', priceValue: 35.0, extras: 'Cashback na conta' },
        ],
    },
    {
        id: 'laricel',
        name: 'Laricel',
        category: 'MVNO',
        categoryLabel: 'MVNO',
        tech: 'Móvel Digital',
        description: 'Planos móveis flexíveis com foco em experiência digital e cobertura nacional.',
        plans: [
            { id: 'lari-20', name: 'Laricel Digital 20GB', speed: '5G / 4G', price: 'R$ 39,90/mês', priceValue: 39.9, extras: 'Sem fidelidade' },
        ],
    },
    {
        id: 'fluke',
        name: 'Fluke',
        category: 'MVNO',
        categoryLabel: 'MVNO Digital',
        tech: 'Pacote Sob Medida',
        description: 'Operadora totalmente digital para montar pacotes personalizados de dados e voz.',
        plans: [
            { id: 'fluke-15', name: 'Fluke Sob Medida 15GB', speed: '5G / 4G', price: 'R$ 34,90/mês', priceValue: 34.9, extras: 'Customizável no app' },
        ],
    },
    {
        id: 'veek',
        name: 'Veek',
        category: 'MVNO',
        categoryLabel: 'MVNO Freemium',
        tech: 'Móvel Digital',
        description: 'Modelo inovador de telefonia móvel com opções acessíveis gerenciadas no app.',
        plans: [
            { id: 'veek-ultra', name: 'Veek Ultra 12GB', speed: '4G / 5G', price: 'R$ 39,00/mês', priceValue: 39.0, extras: 'Sem assinatura fixa' },
        ],
    },
    {
        id: 'varejo-chip',
        name: 'Americanas / Magalu Chip',
        category: 'MVNO',
        categoryLabel: 'MVNO Varejo',
        tech: 'Móvel Varejo',
        description: 'Operações móveis virtuais com vantagens exclusivas nas grandes redes varejistas.',
        plans: [
            { id: 'varejo-15', name: 'Chip Varejo 15GB', speed: '4G / 5G', price: 'R$ 30,00/mês', priceValue: 30.0, extras: 'Benefícios em loja' },
        ],
    },

    // 4. Internet Via Satélite (3)
    {
        id: 'starlink',
        name: 'Starlink (SpaceX)',
        category: 'SATELITE',
        categoryLabel: 'Satélite LEO',
        tech: 'Órbita Baixa',
        description: 'Constelação de órbita baixa com alta velocidade e cobertura em áreas rurais e remotas.',
        plans: [
            { id: 'starlink-res', name: 'Starlink Residencial / Rural', speed: '250 Mbps', price: 'R$ 184,00/mês', priceValue: 184.0, badge: '100% Brasil', extras: 'Baixa latência (35ms)' },
        ],
    },
    {
        id: 'hughesnet',
        name: 'HughesNet',
        category: 'SATELITE',
        categoryLabel: 'Satélite GEO',
        tech: 'Cobertura Rural',
        description: 'Internet via satélite consolidada para residências e negócios fora da área urbana.',
        plans: [
            { id: 'hughes-rural', name: 'HughesNet Rural Plus', speed: '50 Mbps', price: 'R$ 179,90/mês', priceValue: 179.9, extras: 'Wi-Fi incluso' },
        ],
    },
    {
        id: 'viasat',
        name: 'Viasat',
        category: 'SATELITE',
        categoryLabel: 'Satélite Alta Cap.',
        tech: 'Nacional / Rural',
        description: 'Banda larga satelital de alta capacidade para áreas remotas, escolas e empresas.',
        plans: [
            { id: 'viasat-100', name: 'Viasat Ilimitado Rural', speed: '100 Mbps', price: 'R$ 199,90/mês', priceValue: 199.9, extras: 'Cobertura remota' },
        ],
    },
];

// Registro simulado para demonstrar Single Identity (CPF Único) da documentação
export const DEMO_SINGLE_IDENTITY = {
    cpf: '111.222.333-44',
    nome: 'Carlos Eduardo Mendes',
    email: 'carlos.mendes@buscanet.com.br',
    telefone: '(63) 99982-4410',
    telefone2: '(63) 98410-2201',
    dataNascimento: '1991-06-14',
    rg: '1.284.990 SSP/TO',
    nomeMae: 'Maria Aparecida Mendes',
    chavePix: '111.222.333-44',
    tipoChavePix: 'CPF' as const,
    existingRoles: ['INDICADOR'],
};

export interface MockAddress {
    logradouro: string;
    bairro: string;
    cidade: string;
    uf: string;
}

export const MOCK_CEPS: Record<string, MockAddress> = {
    '77020020': {
        logradouro: 'Quadra 104 Sul, Av. LO-03',
        bairro: 'Plano Diretor Sul',
        cidade: 'Palmas',
        uf: 'TO',
    },
    '01310100': {
        logradouro: 'Avenida Paulista',
        bairro: 'Bela Vista',
        cidade: 'São Paulo',
        uf: 'SP',
    },
    '28680000': {
        logradouro: 'Rua Coronel João de Moraes',
        bairro: 'Centro',
        cidade: 'Cachoeiras de Macacu',
        uf: 'RJ',
    },
};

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
