import { useEffect, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    ArrowLeft,
    ArrowRight,
    Camera,
    CheckCircle2,
    Gift,
    Headphones,
    Map,
    MapPin,
    Sparkles,
    Upload,
    User,
    UserCheck,
    Users,
    Wrench,
    Zap,
} from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    generateProtocol,
    getOperatorsForCity,
    maskCEP,
    maskCPF,
    maskPhone,
    nowLabel,
    type CityHub,
    type IndicationType,
    type OperatorItem,
    type OperatorPlan,
    type OrderItem,
    type PixKeyType,
} from '../data/mockCatalog';

interface CityCadastroFlowProps {
    city: CityHub;
    onBackToMap: () => void;
    onOrderCreated: (order: OrderItem) => void;
    onGoToBko: () => void;
}

const PIX_TYPES: Array<{ id: PixKeyType; label: string }> = [
    { id: 'CPF', label: 'CPF' },
    { id: 'TELEFONE', label: 'WhatsApp / Celular' },
    { id: 'EMAIL', label: 'E-mail' },
    { id: 'CHAVE_ALEATORIA', label: 'Chave Aleatória' },
];

const DUE_DAYS = ['2', '5', '8', '10'];

const STEPS = [
    { id: 1, title: 'Promoção & Dados' },
    { id: 2, title: 'Endereço Local' },
    { id: 3, title: 'PIX & Indicação' },
    { id: 4, title: 'Fotos & Envio BKO' },
];

const styles = stylex.create({
    container: {
        maxWidth: '980px',
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    cityHeader: {
        backgroundImage:
            'radial-gradient(circle at 82% 20%, rgba(0, 229, 184, 0.18) 0%, rgba(8, 22, 46, 0.90) 65%)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.fiberBorder,
        borderRadius: radii.lg,
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '22px',
        paddingRight: '22px',
        marginBottom: '18px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '14px',
    },
    progressGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(4, minmax(0, 1fr))',
            '@media (max-width: 720px)': 'repeat(2, minmax(0, 1fr))',
        },
        gap: '10px',
        marginBottom: '20px',
    },
    stepBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        paddingTop: '11px',
        paddingBottom: '11px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.md,
        backgroundColor: colors.bgPanel,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        color: colors.textSoft,
        cursor: 'pointer',
        textAlign: 'left',
    },
    stepBtnActive: {
        borderColor: colors.fiber,
        backgroundColor: colors.fiberSoft,
        color: colors.white,
    },
    stepBtnDone: {
        borderColor: colors.greenBorder,
        backgroundColor: colors.greenSoft,
        color: colors.greenText,
    },
    stepNum: {
        width: '28px',
        height: '28px',
        borderRadius: radii.pill,
        backgroundColor: 'rgba(148, 190, 235, 0.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: fonts.display,
        fontSize: '13px',
        fontWeight: 700,
        flexShrink: 0,
    },
    stepNumActive: {
        backgroundColor: colors.fiber,
        color: '#030916',
    },
    opGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 780px)': 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 520px)': '1fr',
        },
        gap: '12px',
        marginBottom: '16px',
    },
    opCard: {
        textAlign: 'left',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '15px',
        paddingRight: '15px',
        borderRadius: radii.md,
        backgroundColor: colors.bgInput,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: {
            default: colors.border,
            ':hover': colors.cyanBorder,
        },
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    opCardSelected: {
        borderColor: colors.fiber,
        backgroundColor: colors.fiberSoft,
    },
    planGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(auto-fit, minmax(215px, 1fr))',
            '@media (max-width: 600px)': '1fr',
        },
        gap: '12px',
        marginBottom: '22px',
    },
    planCard: {
        textAlign: 'left',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '15px',
        paddingRight: '15px',
        borderRadius: radii.md,
        backgroundColor: colors.bgInput,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '8px',
    },
    planCardSelected: {
        borderColor: colors.gold,
        backgroundColor: colors.goldSoft,
    },
    pixCard: {
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '18px',
        paddingRight: '18px',
        borderRadius: radii.md,
        backgroundColor: colors.cyanSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        marginBottom: '20px',
    },
    indGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 720px)': '1fr',
        },
        gap: '12px',
    },
    indCard: {
        textAlign: 'left',
        paddingTop: '15px',
        paddingBottom: '15px',
        paddingLeft: '15px',
        paddingRight: '15px',
        borderRadius: radii.md,
        backgroundColor: colors.bgInput,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: colors.border,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
    },
    indCardSelected: {
        borderColor: colors.fiber,
        backgroundColor: colors.fiberSoft,
    },
    indBox: {
        marginTop: '16px',
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '18px',
        paddingRight: '18px',
        borderRadius: radii.md,
        backgroundColor: colors.goldSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
    },
    docGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 680px)': '1fr',
        },
        gap: '14px',
    },
    docSlot: {
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: colors.bgInput,
        borderWidth: '1.5px',
        borderStyle: 'dashed',
        borderColor: colors.cyanBorder,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px',
    },
    docSlotDone: {
        borderStyle: 'solid',
        borderColor: colors.fiber,
        backgroundColor: colors.fiberSoft,
    },
    checkRow: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: colors.bgInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.border,
        marginTop: '18px',
        cursor: 'pointer',
        fontSize: '14px',
        color: colors.textSoft,
    },
});

export function CityCadastroFlow({
    city,
    onBackToMap,
    onOrderCreated,
    onGoToBko,
}: CityCadastroFlowProps) {
    const cityOperators = getOperatorsForCity(city);
    const [step, setStep] = useState(1);

    const [selectedOp, setSelectedOp] = useState<OperatorItem>(cityOperators[0]);
    const [selectedPlan, setSelectedPlan] = useState<OperatorPlan>(cityOperators[0].plans[0]);

    // Dados pessoais
    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [nascimento, setNascimento] = useState('');
    const [nomeMae, setNomeMae] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [telefone2, setTelefone2] = useState('');
    const [email, setEmail] = useState('');

    // Endereço já pré-configurado para a cidade clicada no mapa!
    const [cep, setCep] = useState(city.sampleCep);
    const [logradouro, setLogradouro] = useState(city.sampleStreet);
    const [numero, setNumero] = useState('');
    const [complemento, setComplemento] = useState('');
    const [bairro, setBairro] = useState(city.sampleBairro);
    const [pontoReferencia, setPontoReferencia] = useState('');
    const [isCondominio, setIsCondominio] = useState(false);
    const [nomeCondominio, setNomeCondominio] = useState('');
    const [diaVencimento, setDiaVencimento] = useState('10');

    // PIX Cliente & Indicação
    const [clientePixTipo, setClientePixTipo] = useState<PixKeyType>('CPF');
    const [clientePixChave, setClientePixChave] = useState('');
    const [indicacaoTipo, setIndicacaoTipo] = useState<IndicationType>('NENHUMA');
    const [indicadorNome, setIndicadorNome] = useState('');
    const [indicadorWhatsapp, setIndicadorWhatsapp] = useState('');
    const [indicadorPixTipo, setIndicadorPixTipo] = useState<PixKeyType>('TELEFONE');
    const [indicadorPixChave, setIndicadorPixChave] = useState('');

    // Documentos
    const [rgFrente, setRgFrente] = useState<string | null>(null);
    const [rgVerso, setRgVerso] = useState<string | null>(null);
    const [comprovante, setComprovante] = useState<string | null>(null);
    const [selfie, setSelfie] = useState<string | null>(null);
    const [aceite, setAceite] = useState(false);

    const [error, setError] = useState<string | null>(null);
    const [createdOrder, setCreatedOrder] = useState<OrderItem | null>(null);

    // Atualiza operadora/endereço padrão se a cidade mudar
    useEffect(() => {
        const ops = getOperatorsForCity(city);
        setSelectedOp(ops[0]);
        setSelectedPlan(ops[0].plans[0]);
        setCep(city.sampleCep);
        setLogradouro(city.sampleStreet);
        setBairro(city.sampleBairro);
        setCreatedOrder(null);
        setStep(1);
    }, [city]);

    const fillDemo = () => {
        setNome('Carlos Eduardo Mendes');
        setCpf('111.222.333-44');
        setNascimento('1986-06-14');
        setNomeMae('Maria Aparecida Mendes');
        setWhatsapp('(63) 99982-4410');
        setTelefone2('(63) 98410-2201');
        setEmail('carlos.mendes@email.com');
        setNumero('240');
        setClientePixTipo('CPF');
        setClientePixChave('111.222.333-44');
    };

    const handleSelectOp = (op: OperatorItem) => {
        setSelectedOp(op);
        setSelectedPlan(op.plans[0]);
    };

    const handleNext = () => {
        setError(null);
        if (step === 1) {
            if (!nome.trim() || cpf.replace(/\D/g, '').length < 11 || !nomeMae.trim() || !whatsapp.trim()) {
                setError('Preencha Nome Completo, CPF, Nome da Mãe e WhatsApp para continuar.');
                return;
            }
        }
        if (step === 2) {
            if (cep.replace(/\D/g, '').length < 8 || !logradouro.trim() || !numero.trim() || !bairro.trim()) {
                setError('Informe CEP, Rua/Avenida, Número e Bairro em ' + city.name + '.');
                return;
            }
        }
        if (step === 3) {
            if (!clientePixChave.trim()) {
                setError('Informe a Chave PIX do cliente para o bônus de R$ 100.');
                return;
            }
            if (indicacaoTipo !== 'NENHUMA' && (!indicadorNome.trim() || !indicadorPixChave.trim())) {
                setError('Informe o Nome e a Chave PIX de quem indicou (Indicador ou Técnico).');
                return;
            }
        }
        setStep((s) => Math.min(4, s + 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = () => {
        setError(null);
        if (!rgFrente || !rgVerso || !selfie) {
            setError('Envie ou simule RG Frente, RG Verso e Selfie Biométrica para enviar à BKO.');
            return;
        }
        if (!aceite) {
            setError('Marque o aceite de envio de dados e termos LGPD.');
            return;
        }

        const now = nowLabel();
        const order: OrderItem = {
            id: `ord-${Date.now()}`,
            protocolo: generateProtocol(),
            stage: 'BKO',
            kanbanStatus: 'EM_ANALISE',
            criadoEm: now,
            cidadeId: city.id,
            cidade: city.name,
            uf: city.uf,
            regiao: city.region,
            operadoraId: selectedOp.id,
            operadoraNome: selectedOp.name,
            planoId: selectedPlan.id,
            planoNome: selectedPlan.name,
            planoVelocidade: selectedPlan.speed,
            planoPreco: selectedPlan.price,
            clienteNome: nome.trim(),
            clienteCpf: cpf,
            clienteNascimento: nascimento || 'Não informada',
            clienteNomeMae: nomeMae.trim(),
            clienteWhatsapp: whatsapp,
            clienteTelefone2: telefone2,
            clienteEmail: email,
            cep,
            logradouro,
            numero,
            complemento,
            bairro,
            pontoReferencia,
            isCondominio,
            nomeCondominio,
            diaVencimento,
            clientePixTipo,
            clientePixChave: clientePixChave.trim(),
            indicacaoTipo,
            indicadorNome: indicacaoTipo === 'NENHUMA' ? '' : indicadorNome.trim(),
            indicadorWhatsapp: indicacaoTipo === 'NENHUMA' ? '' : indicadorWhatsapp,
            indicadorPixTipo,
            indicadorPixChave: indicacaoTipo === 'NENHUMA' ? '' : indicadorPixChave.trim(),
            documentos: {
                rgFrente,
                rgVerso,
                comprovanteResidencia: comprovante || 'Não anexado',
                selfie,
            },
            historico: [
                {
                    at: now,
                    actor: 'Cliente',
                    note: `Selecionou ${city.name}/${city.uf} no mapa e enviou cadastro para ${selectedOp.name} (${selectedPlan.name}).`,
                },
            ],
        };

        onOrderCreated(order);
        setCreatedOrder(order);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (createdOrder) {
        return (
            <div {...stylex.props(styles.container)}>
                <section {...stylex.props(formStyles.card)} style={{ borderColor: 'rgba(0, 229, 184, 0.5)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#00E5B8', marginBottom: '10px' }}>
                        <CheckCircle2 size={28} />
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '13px', fontWeight: 700, letterSpacing: '0.16em' }}>
                            CADASTRO NA ESTEIRA DA BKO
                        </span>
                    </div>

                    <h1 {...stylex.props(formStyles.title)}>
                        Protocolo {createdOrder.protocolo} Registrado!
                    </h1>
                    <p {...stylex.props(formStyles.subtitle)}>
                        Os dados de <strong>{createdOrder.clienteNome}</strong> em{' '}
                        <strong style={{ color: '#00E5B8' }}>
                            {createdOrder.cidade}/{createdOrder.uf}
                        </strong>{' '}
                        já caíram na <strong>Esteira da BKO</strong> para verificação de vaga na{' '}
                        <strong>{createdOrder.operadoraNome}</strong>. Assim que a BKO der o OK, o
                        pedido entra automaticamente na fila de vendas da operadora no Kanban!
                    </p>

                    <div {...stylex.props(formStyles.grid2)} style={{ marginTop: '18px' }}>
                        <div style={{ background: 'rgba(4, 13, 28, 0.85)', border: '1px solid rgba(148,190,235,0.2)', borderRadius: '10px', padding: '14px' }}>
                            <div style={{ fontSize: '11px', color: '#829EC2', fontWeight: 700 }}>OPERADORA &amp; PLANO</div>
                            <div style={{ fontSize: '15.5px', fontWeight: 700, color: '#F8FBFF', marginTop: '4px' }}>
                                {createdOrder.operadoraNome} — {createdOrder.planoNome} ({createdOrder.planoPreco})
                            </div>
                        </div>
                        <div style={{ background: 'rgba(4, 13, 28, 0.85)', border: '1px solid rgba(255,212,38,0.35)', borderRadius: '10px', padding: '14px' }}>
                            <div style={{ fontSize: '11px', color: '#FFD426', fontWeight: 700 }}>PIX CLIENTE (R$ 100)</div>
                            <div style={{ fontSize: '15.5px', fontWeight: 700, color: '#FFD426', marginTop: '4px' }}>
                                {createdOrder.clientePixTipo}: {createdOrder.clientePixChave}
                            </div>
                            {createdOrder.indicacaoTipo !== 'NENHUMA' && (
                                <div style={{ fontSize: '13px', color: '#C2D5EE', marginTop: '6px' }}>
                                    + {createdOrder.indicacaoTipo === 'INDICADOR' ? 'Indicador (R$ 50)' : 'Técnico (R$ 100)'}:{' '}
                                    <strong>{createdOrder.indicadorNome}</strong> ({createdOrder.indicadorPixChave})
                                </div>
                            )}
                        </div>
                    </div>

                    <div {...stylex.props(formStyles.actionsRow)}>
                        <button type="button" onClick={onBackToMap} {...stylex.props(formStyles.btnSecondary)}>
                            <Map size={16} />
                            <span>Voltar ao Mapa do Brasil</span>
                        </button>
                        <button type="button" onClick={onGoToBko} {...stylex.props(formStyles.btnPrimary)}>
                            <Headphones size={16} />
                            <span>Abrir Esteira da BKO (Dar OK na Vaga)</span>
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div {...stylex.props(styles.container)}>
            {/* Cabeçalho da Cidade escolhida no Mapa */}
            <div {...stylex.props(styles.cityHeader)}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00E5B8', fontFamily: "'Space Grotesk', sans-serif", fontSize: '12px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                        <MapPin size={14} />
                        <span>Região {city.region} • Cadastro Regional Ativo</span>
                    </div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', fontWeight: 700, color: '#F8FBFF', marginTop: '4px' }}>
                        {city.name} — {city.uf}
                    </div>
                    <div style={{ fontSize: '13.5px', color: '#C2D5EE' }}>
                        Mostrando <strong style={{ color: '#FFD426' }}>{cityOperators.length} operadoras e provedores de bairro</strong> disponíveis nesta cidade.
                    </div>
                </div>
                <button type="button" onClick={onBackToMap} {...stylex.props(formStyles.btnSecondary)}>
                    <ArrowLeft size={16} />
                    <span>Trocar Cidade no Mapa</span>
                </button>
            </div>

            {/* Passos */}
            <div {...stylex.props(styles.progressGrid)}>
                {STEPS.map((s) => {
                    const active = step === s.id;
                    const done = step > s.id;
                    return (
                        <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                                if (s.id < step) {
                                    setError(null);
                                    setStep(s.id);
                                }
                            }}
                            {...stylex.props(
                                styles.stepBtn,
                                active && styles.stepBtnActive,
                                done && styles.stepBtnDone,
                            )}
                        >
                            <span {...stylex.props(styles.stepNum, active && styles.stepNumActive)}>
                                {done ? '✓' : s.id}
                            </span>
                            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '13px', fontWeight: 700 }}>
                                {s.title}
                            </span>
                        </button>
                    );
                })}
            </div>

            <section {...stylex.props(formStyles.card)}>
                {/* ==================== PASSO 1: PROMOÇÕES DA CIDADE + DADOS ==================== */}
                {step === 1 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 1 de 4 • Ofertas em {city.name}</div>
                                <h1 {...stylex.props(formStyles.title)}>Escolha o Provedor da sua Cidade &amp; Preencha seus Dados</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Selecione entre os provedores de bairro e grandes operadoras de <strong>{city.name}/{city.uf}</strong>.
                                </p>
                            </div>
                            <button type="button" onClick={fillDemo} {...stylex.props(formStyles.btnChip)}>
                                <Zap size={14} />
                                <span>Preencher Exemplo</span>
                            </button>
                        </div>

                        {/* Operadoras & Provedores de Bairro da Cidade */}
                        <div {...stylex.props(styles.opGrid)}>
                            {cityOperators.map((op) => {
                                const isSel = selectedOp.id === op.id;
                                return (
                                    <button
                                        key={op.id}
                                        type="button"
                                        onClick={() => handleSelectOp(op)}
                                        {...stylex.props(styles.opCard, isSel && styles.opCardSelected)}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                                            <span
                                                style={{
                                                    fontSize: '10px',
                                                    fontWeight: 700,
                                                    letterSpacing: '0.12em',
                                                    textTransform: 'uppercase',
                                                    color: op.type === 'BAIRRO' ? '#FFD426' : '#14C8FF',
                                                }}
                                            >
                                                {op.typeLabel}
                                            </span>
                                            <span
                                                style={{
                                                    width: '10px',
                                                    height: '10px',
                                                    borderRadius: '999px',
                                                    backgroundColor: op.accentColor,
                                                }}
                                            />
                                        </div>
                                        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15.5px', fontWeight: 700, color: '#F8FBFF', marginTop: '6px' }}>
                                            {op.name}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#829EC2', marginTop: '2px' }}>
                                            {op.tech}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Planos da Operadora Escolhida */}
                        <div {...stylex.props(styles.planGrid)}>
                            {selectedOp.plans.map((p) => {
                                const isSel = selectedPlan.id === p.id;
                                return (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => setSelectedPlan(p)}
                                        {...stylex.props(styles.planCard, isSel && styles.planCardSelected)}
                                    >
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '13px', fontWeight: 700, color: '#00E5B8' }}>
                                                    {p.speed}
                                                </span>
                                                {p.badge && (
                                                    <span style={{ fontSize: '10px', fontWeight: 800, padding: '2px 8px', borderRadius: '999px', backgroundColor: '#FFD426', color: '#030916' }}>
                                                        {p.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ fontSize: '15px', fontWeight: 700, color: '#F8FBFF', marginTop: '5px' }}>
                                                {p.name}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(148,190,235,0.16)' }}>
                                            <strong style={{ color: '#FFD426', fontSize: '16px' }}>{p.price}</strong>
                                            <span style={{ fontSize: '12px', color: isSel ? '#FFD426' : '#829EC2' }}>
                                                {isSel ? '✓ Selecionado' : 'Escolher'}
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div {...stylex.props(formStyles.subHeading)}>
                            <span>Dados do Titular</span>
                        </div>

                        <div {...stylex.props(formStyles.grid2)}>
                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: '1 / -1' }}>
                                <label htmlFor="f-nome" {...stylex.props(formStyles.label)}>
                                    Nome Completo <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome completo igual ao documento" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-cpf" {...stylex.props(formStyles.label)}>
                                    CPF <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-cpf" value={cpf} onChange={(e) => setCpf(maskCPF(e.target.value))} placeholder="000.000.000-00" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-nasc" {...stylex.props(formStyles.label)}>Data de Nascimento</label>
                                <input id="f-nasc" type="date" value={nascimento} onChange={(e) => setNascimento(e.target.value)} {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-mae" {...stylex.props(formStyles.label)}>
                                    Nome da Mãe <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-mae" value={nomeMae} onChange={(e) => setNomeMae(e.target.value)} placeholder="Nome completo da mãe" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-wpp" {...stylex.props(formStyles.label)}>
                                    WhatsApp Principal <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-wpp" value={whatsapp} onChange={(e) => setWhatsapp(maskPhone(e.target.value))} placeholder="(00) 99999-0000" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-tel2" {...stylex.props(formStyles.label)}>Telefone Secundário (Opcional)</label>
                                <input id="f-tel2" value={telefone2} onChange={(e) => setTelefone2(maskPhone(e.target.value))} placeholder="(00) 99999-0000" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-email" {...stylex.props(formStyles.label)}>E-mail</label>
                                <input id="f-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="cliente@email.com" {...stylex.props(formStyles.input)} />
                            </div>
                        </div>
                    </div>
                )}

                {/* ==================== PASSO 2: ENDEREÇO NA CIDADE ==================== */}
                {step === 2 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 2 de 4 • Instalação em {city.name}/{city.uf}</div>
                                <h1 {...stylex.props(formStyles.title)}>Endereço de Instalação &amp; Vencimento</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Já pré-preenchemos o endereço base de <strong>{city.name}/{city.uf}</strong> — basta ajustar ou informar o número da casa.
                                </p>
                            </div>
                        </div>

                        <div {...stylex.props(formStyles.grid3)}>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-cep" {...stylex.props(formStyles.label)}>
                                    CEP <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-cep" value={cep} onChange={(e) => setCep(maskCEP(e.target.value))} placeholder="00000-000" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: 'span 2' }}>
                                <label htmlFor="f-rua" {...stylex.props(formStyles.label)}>
                                    Rua / Avenida / Quadra <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-rua" value={logradouro} onChange={(e) => setLogradouro(e.target.value)} {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-num" {...stylex.props(formStyles.label)}>
                                    Número <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-num" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Ex: 240" {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-comp" {...stylex.props(formStyles.label)}>Complemento</label>
                                <input id="f-comp" value={complemento} onChange={(e) => setComplemento(e.target.value)} placeholder="Casa, Apto, Bloco..." {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-bairro" {...stylex.props(formStyles.label)}>
                                    Bairro <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} {...stylex.props(formStyles.input)} />
                            </div>
                            <div {...stylex.props(formStyles.field)}>
                                <label {...stylex.props(formStyles.label)}>Cidade / Estado</label>
                                <input value={`${city.name} — ${city.uf}`} readOnly {...stylex.props(formStyles.input)} style={{ opacity: 0.78 }} />
                            </div>
                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: 'span 2' }}>
                                <label htmlFor="f-ref" {...stylex.props(formStyles.label)}>Ponto de Referência</label>
                                <input id="f-ref" value={pontoReferencia} onChange={(e) => setPontoReferencia(e.target.value)} placeholder="Ex: Próximo à praça ou padaria" {...stylex.props(formStyles.input)} />
                            </div>
                        </div>

                        <label {...stylex.props(styles.checkRow)}>
                            <input type="checkbox" checked={isCondominio} onChange={(e) => setIsCondominio(e.target.checked)} style={{ accentColor: '#00E5B8', width: '18px', height: '18px', marginTop: '2px' }} />
                            <span>Endereço em <strong>prédio ou condomínio</strong></span>
                        </label>

                        {isCondominio && (
                            <div {...stylex.props(formStyles.field)} style={{ marginTop: '12px' }}>
                                <label htmlFor="f-condo" {...stylex.props(formStyles.label)}>Nome do Condomínio</label>
                                <input id="f-condo" value={nomeCondominio} onChange={(e) => setNomeCondominio(e.target.value)} placeholder="Nome do condomínio" {...stylex.props(formStyles.input)} />
                            </div>
                        )}

                        <div {...stylex.props(formStyles.subHeading)}>
                            <span>Dia de Vencimento da Fatura</span>
                        </div>
                        <div {...stylex.props(formStyles.pillRow)}>
                            {DUE_DAYS.map((d) => (
                                <button
                                    key={d}
                                    type="button"
                                    onClick={() => setDiaVencimento(d)}
                                    {...stylex.props(formStyles.pillOption, diaVencimento === d && formStyles.pillOptionGoldActive)}
                                >
                                    Dia {d}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* ==================== PASSO 3: PIX CLIENTE + PIX INDICADOR ==================== */}
                {step === 3 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 3 de 4 • Cashback &amp; Bonificação PIX</div>
                                <h1 {...stylex.props(formStyles.title)}>Chave PIX do Cliente &amp; Indicação</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Informe a chave PIX do cliente (bônus R$ 100 pós-instalação) e, se houver indicação, a chave PIX do Indicador ou Técnico.
                                </p>
                            </div>
                        </div>

                        <div {...stylex.props(styles.pixCard)}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '15.5px', color: '#F8FBFF' }}>
                                    <Gift size={18} color="#14C8FF" />
                                    1. Chave PIX do Cliente (R$ 100 pós-instalação)
                                </strong>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {cpf && (
                                        <button type="button" onClick={() => { setClientePixTipo('CPF'); setClientePixChave(cpf); }} {...stylex.props(formStyles.btnChip)}>
                                            Usar meu CPF
                                        </button>
                                    )}
                                    {whatsapp && (
                                        <button type="button" onClick={() => { setClientePixTipo('TELEFONE'); setClientePixChave(whatsapp); }} {...stylex.props(formStyles.btnChip)}>
                                            Usar meu WhatsApp
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div {...stylex.props(formStyles.pillRow)} style={{ marginBottom: '12px' }}>
                                {PIX_TYPES.map((t) => (
                                    <button key={t.id} type="button" onClick={() => setClientePixTipo(t.id)} {...stylex.props(formStyles.pillOption, clientePixTipo === t.id && formStyles.pillOptionActive)}>
                                        {t.label}
                                    </button>
                                ))}
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="f-pix-cli" {...stylex.props(formStyles.label)}>
                                    Chave PIX ({clientePixTipo}) <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input id="f-pix-cli" value={clientePixChave} onChange={(e) => setClientePixChave(e.target.value)} placeholder="Informe a chave PIX do cliente" {...stylex.props(formStyles.input)} />
                            </div>
                        </div>

                        <div {...stylex.props(formStyles.subHeading)}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                <Sparkles size={15} color="#FFD426" />
                                2. Houve Indicação? (Indicador ou Técnico)
                            </span>
                        </div>

                        <div {...stylex.props(styles.indGrid)}>
                            {[
                                { id: 'NENHUMA' as const, title: 'Sem Indicação', desc: 'Acesso direto (Cliente R$ 100)', icon: User },
                                { id: 'INDICADOR' as const, title: 'Indicador Parceiro', desc: 'Cliente R$ 100 + Indicador R$ 50', icon: Users },
                                { id: 'TECNICO' as const, title: 'Técnico da Operadora', desc: 'Cliente R$ 100 + Técnico R$ 100', icon: Wrench },
                            ].map((item) => {
                                const Icon = item.icon;
                                const active = indicacaoTipo === item.id;
                                return (
                                    <button key={item.id} type="button" onClick={() => setIndicacaoTipo(item.id)} {...stylex.props(styles.indCard, active && styles.indCardSelected)}>
                                        <Icon size={20} color={active ? '#00E5B8' : '#829EC2'} />
                                        <strong style={{ color: '#F8FBFF', fontSize: '15px' }}>{item.title}</strong>
                                        <span style={{ color: '#C2D5EE', fontSize: '13px' }}>{item.desc}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {indicacaoTipo !== 'NENHUMA' && (
                            <div {...stylex.props(styles.indBox)}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFD426', fontWeight: 700, marginBottom: '12px' }}>
                                    <UserCheck size={18} />
                                    <span>
                                        Dados &amp; Chave PIX do {indicacaoTipo === 'INDICADOR' ? 'Indicador (R$ 50)' : 'Técnico (R$ 100)'}
                                    </span>
                                </div>
                                <div {...stylex.props(formStyles.grid2)}>
                                    <div {...stylex.props(formStyles.field)}>
                                        <label htmlFor="f-ind-nome" {...stylex.props(formStyles.label)}>
                                            Nome de quem indicou <span {...stylex.props(formStyles.required)}>*</span>
                                        </label>
                                        <input id="f-ind-nome" value={indicadorNome} onChange={(e) => setIndicadorNome(e.target.value)} placeholder="Nome do indicador ou técnico" {...stylex.props(formStyles.input)} />
                                    </div>
                                    <div {...stylex.props(formStyles.field)}>
                                        <label htmlFor="f-ind-wpp" {...stylex.props(formStyles.label)}>WhatsApp de quem indicou</label>
                                        <input id="f-ind-wpp" value={indicadorWhatsapp} onChange={(e) => setIndicadorWhatsapp(maskPhone(e.target.value))} placeholder="(00) 99999-0000" {...stylex.props(formStyles.input)} />
                                    </div>
                                </div>
                                <div style={{ marginTop: '12px', marginBottom: '10px' }}>
                                    <div {...stylex.props(formStyles.pillRow)}>
                                        {PIX_TYPES.map((t) => (
                                            <button key={t.id} type="button" onClick={() => setIndicadorPixTipo(t.id)} {...stylex.props(formStyles.pillOption, indicadorPixTipo === t.id && formStyles.pillOptionGoldActive)}>
                                                {t.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div {...stylex.props(formStyles.field)}>
                                    <label htmlFor="f-ind-pix" {...stylex.props(formStyles.label)}>
                                        Chave PIX do {indicacaoTipo === 'INDICADOR' ? 'Indicador' : 'Técnico'} <span {...stylex.props(formStyles.required)}>*</span>
                                    </label>
                                    <input id="f-ind-pix" value={indicadorPixChave} onChange={(e) => setIndicadorPixChave(e.target.value)} placeholder="Chave PIX de quem indicou" {...stylex.props(formStyles.input)} />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ==================== PASSO 4: DOCUMENTOS & ENVIAR PARA BKO ==================== */}
                {step === 4 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 4 de 4 • Validação Documental LGPD</div>
                                <h1 {...stylex.props(formStyles.title)}>Anexar Documentos &amp; Enviar à BKO</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Envie as fotos para a mesa BKO validar sua identidade e verificar vaga na <strong>{selectedOp.name}</strong> em <strong>{city.name}/{city.uf}</strong>.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setRgFrente('rg_frente.jpg');
                                    setRgVerso('rg_verso.jpg');
                                    setComprovante('comprovante_residencia.pdf');
                                    setSelfie('selfie_biometria.jpg');
                                }}
                                {...stylex.props(formStyles.btnChip)}
                            >
                                <Zap size={14} />
                                <span>Simular Todos os Anexos</span>
                            </button>
                        </div>

                        <div {...stylex.props(styles.docGrid)}>
                            {[
                                { title: 'RG / CNH — Frente', val: rgFrente, set: setRgFrente, sample: 'rg_frente.jpg' },
                                { title: 'RG / CNH — Verso', val: rgVerso, set: setRgVerso, sample: 'rg_verso.jpg' },
                                { title: 'Comprovante de Residência', val: comprovante, set: setComprovante, sample: 'comprovante_residencia.pdf' },
                                { title: 'Selfie Biométrica', val: selfie, set: setSelfie, sample: 'selfie_biometria.jpg' },
                            ].map((doc) => {
                                const done = Boolean(doc.val);
                                return (
                                    <div key={doc.title} {...stylex.props(styles.docSlot, done && styles.docSlotDone)}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <strong style={{ color: '#F8FBFF', fontSize: '14.5px' }}>{doc.title}</strong>
                                            {done && <CheckCircle2 size={19} color="#00E5B8" />}
                                        </div>
                                        {done ? (
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#6EE7B7' }}>
                                                <span>✓ {doc.val}</span>
                                                <button type="button" onClick={() => doc.set(null)} style={{ background: 'none', border: 'none', color: '#F87171', cursor: 'pointer', fontWeight: 700 }}>
                                                    Remover
                                                </button>
                                            </div>
                                        ) : (
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <label {...stylex.props(formStyles.btnCyan)} style={{ flex: 1, minHeight: '40px', padding: '7px 10px', fontSize: '12.5px' }}>
                                                    <Upload size={14} />
                                                    <span>Enviar</span>
                                                    <input type="file" accept="image/*,.pdf" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) doc.set(f.name); }} />
                                                </label>
                                                <button type="button" onClick={() => doc.set(doc.sample)} {...stylex.props(formStyles.btnSecondary)} style={{ minHeight: '40px', padding: '7px 12px', fontSize: '12.5px' }}>
                                                    <Camera size={14} />
                                                    <span>Simular</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <label {...stylex.props(styles.checkRow)}>
                            <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} style={{ accentColor: '#00E5B8', width: '19px', height: '19px', marginTop: '2px', flexShrink: 0 }} />
                            <span>
                                Autorizo o envio seguro dos meus dados e documentos (LGPD) para a equipe <strong>Busca.net (BKO)</strong> verificar disponibilidade na <strong>{selectedOp.name}</strong> em <strong>{city.name}/{city.uf}</strong> e vincular meu bônus de R$ 100 via PIX.
                            </span>
                        </label>
                    </div>
                )}

                {error && <div {...stylex.props(formStyles.alertError)}>⚠️ {error}</div>}

                <div {...stylex.props(formStyles.actionsRow)}>
                    {step > 1 ? (
                        <button type="button" onClick={() => { setError(null); setStep((s) => s - 1); }} {...stylex.props(formStyles.btnSecondary)}>
                            <ArrowLeft size={16} />
                            <span>Voltar</span>
                        </button>
                    ) : (
                        <button type="button" onClick={onBackToMap} {...stylex.props(formStyles.btnSecondary)}>
                            <ArrowLeft size={16} />
                            <span>Voltar ao Mapa</span>
                        </button>
                    )}

                    {step < 4 ? (
                        <button type="button" onClick={handleNext} {...stylex.props(formStyles.btnPrimary)}>
                            <span>Avançar para Passo {step + 1}</span>
                            <ArrowRight size={16} />
                        </button>
                    ) : (
                        <button type="button" onClick={handleSubmit} {...stylex.props(formStyles.btnGold)}>
                            <CheckCircle2 size={18} />
                            <span>Enviar Cadastro para Esteira BKO</span>
                        </button>
                    )}
                </div>
            </section>
        </div>
    );
}
