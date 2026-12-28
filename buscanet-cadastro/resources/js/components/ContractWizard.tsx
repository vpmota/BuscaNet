import { useEffect, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    ArrowLeft,
    ArrowRight,
    MapPin,
    Search,
    ShieldCheck,
    Sparkles,
    Zap,
    CheckCircle2,
    Building2,
} from 'lucide-react';
import { colors, fonts } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    CATEGORY_LABELS,
    DEMO_SINGLE_IDENTITY,
    MOCK_CEPS,
    OPERATORS,
    generateProtocol,
    maskCEP,
    maskCPF,
    maskPhone,
    type OperatorCategory,
    type OperatorItem,
    type OperatorPlan,
} from '../data/mockCatalog';
import { BiometryUploadStep, type BiometryState } from './BiometryUploadStep';
import {
    ProtocolConfirmation,
    type ProtocolSummaryData,
} from './ProtocolConfirmation';
import type { AccountPrefillData, PixKeyType } from './AccountSignupForm';

interface ContractWizardProps {
    step: number;
    onStepChange: (step: number) => void;
    prefill: AccountPrefillData | null;
    onSelectionSummaryChange: (summary: {
        operatorName: string;
        planName: string;
        planPrice: string;
        planSpeed: string;
    }) => void;
    onSingleIdentityChange: (detected: boolean) => void;
    onGoToAccount: () => void;
}

const DUE_DAYS = ['2', '5', '8', '10'];
const PAYMENT_METHODS = ['Boleto Digital', 'Débito Automático', 'PIX Recorrente', 'Cartão de Crédito'];
const PIX_TYPES: Array<{ id: PixKeyType; label: string }> = [
    { id: 'CPF', label: 'CPF' },
    { id: 'EMAIL', label: 'E-mail' },
    { id: 'TELEFONE', label: 'Telefone' },
    { id: 'CHAVE_ALEATORIA', label: 'Chave Aleatória' },
];

const styles = stylex.create({
    tabsRow: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '14px',
    },
    opGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 820px)': 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 540px)': '1fr',
        },
        gap: '10px',
        maxHeight: '280px',
        overflowY: 'auto',
        paddingRight: '4px',
        marginBottom: '20px',
    },
    opCard: {
        textAlign: 'left',
        paddingTop: '13px',
        paddingBottom: '13px',
        paddingLeft: '14px',
        paddingRight: '14px',
        backgroundColor: {
            default: colors.navyInput,
            ':hover': 'rgba(8, 32, 74, 0.72)',
        },
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    opCardSelected: {
        borderColor: colors.cyan,
        backgroundColor: colors.cyanSoft,
    },
    opTag: {
        fontFamily: fonts.display,
        fontSize: '9.5px',
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: colors.cyan,
    },
    opTagGold: {
        color: colors.gold,
    },
    opName: {
        fontFamily: fonts.display,
        fontSize: '13px',
        fontWeight: 700,
        color: colors.white,
        marginTop: '4px',
    },
    opTech: {
        fontSize: '11.5px',
        color: colors.muted,
        marginTop: '2px',
    },
    planGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(auto-fit, minmax(210px, 1fr))',
            '@media (max-width: 600px)': '1fr',
        },
        gap: '12px',
    },
    planCard: {
        textAlign: 'left',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '10px',
        transition: 'all 0.2s ease',
    },
    planCardSelected: {
        borderColor: colors.gold,
        backgroundColor: colors.goldSoft,
    },
    searchWrap: {
        position: 'relative',
        marginBottom: '14px',
    },
    searchIcon: {
        position: 'absolute',
        left: '13px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: colors.muted,
        pointerEvents: 'none',
    },
    cepRow: {
        display: 'flex',
        gap: '10px',
        alignItems: 'stretch',
    },
    termsBox: {
        maxHeight: '185px',
        overflowY: 'auto',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        fontSize: '12.5px',
        color: colors.textSoft,
        lineHeight: 1.65,
        marginBottom: '14px',
    },
    checkRow: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        paddingTop: '13px',
        paddingBottom: '13px',
        paddingLeft: '14px',
        paddingRight: '14px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        cursor: 'pointer',
        fontSize: '12.5px',
        color: colors.textSoft,
    },
    condoRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
        paddingLeft: '12px',
        paddingRight: '12px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        cursor: 'pointer',
        fontSize: '13px',
        color: colors.white,
    },
});

export function ContractWizard({
    step,
    onStepChange,
    prefill,
    onSelectionSummaryChange,
    onSingleIdentityChange,
    onGoToAccount,
}: ContractWizardProps) {
    // Etapa 1: Operadora, Plano & Origem
    const [category, setCategory] = useState<'TODOS' | OperatorCategory>('TODOS');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedOperator, setSelectedOperator] = useState<OperatorItem>(OPERATORS[4]); // Giga+ Fibra destaque
    const [selectedPlan, setSelectedPlan] = useState<OperatorPlan>(OPERATORS[4].plans[1]);
    const [origemTipo, setOrigemTipo] = useState<'DIRETO' | 'INDICADOR' | 'TECNICO'>('DIRETO');
    const [codigoIndicacao, setCodigoIndicacao] = useState('');

    // Etapa 2: Dados Pessoais (Ficha GIGA+)
    const [cpf, setCpf] = useState('');
    const [nome, setNome] = useState('');
    const [dataNascimento, setDataNascimento] = useState('');
    const [rg, setRg] = useState('');
    const [nomeMae, setNomeMae] = useState('');
    const [nomePai, setNomePai] = useState('');
    const [email, setEmail] = useState('');
    const [celular1, setCelular1] = useState('');
    const [celular2, setCelular2] = useState('');
    const [singleDetected, setSingleDetected] = useState(false);

    // Etapa 3: Endereço & Preferências
    const [cep, setCep] = useState('');
    const [cepMessage, setCepMessage] = useState<string | null>(null);
    const [logradouro, setLogradouro] = useState('');
    const [numero, setNumero] = useState('');
    const [complemento, setComplemento] = useState('');
    const [bairro, setBairro] = useState('');
    const [cidade, setCidade] = useState('');
    const [uf, setUf] = useState('');
    const [pontoReferencia, setPontoReferencia] = useState('');
    const [isCondominio, setIsCondominio] = useState(false);
    const [nomeCondominio, setNomeCondominio] = useState('');
    const [diaVencimento, setDiaVencimento] = useState('10');
    const [formaPagamento, setFormaPagamento] = useState('Boleto Digital');
    const [preferenciaDia, setPreferenciaDia] = useState('');
    const [preferenciaTurno, setPreferenciaTurno] = useState('Qualquer turno');
    const [observacoes, setObservacoes] = useState('');

    // Etapa 4: Documentos & Biometria
    const [biometry, setBiometry] = useState<BiometryState>({
        rgFrente: null,
        rgVerso: null,
        comprovanteResidencia: null,
        selfieBiometria: null,
    });

    // Etapa 5: Chave PIX & Termo Cashback/LGPD
    const [tipoChavePix, setTipoChavePix] = useState<PixKeyType>('CPF');
    const [chavePix, setChavePix] = useState('');
    const [aceiteTermo, setAceiteTermo] = useState(false);
    const [stepError, setStepError] = useState<string | null>(null);
    const [confirmation, setConfirmation] = useState<ProtocolSummaryData | null>(null);

    // Aplica dados vindos do Cadastro de Conta (Single Identity)
    useEffect(() => {
        if (!prefill) return;
        if (prefill.cpf) {
            setCpf(prefill.cpf);
            const demo = prefill.cpf === DEMO_SINGLE_IDENTITY.cpf;
            setSingleDetected(demo);
            onSingleIdentityChange(demo);
        }
        if (prefill.nome) setNome(prefill.nome);
        if (prefill.email) setEmail(prefill.email);
        if (prefill.telefone) setCelular1(prefill.telefone);
        if (prefill.tipoChavePix) setTipoChavePix(prefill.tipoChavePix);
        if (prefill.chavePix) setChavePix(prefill.chavePix);
    }, [prefill, onSingleIdentityChange]);

    // Atualiza painel lateral sempre que operadora/plano mudar
    useEffect(() => {
        onSelectionSummaryChange({
            operatorName: selectedOperator.name,
            planName: selectedPlan.name,
            planPrice: selectedPlan.price,
            planSpeed: selectedPlan.speed,
        });
    }, [selectedOperator, selectedPlan, onSelectionSummaryChange]);

    const filteredOperators = OPERATORS.filter((op) => {
        const matchCat = category === 'TODOS' || op.category === category;
        const q = searchQuery.trim().toLowerCase();
        const matchQ =
            !q ||
            op.name.toLowerCase().includes(q) ||
            op.tech.toLowerCase().includes(q) ||
            op.description.toLowerCase().includes(q);
        return matchCat && matchQ;
    });

    const handleSelectOperator = (op: OperatorItem) => {
        setSelectedOperator(op);
        setSelectedPlan(op.plans[0]);
    };

    const handleCpfChange = (raw: string) => {
        const formatted = maskCPF(raw);
        setCpf(formatted);
        const isDemo = formatted === DEMO_SINGLE_IDENTITY.cpf;
        setSingleDetected(isDemo);
        onSingleIdentityChange(isDemo);
        if (isDemo) {
            setNome(DEMO_SINGLE_IDENTITY.nome);
            setDataNascimento(DEMO_SINGLE_IDENTITY.dataNascimento);
            setRg(DEMO_SINGLE_IDENTITY.rg);
            setNomeMae(DEMO_SINGLE_IDENTITY.nomeMae);
            setEmail(DEMO_SINGLE_IDENTITY.email);
            setCelular1(DEMO_SINGLE_IDENTITY.telefone);
            setCelular2(DEMO_SINGLE_IDENTITY.telefone2);
            setTipoChavePix(DEMO_SINGLE_IDENTITY.tipoChavePix);
            setChavePix(DEMO_SINGLE_IDENTITY.chavePix);
        }
    };

    const lookupCep = (rawCep: string) => {
        const formatted = maskCEP(rawCep);
        setCep(formatted);
        const digits = formatted.replace(/\D/g, '');
        if (digits.length === 8) {
            const match = MOCK_CEPS[digits];
            if (match) {
                setLogradouro(match.logradouro);
                setBairro(match.bairro);
                setCidade(match.cidade);
                setUf(match.uf);
                setCepMessage(`✓ Endereço localizado via consulta simulada (${match.cidade} - ${match.uf}) — Operadora disponível!`);
            } else {
                setLogradouro('Rua Principal da Conectividade');
                setBairro('Centro');
                setCidade('Palmas');
                setUf('TO');
                setCepMessage('✓ CEP válido (8 dígitos) — endereço de demonstração preenchido.');
            }
        } else {
            setCepMessage(null);
        }
    };

    const validateAndNext = () => {
        setStepError(null);
        if (step === 2) {
            if (cpf.replace(/\D/g, '').length < 11 || !nome.trim() || !nomeMae.trim() || !celular1.trim()) {
                setStepError('Preencha CPF, Nome Completo, Nome da Mãe e Celular 01 (WhatsApp) para avançar.');
                return;
            }
        }
        if (step === 3) {
            if (cep.replace(/\D/g, '').length < 8 || !logradouro.trim() || !numero.trim() || !bairro.trim() || !cidade.trim()) {
                setStepError('Informe o CEP (8 dígitos), Rua, Número, Bairro e Cidade (ou use um CEP de exemplo).');
                return;
            }
        }
        if (step === 4) {
            if (!biometry.rgFrente || !biometry.rgVerso || !biometry.selfieBiometria) {
                setStepError('Anexe RG/CNH Frente, RG/CNH Verso e a Selfie Biométrica (ou clique em Simular Todos os Anexos).');
                return;
            }
        }
        onStepChange(Math.min(5, step + 1));
    };

    const handleFinish = () => {
        setStepError(null);
        if (!chavePix.trim()) {
            setStepError('Informe a Chave PIX para vincular o cashback de R$ 100,00 ao protocolo.');
            return;
        }
        if (!aceiteTermo) {
            setStepError('Marque o aceite do Termo de Adesão, Programa de Cashback e LGPD para finalizar.');
            return;
        }

        const now = new Date();
        setConfirmation({
            protocolo: generateProtocol(),
            clienteNome: nome || 'Cliente Busca.net',
            cpf: cpf || '000.000.000-00',
            operadora: selectedOperator.name,
            plano: selectedPlan.name,
            preco: selectedPlan.price,
            endereco: `${logradouro}, ${numero}${complemento ? ` (${complemento})` : ''} — ${bairro}, ${cidade}/${uf || 'BR'} (CEP ${cep})`,
            vencimento: diaVencimento,
            chavePix: `${tipoChavePix}: ${chavePix}`,
            origem:
                origemTipo === 'DIRETO'
                    ? 'Acesso Direto (Cliente R$ 100)'
                    : origemTipo === 'INDICADOR'
                      ? `Indicador ${codigoIndicacao ? `(${codigoIndicacao})` : ''} • Bônus R$ 50 + R$ 100`
                      : `Técnico Parceiro ${codigoIndicacao ? `(${codigoIndicacao})` : ''} • Bônus R$ 100 + R$ 100`,
            timestamp: `${now.toLocaleDateString('pt-BR')} às ${now.toLocaleTimeString('pt-BR')} • IP Registrado (Simulado)`,
        });
    };

    if (confirmation) {
        return (
            <ProtocolConfirmation
                data={confirmation}
                onReset={() => {
                    setConfirmation(null);
                    onStepChange(1);
                }}
                onGoToAccount={onGoToAccount}
            />
        );
    }

    return (
        <section {...stylex.props(formStyles.card)}>
            {/* ==================== ETAPA 1: OPERADORA, PLANO & ORIGEM ==================== */}
            {step === 1 && (
                <div>
                    <div {...stylex.props(formStyles.sectionHeader)}>
                        <div>
                            <div {...stylex.props(formStyles.kicker, formStyles.kickerGold)}>
                                <span {...stylex.props(formStyles.kickerLine)} />
                                <span>Etapa 01 de 05 • Catálogo Multioperadora</span>
                            </div>
                            <h1 {...stylex.props(formStyles.title)}>Escolha Operadora, Plano &amp; Origem</h1>
                            <p {...stylex.props(formStyles.subtitle)}>
                                Selecione entre as 24 operadoras parceiras (Fibra Nacional, ISPs
                                Regionais, MVNOs e Satélite) e informe se veio por indicação.
                            </p>
                        </div>
                    </div>

                    <div {...stylex.props(styles.tabsRow)}>
                        {(Object.keys(CATEGORY_LABELS) as Array<'TODOS' | OperatorCategory>).map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setCategory(cat)}
                                {...stylex.props(
                                    formStyles.pillOption,
                                    category === cat && formStyles.pillOptionActive,
                                )}
                            >
                                {CATEGORY_LABELS[cat]}
                            </button>
                        ))}
                    </div>

                    <div {...stylex.props(styles.searchWrap)}>
                        <span {...stylex.props(styles.searchIcon)}>
                            <Search size={15} />
                        </span>
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filtrar operadora por nome ou tecnologia (ex: Giga+, Vivo, Starlink, NuCel)..."
                            {...stylex.props(formStyles.input)}
                            style={{ paddingLeft: '38px' }}
                        />
                    </div>

                    <div {...stylex.props(styles.opGrid)}>
                        {filteredOperators.map((op) => {
                            const isSelected = selectedOperator.id === op.id;
                            return (
                                <button
                                    key={op.id}
                                    type="button"
                                    onClick={() => handleSelectOperator(op)}
                                    {...stylex.props(styles.opCard, isSelected && styles.opCardSelected)}
                                >
                                    <div
                                        {...stylex.props(
                                            styles.opTag,
                                            (op.category === 'SATELITE' || op.category === 'MVNO') &&
                                                styles.opTagGold,
                                        )}
                                    >
                                        {op.categoryLabel}
                                    </div>
                                    <div {...stylex.props(styles.opName)}>{op.name}</div>
                                    <div {...stylex.props(styles.opTech)}>{op.tech}</div>
                                </button>
                            );
                        })}
                    </div>

                    <div {...stylex.props(formStyles.subHeading)}>
                        <span>Planos Disponíveis — {selectedOperator.name}</span>
                        <span style={{ color: '#FFD426', fontSize: '10.5px' }}>
                            {selectedOperator.plans.length} OPÇÃO(ÕES)
                        </span>
                    </div>

                    <div {...stylex.props(styles.planGrid)}>
                        {selectedOperator.plans.map((plan) => {
                            const active = selectedPlan.id === plan.id;
                            return (
                                <button
                                    key={plan.id}
                                    type="button"
                                    onClick={() => setSelectedPlan(plan)}
                                    {...stylex.props(styles.planCard, active && styles.planCardSelected)}
                                >
                                    <div>
                                        <div
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                gap: '8px',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: "'Space Grotesk', sans-serif",
                                                    fontSize: '11px',
                                                    fontWeight: 700,
                                                    letterSpacing: '0.14em',
                                                    color: '#14C8FF',
                                                    textTransform: 'uppercase',
                                                }}
                                            >
                                                {plan.speed}
                                            </span>
                                            {plan.badge && (
                                                <span
                                                    style={{
                                                        fontSize: '9.5px',
                                                        fontWeight: 700,
                                                        letterSpacing: '0.1em',
                                                        textTransform: 'uppercase',
                                                        color: '#020B1C',
                                                        background: '#FFD426',
                                                        padding: '2px 7px',
                                                    }}
                                                >
                                                    {plan.badge}
                                                </span>
                                            )}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily: "'Space Grotesk', sans-serif",
                                                fontSize: '15px',
                                                fontWeight: 700,
                                                color: '#FFFFFF',
                                                marginTop: '6px',
                                            }}
                                        >
                                            {plan.name}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#B6C9E4', marginTop: '4px' }}>
                                            {plan.extras}
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            borderTop: '1px solid rgba(182, 201, 228, 0.16)',
                                            paddingTop: '10px',
                                        }}
                                    >
                                        <strong style={{ color: '#FFD426', fontSize: '15px' }}>
                                            {plan.price}
                                        </strong>
                                        <span style={{ fontSize: '11px', color: active ? '#FFD426' : '#7C96BA' }}>
                                            {active ? '✓ Selecionado' : 'Escolher'}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div {...stylex.props(formStyles.subHeading)}>
                        <span>Origem da Contratação &amp; Código de Indicação (?ref=)</span>
                    </div>

                    <div {...stylex.props(formStyles.grid2)}>
                        <div {...stylex.props(formStyles.field)}>
                            <label {...stylex.props(formStyles.label)}>Origem da Venda</label>
                            <div {...stylex.props(formStyles.pillRow)}>
                                {(
                                    [
                                        ['DIRETO', 'Direto no Site'],
                                        ['INDICADOR', 'Via Indicador'],
                                        ['TECNICO', 'Via Técnico'],
                                    ] as const
                                ).map(([val, lbl]) => (
                                    <button
                                        key={val}
                                        type="button"
                                        onClick={() => setOrigemTipo(val)}
                                        {...stylex.props(
                                            formStyles.pillOption,
                                            origemTipo === val && formStyles.pillOptionActive,
                                        )}
                                    >
                                        {lbl}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-ref" {...stylex.props(formStyles.label)}>
                                Código / Nome do Indicador ou Vendedor (Opcional)
                            </label>
                            <input
                                id="wiz-ref"
                                value={codigoIndicacao}
                                onChange={(e) => setCodigoIndicacao(e.target.value)}
                                placeholder="Ex: REF-CARLOS01 ou CPF do parceiro"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* ==================== ETAPA 2: DADOS PESSOAIS (FICHA GIGA+) ==================== */}
            {step === 2 && (
                <div>
                    <div {...stylex.props(formStyles.sectionHeader)}>
                        <div>
                            <div {...stylex.props(formStyles.kicker)}>
                                <span {...stylex.props(formStyles.kickerLine)} />
                                <span>Etapa 02 de 05 • Ficha Cadastro GIGA+</span>
                            </div>
                            <h1 {...stylex.props(formStyles.title)}>Dados Pessoais &amp; Contato</h1>
                            <p {...stylex.props(formStyles.subtitle)}>
                                Campos obrigatórios para envio às assistentes de balcão e cadastro
                                direto nos sistemas das operadoras parceiras.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => handleCpfChange(DEMO_SINGLE_IDENTITY.cpf)}
                            {...stylex.props(formStyles.btnChip)}
                        >
                            <Zap size={12} />
                            <span>Preencher CPF Único Demo</span>
                        </button>
                    </div>

                    <div {...stylex.props(formStyles.grid3)}>
                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-cpf" {...stylex.props(formStyles.label)}>
                                CPF / CNPJ
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-cpf"
                                value={cpf}
                                onChange={(e) => handleCpfChange(e.target.value)}
                                placeholder="000.000.000-00"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-nasc" {...stylex.props(formStyles.label)}>
                                Data de Nascimento
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-nasc"
                                type="date"
                                value={dataNascimento}
                                onChange={(e) => setDataNascimento(e.target.value)}
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-rg" {...stylex.props(formStyles.label)}>
                                RG / Documento
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-rg"
                                value={rg}
                                onChange={(e) => setRg(e.target.value)}
                                placeholder="Ex: 1.234.567 SSP/UF"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>
                    </div>

                    {singleDetected && (
                        <div {...stylex.props(formStyles.alertCyan)}>
                            <ShieldCheck size={16} color="#14C8FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div>
                                <strong>Identidade Única (CPF) reconhecida:</strong> Dados de{' '}
                                <strong>{DEMO_SINGLE_IDENTITY.nome}</strong> preenchidos
                                automaticamente. Bloqueio antiduplicidade (1 bônus/CPF/mês) verificado.
                            </div>
                        </div>
                    )}

                    <div {...stylex.props(formStyles.grid2)} style={{ marginTop: '16px' }}>
                        <div {...stylex.props(formStyles.field)} style={{ gridColumn: '1 / -1' }}>
                            <label htmlFor="wiz-nome" {...stylex.props(formStyles.label)}>
                                Nome Completo do Cliente
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-nome"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                placeholder="Nome completo igual ao documento oficial"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-mae" {...stylex.props(formStyles.label)}>
                                Nome Completo da Mãe
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-mae"
                                value={nomeMae}
                                onChange={(e) => setNomeMae(e.target.value)}
                                placeholder="Nome da mãe (exigido pelas operadoras)"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-pai" {...stylex.props(formStyles.label)}>
                                Nome do Pai (Opcional)
                            </label>
                            <input
                                id="wiz-pai"
                                value={nomePai}
                                onChange={(e) => setNomePai(e.target.value)}
                                placeholder="Opcional"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>
                    </div>

                    <div {...stylex.props(formStyles.subHeading)}>
                        <span>Contato &amp; Telefone para Auditoria</span>
                    </div>

                    <div {...stylex.props(formStyles.grid3)}>
                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-email" {...stylex.props(formStyles.label)}>
                                E-mail
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="cliente@email.com"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-cel1" {...stylex.props(formStyles.label)}>
                                Celular 01 (WhatsApp)
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-cel1"
                                value={celular1}
                                onChange={(e) => setCelular1(maskPhone(e.target.value))}
                                placeholder="(00) 99999-0000"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-cel2" {...stylex.props(formStyles.label)}>
                                Celular 02 (Auditoria)
                            </label>
                            <input
                                id="wiz-cel2"
                                value={celular2}
                                onChange={(e) => setCelular2(maskPhone(e.target.value))}
                                placeholder="(00) 99999-0000"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* ==================== ETAPA 3: ENDEREÇO & PREFERÊNCIAS ==================== */}
            {step === 3 && (
                <div>
                    <div {...stylex.props(formStyles.sectionHeader)}>
                        <div>
                            <div {...stylex.props(formStyles.kicker)}>
                                <span {...stylex.props(formStyles.kickerLine)} />
                                <span>Etapa 03 de 05 • Local de Instalação &amp; Fatura</span>
                            </div>
                            <h1 {...stylex.props(formStyles.title)}>Endereço, Vencimento &amp; Agendamento</h1>
                            <p {...stylex.props(formStyles.subtitle)}>
                                Informe o CEP para preenchimento automático simulado (ViaCEP) e
                                escolha a melhor data de vencimento e turno para o técnico.
                            </p>
                        </div>
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '8px',
                            marginBottom: '14px',
                        }}
                    >
                        <span style={{ fontSize: '11.5px', color: '#7C96BA' }}>CEPs de exemplo:</span>
                        {[
                            ['77020020', '77020-020 (Palmas/TO)'],
                            ['01310100', '01310-100 (São Paulo/SP)'],
                            ['28680000', '28680-000 (Cachoeiras/RJ)'],
                        ].map(([code, label]) => (
                            <button
                                key={code}
                                type="button"
                                onClick={() => lookupCep(code)}
                                {...stylex.props(formStyles.btnChip)}
                            >
                                <MapPin size={11} />
                                <span>{label}</span>
                            </button>
                        ))}
                    </div>

                    <div {...stylex.props(formStyles.grid3)}>
                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-cep" {...stylex.props(formStyles.label)}>
                                CEP
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <div {...stylex.props(styles.cepRow)}>
                                <input
                                    id="wiz-cep"
                                    value={cep}
                                    onChange={(e) => lookupCep(e.target.value)}
                                    placeholder="00000-000"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        </div>

                        <div {...stylex.props(formStyles.field)} style={{ gridColumn: 'span 2' }}>
                            <label htmlFor="wiz-rua" {...stylex.props(formStyles.label)}>
                                Rua / Logradouro
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-rua"
                                value={logradouro}
                                onChange={(e) => setLogradouro(e.target.value)}
                                placeholder="Rua, Avenida ou Quadra"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>
                    </div>

                    {cepMessage && <div {...stylex.props(formStyles.alertCyan)}>{cepMessage}</div>}

                    <div {...stylex.props(formStyles.grid3)} style={{ marginTop: '14px' }}>
                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-num" {...stylex.props(formStyles.label)}>
                                Número
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-num"
                                value={numero}
                                onChange={(e) => setNumero(e.target.value)}
                                placeholder="Ex: 120 ou S/N"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-comp" {...stylex.props(formStyles.label)}>
                                Complemento
                            </label>
                            <input
                                id="wiz-comp"
                                value={complemento}
                                onChange={(e) => setComplemento(e.target.value)}
                                placeholder="Apto, Bloco, Casa..."
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-bairro" {...stylex.props(formStyles.label)}>
                                Bairro
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-bairro"
                                value={bairro}
                                onChange={(e) => setBairro(e.target.value)}
                                placeholder="Bairro"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-cidade" {...stylex.props(formStyles.label)}>
                                Cidade
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-cidade"
                                value={cidade}
                                onChange={(e) => setCidade(e.target.value)}
                                placeholder="Cidade"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-uf" {...stylex.props(formStyles.label)}>
                                UF
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <input
                                id="wiz-uf"
                                maxLength={2}
                                value={uf}
                                onChange={(e) => setUf(e.target.value.toUpperCase())}
                                placeholder="TO"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-ref-end" {...stylex.props(formStyles.label)}>
                                Ponto de Referência
                            </label>
                            <input
                                id="wiz-ref-end"
                                value={pontoReferencia}
                                onChange={(e) => setPontoReferencia(e.target.value)}
                                placeholder="Ex: Próximo à praça central"
                                {...stylex.props(formStyles.input)}
                            />
                        </div>
                    </div>

                    <div {...stylex.props(formStyles.grid2)} style={{ marginTop: '14px' }}>
                        <label {...stylex.props(styles.condoRow)}>
                            <input
                                type="checkbox"
                                checked={isCondominio}
                                onChange={(e) => setIsCondominio(e.target.checked)}
                                style={{ accentColor: '#14C8FF', width: '16px', height: '16px' }}
                            />
                            <Building2 size={16} color="#14C8FF" />
                            <span>O endereço é em condomínio?</span>
                        </label>

                        {isCondominio && (
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="wiz-condo" {...stylex.props(formStyles.label)}>
                                    Nome do Condomínio
                                </label>
                                <input
                                    id="wiz-condo"
                                    value={nomeCondominio}
                                    onChange={(e) => setNomeCondominio(e.target.value)}
                                    placeholder="Nome do condomínio / portaria"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        )}
                    </div>

                    <div {...stylex.props(formStyles.subHeading)}>
                        <span>Data de Vencimento, Pagamento &amp; Preferência de Instalação</span>
                    </div>

                    <div {...stylex.props(formStyles.grid2)}>
                        <div {...stylex.props(formStyles.field)}>
                            <label {...stylex.props(formStyles.label)}>
                                Data de Vencimento da Fatura (Ficha GIGA+)
                                <span {...stylex.props(formStyles.required)}>*</span>
                            </label>
                            <div {...stylex.props(formStyles.pillRow)}>
                                {DUE_DAYS.map((d) => (
                                    <button
                                        key={d}
                                        type="button"
                                        onClick={() => setDiaVencimento(d)}
                                        {...stylex.props(
                                            formStyles.pillOption,
                                            diaVencimento === d && formStyles.pillOptionGoldActive,
                                        )}
                                    >
                                        Dia {d}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-pag" {...stylex.props(formStyles.label)}>
                                Forma de Pagamento da Fatura
                            </label>
                            <select
                                id="wiz-pag"
                                value={formaPagamento}
                                onChange={(e) => setFormaPagamento(e.target.value)}
                                {...stylex.props(formStyles.select)}
                            >
                                {PAYMENT_METHODS.map((pm) => (
                                    <option key={pm} value={pm} style={{ background: '#041430' }}>
                                        {pm}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-pref-dia" {...stylex.props(formStyles.label)}>
                                Preferência de Dia para Instalação
                            </label>
                            <input
                                id="wiz-pref-dia"
                                type="date"
                                value={preferenciaDia}
                                onChange={(e) => setPreferenciaDia(e.target.value)}
                                {...stylex.props(formStyles.input)}
                            />
                        </div>

                        <div {...stylex.props(formStyles.field)}>
                            <label htmlFor="wiz-turno" {...stylex.props(formStyles.label)}>
                                Turno Preferencial
                            </label>
                            <select
                                id="wiz-turno"
                                value={preferenciaTurno}
                                onChange={(e) => setPreferenciaTurno(e.target.value)}
                                {...stylex.props(formStyles.select)}
                            >
                                <option value="Qualquer turno" style={{ background: '#041430' }}>
                                    Qualquer turno (mais rápido)
                                </option>
                                <option value="Manhã (08h às 12h)" style={{ background: '#041430' }}>
                                    Manhã (08h às 12h)
                                </option>
                                <option value="Tarde (13h às 18h)" style={{ background: '#041430' }}>
                                    Tarde (13h às 18h)
                                </option>
                            </select>
                        </div>
                    </div>

                    <div {...stylex.props(formStyles.field)} style={{ marginTop: '14px' }}>
                        <label htmlFor="wiz-obs" {...stylex.props(formStyles.label)}>
                            Observações para o Balcão / Técnico (Opcional)
                        </label>
                        <textarea
                            id="wiz-obs"
                            value={observacoes}
                            onChange={(e) => setObservacoes(e.target.value)}
                            placeholder="Ex: Ligar 30 min antes de chegar, portão azul, segunda opção de contato..."
                            {...stylex.props(formStyles.textarea)}
                        />
                    </div>
                </div>
            )}

            {/* ==================== ETAPA 4: DOCUMENTOS & BIOMETRIA ==================== */}
            {step === 4 && (
                <div>
                    <div {...stylex.props(formStyles.sectionHeader)}>
                        <div>
                            <div {...stylex.props(formStyles.kicker)}>
                                <span {...stylex.props(formStyles.kickerLine)} />
                                <span>Etapa 04 de 05 • Captura Documental &amp; Biometria (UC04)</span>
                            </div>
                            <h1 {...stylex.props(formStyles.title)}>Documentos &amp; Biometria Facial</h1>
                            <p {...stylex.props(formStyles.subtitle)}>
                                Regra obrigatória de segurança: frente e verso do documento + selfie
                                biométrica garantem conferência segura no balcão (LGPD).
                            </p>
                        </div>
                    </div>

                    <BiometryUploadStep value={biometry} onChange={setBiometry} />
                </div>
            )}

            {/* ==================== ETAPA 5: PIX, TERMO & CONFIRMAÇÃO ==================== */}
            {step === 5 && (
                <div>
                    <div {...stylex.props(formStyles.sectionHeader)}>
                        <div>
                            <div {...stylex.props(formStyles.kicker, formStyles.kickerGold)}>
                                <span {...stylex.props(formStyles.kickerLine)} />
                                <span>Etapa 05 de 05 • Cashback PIX &amp; Aceite LGPD</span>
                            </div>
                            <h1 {...stylex.props(formStyles.title)}>Chave PIX &amp; Termo de Adesão</h1>
                            <p {...stylex.props(formStyles.subtitle)}>
                                Confirme sua chave PIX para receber o bônus de R$ 100,00 após a
                                instalação e valide o Termo do Programa de Incentivo Busca.net.
                            </p>
                        </div>
                    </div>

                    <div {...stylex.props(formStyles.subHeading)} style={{ marginTop: 0 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                            <Sparkles size={14} color="#FFD426" />
                            Chave PIX para Cashback (R$ 100,00)
                        </span>
                        {cpf && (
                            <button
                                type="button"
                                onClick={() => {
                                    setTipoChavePix('CPF');
                                    setChavePix(cpf);
                                }}
                                {...stylex.props(formStyles.btnChip)}
                            >
                                Usar CPF do Titular
                            </button>
                        )}
                    </div>

                    <div {...stylex.props(formStyles.pillRow)} style={{ marginBottom: '12px' }}>
                        {PIX_TYPES.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setTipoChavePix(t.id)}
                                {...stylex.props(
                                    formStyles.pillOption,
                                    tipoChavePix === t.id && formStyles.pillOptionGoldActive,
                                )}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <div {...stylex.props(formStyles.field)} style={{ marginBottom: '20px' }}>
                        <label htmlFor="wiz-pix" {...stylex.props(formStyles.label)}>
                            Chave PIX ({tipoChavePix})
                            <span {...stylex.props(formStyles.required)}>*</span>
                        </label>
                        <input
                            id="wiz-pix"
                            value={chavePix}
                            onChange={(e) => setChavePix(e.target.value)}
                            placeholder="Informe a chave PIX para recebimento do bônus"
                            {...stylex.props(formStyles.input)}
                        />
                    </div>

                    <div {...stylex.props(formStyles.subHeading)}>
                        <span>Termo de Adesão &amp; Regulamento — Programa Busca.net</span>
                    </div>

                    <div {...stylex.props(styles.termsBox)}>
                        <p>
                            <strong style={{ color: '#FFFFFF' }}>1. Do Objeto:</strong> O presente
                            termo regula a concessão de incentivo financeiro (Cashback) de{' '}
                            <strong style={{ color: '#FFD426' }}>R$ 100,00 (cem reais)</strong> para
                            usuários que contratarem internet banda larga exclusivamente pela
                            plataforma Busca.net.
                        </p>
                        <p style={{ marginTop: '8px' }}>
                            <strong style={{ color: '#FFFFFF' }}>2. Elegibilidade &amp; Carência:</strong>{' '}
                            O crédito é devido somente após a instalação física, ativação do sinal
                            pela operadora parceira e prazo de carência de 7 (sete) dias para
                            prevenção de cancelamento imediato.
                        </p>
                        <p style={{ marginTop: '8px' }}>
                            <strong style={{ color: '#FFFFFF' }}>3. Pagamento via PIX:</strong>{' '}
                            Realizado obrigatoriamente na chave informada no cadastro, limitado a 01
                            (uma) concessão por CPF e endereço por mês, mediante comprovante bancário
                            auditado.
                        </p>
                        <p style={{ marginTop: '8px' }}>
                            <strong style={{ color: '#FFFFFF' }}>4. Privacidade &amp; LGPD (Lei nº 13.709/2018):</strong>{' '}
                            O titular autoriza o armazenamento seguro de dados cadastrais, fotos de
                            RG/CNH e selfie biométrica exclusivamente para viabilidade técnica,
                            auditoria no balcão e envio à operadora selecionada.
                        </p>
                    </div>

                    <label {...stylex.props(styles.checkRow)}>
                        <input
                            type="checkbox"
                            checked={aceiteTermo}
                            onChange={(e) => setAceiteTermo(e.target.checked)}
                            style={{ accentColor: '#FFD426', marginTop: '3px', width: '16px', height: '16px' }}
                        />
                        <span>
                            Li e aceito os termos do{' '}
                            <strong style={{ color: '#FFFFFF' }}>Programa de Cashback Busca.net</strong>{' '}
                            e autorizo o uso dos meus dados e biometria facial para fins de
                            contratação junto à operadora <strong>{selectedOperator.name}</strong>.
                        </span>
                    </label>
                </div>
            )}

            {stepError && <div {...stylex.props(formStyles.alertError)}>{stepError}</div>}

            <div {...stylex.props(formStyles.actionsRow)}>
                {step > 1 ? (
                    <button
                        type="button"
                        onClick={() => {
                            setStepError(null);
                            onStepChange(step - 1);
                        }}
                        {...stylex.props(formStyles.btn, formStyles.btnGhost)}
                    >
                        <ArrowLeft size={14} />
                        <span>Voltar Etapa</span>
                    </button>
                ) : (
                    <span style={{ fontSize: '12px', color: '#7C96BA' }}>
                        Plano atual: <strong style={{ color: '#FFFFFF' }}>{selectedPlan.name}</strong>
                    </span>
                )}

                {step < 5 ? (
                    <button
                        type="button"
                        onClick={validateAndNext}
                        {...stylex.props(formStyles.btn, formStyles.btnCyan)}
                    >
                        <span>Continuar para Etapa 0{step + 1}</span>
                        <ArrowRight size={15} />
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={handleFinish}
                        {...stylex.props(formStyles.btn, formStyles.btnGold)}
                    >
                        <CheckCircle2 size={15} />
                        <span>Enviar Proposta &amp; Gerar Protocolo</span>
                    </button>
                )}
            </div>
        </section>
    );
}
