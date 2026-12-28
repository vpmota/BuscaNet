import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    ArrowLeft,
    ArrowRight,
    Camera,
    CheckCircle2,
    Gift,
    MapPin,
    Sparkles,
    Upload,
    UserCheck,
    Users,
    Wrench,
    User,
    ClipboardCheck,
    Home,
    Zap,
} from 'lucide-react';
import { colors, fonts, radii, shadows } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import {
    MOCK_CEPS,
    generateProtocol,
    maskCEP,
    maskCPF,
    maskPhone,
    nowLabel,
    type IndicationType,
    type OperatorItem,
    type OperatorPlan,
    type OrderItem,
    type PixKeyType,
} from '../data/mockCatalog';

interface SimpleCadastroFlowProps {
    operator: OperatorItem;
    plan: OperatorPlan;
    onChangeOffer: () => void;
    onOrderCreated: (order: OrderItem) => void;
    onGoToEsteira: () => void;
}

const PIX_TYPES: Array<{ id: PixKeyType; label: string }> = [
    { id: 'CPF', label: 'CPF' },
    { id: 'TELEFONE', label: 'Celular / WhatsApp' },
    { id: 'EMAIL', label: 'E-mail' },
    { id: 'CHAVE_ALEATORIA', label: 'Chave Aleatória' },
];

const DUE_DAYS = ['2', '5', '8', '10'];

const styles = stylex.create({
    container: {
        maxWidth: '900px',
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    offerBanner: {
        backgroundColor: colors.bgCard,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.brandBlue,
        borderRadius: radii.lg,
        boxShadow: shadows.card,
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '22px',
        paddingRight: '22px',
        marginBottom: '20px',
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
            '@media (max-width: 700px)': 'repeat(2, minmax(0, 1fr))',
        },
        gap: '10px',
        marginBottom: '22px',
    },
    progressItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        paddingTop: '12px',
        paddingBottom: '12px',
        paddingLeft: '14px',
        paddingRight: '14px',
        borderRadius: radii.md,
        backgroundColor: colors.bgCard,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.border,
        cursor: 'pointer',
        textAlign: 'left',
    },
    progressItemActive: {
        borderColor: colors.brandBlue,
        backgroundColor: colors.bgTintBlue,
    },
    progressItemDone: {
        borderColor: colors.greenBorder,
        backgroundColor: colors.bgTintGreen,
    },
    progressCircle: {
        width: '30px',
        height: '30px',
        borderRadius: radii.pill,
        backgroundColor: colors.bgSoft,
        color: colors.textSecondary,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: fonts.display,
        fontSize: '14px',
        fontWeight: 800,
        flexShrink: 0,
    },
    progressCircleActive: {
        backgroundColor: colors.brandBlue,
        color: colors.white,
    },
    progressCircleDone: {
        backgroundColor: colors.green,
        color: colors.white,
    },
    indicationGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 740px)': '1fr',
        },
        gap: '14px',
        marginTop: '12px',
    },
    indCard: {
        textAlign: 'left',
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: {
            default: colors.border,
            ':hover': colors.brandBlue,
        },
        backgroundColor: colors.bgCard,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        transition: 'all 0.2s ease',
    },
    indCardSelected: {
        borderColor: colors.brandBlue,
        backgroundColor: colors.bgTintBlue,
    },
    indDetailsBox: {
        marginTop: '18px',
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        borderRadius: radii.md,
        backgroundColor: colors.bgTintGold,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
    },
    pixCard: {
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        borderRadius: radii.md,
        backgroundColor: colors.bgTintBlue,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: '#93C5FD',
        marginBottom: '22px',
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
        paddingTop: '18px',
        paddingBottom: '18px',
        paddingLeft: '18px',
        paddingRight: '18px',
        borderRadius: radii.md,
        borderWidth: '2px',
        borderStyle: 'dashed',
        borderColor: colors.borderStrong,
        backgroundColor: colors.bgSoft,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px',
    },
    docSlotDone: {
        borderStyle: 'solid',
        borderColor: colors.green,
        backgroundColor: colors.bgTintGreen,
    },
    checkBoxLabel: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: radii.md,
        backgroundColor: colors.bgSoft,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.border,
        marginTop: '20px',
        cursor: 'pointer',
        fontSize: '15px',
        color: colors.textPrimary,
    },
    successCard: {
        backgroundColor: colors.bgCard,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: colors.green,
        borderRadius: radii.xl,
        boxShadow: shadows.card,
        paddingTop: '34px',
        paddingBottom: '34px',
        paddingLeft: 'clamp(20px, 4vw, 40px)',
        paddingRight: 'clamp(20px, 4vw, 40px)',
    },
});

const STEPS = [
    { id: 1, title: 'Seus Dados' },
    { id: 2, title: 'Endereço' },
    { id: 3, title: 'PIX e Indicação' },
    { id: 4, title: 'Fotos e Enviar' },
];

export function SimpleCadastroFlow({
    operator,
    plan,
    onChangeOffer,
    onOrderCreated,
    onGoToEsteira,
}: SimpleCadastroFlowProps) {
    const [step, setStep] = useState(1);

    // Passo 1 — Dados do Cliente
    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [nascimento, setNascimento] = useState('');
    const [nomeMae, setNomeMae] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [telefone2, setTelefone2] = useState('');
    const [email, setEmail] = useState('');

    // Passo 2 — Endereço e Vencimento
    const [cep, setCep] = useState('');
    const [cepStatus, setCepStatus] = useState<string | null>(null);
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

    // Passo 3 — PIX do Cliente + Indicação (Indicador / Técnico + PIX do Indicador)
    const [clientePixTipo, setClientePixTipo] = useState<PixKeyType>('CPF');
    const [clientePixChave, setClientePixChave] = useState('');
    const [indicacaoTipo, setIndicacaoTipo] = useState<IndicationType>('NENHUMA');
    const [indicadorNome, setIndicadorNome] = useState('');
    const [indicadorWhatsapp, setIndicadorWhatsapp] = useState('');
    const [indicadorPixTipo, setIndicadorPixTipo] = useState<PixKeyType>('TELEFONE');
    const [indicadorPixChave, setIndicadorPixChave] = useState('');

    // Passo 4 — Documentos e Aceite
    const [rgFrente, setRgFrente] = useState<string | null>(null);
    const [rgVerso, setRgVerso] = useState<string | null>(null);
    const [comprovante, setComprovante] = useState<string | null>(null);
    const [selfie, setSelfie] = useState<string | null>(null);
    const [aceite, setAceite] = useState(false);

    const [error, setError] = useState<string | null>(null);
    const [createdOrder, setCreatedOrder] = useState<OrderItem | null>(null);

    const fillDemoPerson = () => {
        setNome('Seu Antônio Carlos Oliveira');
        setCpf('111.222.333-44');
        setNascimento('1960-07-12');
        setNomeMae('Dona Francisca Oliveira');
        setWhatsapp('(11) 99876-5432');
        setTelefone2('(11) 98222-1100');
        setEmail('antonio.oliveira@email.com');
        setClientePixTipo('CPF');
        setClientePixChave('111.222.333-44');
    };

    const handleCep = (raw: string) => {
        const formatted = maskCEP(raw);
        setCep(formatted);
        const digits = formatted.replace(/\D/g, '');
        if (digits.length === 8) {
            const found = MOCK_CEPS[digits];
            if (found) {
                setLogradouro(found.logradouro);
                setBairro(found.bairro);
                setCidade(found.cidade);
                setUf(found.uf);
                setCepStatus(`Endereço encontrado: ${found.logradouro} — ${found.cidade}/${found.uf}`);
            } else {
                setLogradouro('Rua das Flores');
                setBairro('Centro');
                setCidade('Palmas');
                setUf('TO');
                setCepStatus('CEP preenchido! Confira se a rua e o bairro estão certinhos.');
            }
        } else {
            setCepStatus(null);
        }
    };

    const handleNext = () => {
        setError(null);
        if (step === 1) {
            if (!nome.trim() || cpf.replace(/\D/g, '').length < 11 || !nomeMae.trim() || !whatsapp.trim()) {
                setError('Por favor, preencha seu Nome Completo, CPF, Nome da Mãe e WhatsApp para continuar.');
                return;
            }
        }
        if (step === 2) {
            if (cep.replace(/\D/g, '').length < 8 || !logradouro.trim() || !numero.trim() || !bairro.trim() || !cidade.trim()) {
                setError('Por favor, informe o CEP (8 números), Rua, Número, Bairro e Cidade.');
                return;
            }
        }
        if (step === 3) {
            if (!clientePixChave.trim()) {
                setError('Por favor, informe a sua Chave PIX para você receber os R$ 100 após a instalação.');
                return;
            }
            if (indicacaoTipo !== 'NENHUMA') {
                if (!indicadorNome.trim() || !indicadorPixChave.trim()) {
                    setError('Como houve indicação, informe o Nome e a Chave PIX de quem indicou você.');
                    return;
                }
            }
        }
        setStep((s) => Math.min(4, s + 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = () => {
        setError(null);
        if (!rgFrente || !rgVerso || !selfie) {
            setError('Envie a foto da Frente do RG/CNH, Verso do RG/CNH e uma Selfie (ou clique em "Simular todas as fotos").');
            return;
        }
        if (!aceite) {
            setError('Marque a caixinha confirmando que aceita enviar seus dados para análise de vaga.');
            return;
        }

        const now = nowLabel();
        const newOrder: OrderItem = {
            id: `ord-${Date.now()}`,
            protocolo: generateProtocol(),
            status: 'AGUARDANDO_BKO',
            criadoEm: now,
            operadoraId: operator.id,
            operadoraNome: operator.name,
            planoId: plan.id,
            planoNome: plan.name,
            planoVelocidade: plan.speed,
            planoPreco: plan.price,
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
            cidade,
            uf: uf || 'BR',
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
                    note:
                        indicacaoTipo === 'NENHUMA'
                            ? `Cadastro enviado para ${operator.name} (${plan.name}) — acesso direto.`
                            : `Cadastro enviado para ${operator.name} (${plan.name}) com indicação (${indicacaoTipo === 'INDICADOR' ? 'Indicador' : 'Técnico'}: ${indicadorNome.trim()}).`,
                },
            ],
        };

        onOrderCreated(newOrder);
        setCreatedOrder(newOrder);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (createdOrder) {
        return (
            <div {...stylex.props(styles.container)}>
                <section {...stylex.props(styles.successCard)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#15803D', marginBottom: '12px' }}>
                        <CheckCircle2 size={34} />
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', fontWeight: 800 }}>
                            CADASTRO ENVIADO COM SUCESSO!
                        </span>
                    </div>

                    <h1 {...stylex.props(formStyles.title)}>
                        Prontinho, {createdOrder.clienteNome}!
                    </h1>
                    <p {...stylex.props(formStyles.subtitle)} style={{ marginTop: '8px' }}>
                        Seu pedido foi enviado para a <strong>fila das nossas atendentes (BKOs)</strong>{' '}
                        verificarem se tem vaga na sua rua para a <strong>{createdOrder.operadoraNome}</strong>.
                        Se não houver vaga, nosso vendedor entrará em contato no seu WhatsApp sugerindo
                        outra operadora ótima para você!
                    </p>

                    <div
                        style={{
                            marginTop: '22px',
                            padding: '18px 20px',
                            borderRadius: '12px',
                            backgroundColor: '#ECFDF3',
                            border: '2px solid #86EFAC',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '12px',
                        }}
                    >
                        <div>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: '#166534' }}>
                                NÚMERO DO SEU PROTOCOLO
                            </div>
                            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '28px', fontWeight: 800, color: '#0F2342' }}>
                                {createdOrder.protocolo}
                            </div>
                        </div>
                        <span
                            style={{
                                backgroundColor: '#FEF08A',
                                color: '#854D0E',
                                fontWeight: 800,
                                padding: '8px 14px',
                                borderRadius: '999px',
                                fontSize: '14px',
                            }}
                        >
                            ⏳ Aguardando BKO verificar vaga
                        </span>
                    </div>

                    <div {...stylex.props(formStyles.grid2)} style={{ marginTop: '20px' }}>
                        <div style={{ background: '#F4F7FB', padding: '14px 16px', borderRadius: '10px', border: '1.5px solid #D5E0EC' }}>
                            <div style={{ fontSize: '13px', color: '#5B708B', fontWeight: 700 }}>PLANO ESCOLHIDO</div>
                            <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '4px' }}>
                                {createdOrder.operadoraNome} — {createdOrder.planoNome} ({createdOrder.planoPreco})
                            </div>
                        </div>
                        <div style={{ background: '#F4F7FB', padding: '14px 16px', borderRadius: '10px', border: '1.5px solid #D5E0EC' }}>
                            <div style={{ fontSize: '13px', color: '#5B708B', fontWeight: 700 }}>SEU PIX (R$ 100 APÓS INSTALAR)</div>
                            <div style={{ fontSize: '16px', fontWeight: 700, color: '#0066CC', marginTop: '4px' }}>
                                {createdOrder.clientePixTipo}: {createdOrder.clientePixChave}
                            </div>
                        </div>
                        {createdOrder.indicacaoTipo !== 'NENHUMA' && (
                            <div style={{ gridColumn: '1 / -1', background: '#FFF9E6', padding: '14px 16px', borderRadius: '10px', border: '1.5px solid #FCD34D' }}>
                                <div style={{ fontSize: '13px', color: '#854D0E', fontWeight: 700 }}>
                                    INDICAÇÃO REGISTRADA ({createdOrder.indicacaoTipo === 'INDICADOR' ? 'INDICADOR — R$ 50' : 'TÉCNICO — R$ 100'})
                                </div>
                                <div style={{ fontSize: '16px', fontWeight: 700, color: '#0F2342', marginTop: '4px' }}>
                                    {createdOrder.indicadorNome} • PIX ({createdOrder.indicadorPixTipo}): {createdOrder.indicadorPixChave}
                                </div>
                            </div>
                        )}
                    </div>

                    <div {...stylex.props(formStyles.actionsRow)}>
                        <button
                            type="button"
                            onClick={onChangeOffer}
                            {...stylex.props(formStyles.btnSecondary)}
                        >
                            <Home size={18} />
                            <span>Voltar para as Ofertas</span>
                        </button>
                        <button
                            type="button"
                            onClick={onGoToEsteira}
                            {...stylex.props(formStyles.btnPrimary)}
                        >
                            <ClipboardCheck size={18} />
                            <span>Ver Pedido na Fila das BKOs</span>
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div {...stylex.props(styles.container)}>
            {/* Banner fixo do plano escolhido */}
            <div {...stylex.props(styles.offerBanner)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    <span
                        style={{
                            backgroundColor: operator.accentColor,
                            color: '#FFFFFF',
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontWeight: 800,
                            fontSize: '15px',
                            padding: '10px 16px',
                            borderRadius: '10px',
                        }}
                    >
                        {operator.shortName}
                    </span>
                    <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#5B708B' }}>
                            PROMOÇÃO ESCOLHIDA POR VOCÊ:
                        </div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '20px', fontWeight: 800, color: '#0F2342' }}>
                            {plan.name} — <span style={{ color: '#0066CC' }}>{plan.price}</span>
                        </div>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={onChangeOffer}
                    {...stylex.props(formStyles.btnSecondary)}
                    style={{ minHeight: '42px', padding: '8px 16px', fontSize: '14px' }}
                >
                    Trocar promoção
                </button>
            </div>

            {/* Barra de progresso super clara (4 passos) */}
            <div {...stylex.props(styles.progressGrid)}>
                {STEPS.map((s) => {
                    const isActive = step === s.id;
                    const isDone = step > s.id;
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
                                styles.progressItem,
                                isActive && styles.progressItemActive,
                                isDone && styles.progressItemDone,
                            )}
                        >
                            <span
                                {...stylex.props(
                                    styles.progressCircle,
                                    isActive && styles.progressCircleActive,
                                    isDone && styles.progressCircleDone,
                                )}
                            >
                                {isDone ? '✓' : s.id}
                            </span>
                            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', fontWeight: 700, color: '#0F2342' }}>
                                {s.title}
                            </span>
                        </button>
                    );
                })}
            </div>

            <section {...stylex.props(formStyles.card)}>
                {/* ==================== PASSO 1: SEUS DADOS ==================== */}
                {step === 1 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 1 de 4</div>
                                <h1 {...stylex.props(formStyles.title)}>Quem vai contratar a internet?</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Preencha seus dados com calma. Os campos com <strong style={{ color: '#DC2626' }}>*</strong> são obrigatórios.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={fillDemoPerson}
                                {...stylex.props(formStyles.btnChip)}
                            >
                                <Zap size={15} />
                                <span>Preencher dados de exemplo</span>
                            </button>
                        </div>

                        <div {...stylex.props(formStyles.grid2)}>
                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: '1 / -1' }}>
                                <label htmlFor="c-nome" {...stylex.props(formStyles.label)}>
                                    Qual é o seu nome completo?
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-nome"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    placeholder="Digite seu nome inteiro (igual ao RG)"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-cpf" {...stylex.props(formStyles.label)}>
                                    Número do seu CPF
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-cpf"
                                    value={cpf}
                                    onChange={(e) => setCpf(maskCPF(e.target.value))}
                                    placeholder="000.000.000-00"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-nasc" {...stylex.props(formStyles.label)}>
                                    Data de nascimento
                                </label>
                                <input
                                    id="c-nasc"
                                    type="date"
                                    value={nascimento}
                                    onChange={(e) => setNascimento(e.target.value)}
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: '1 / -1' }}>
                                <label htmlFor="c-mae" {...stylex.props(formStyles.label)}>
                                    Nome completo da sua mãe
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-mae"
                                    value={nomeMae}
                                    onChange={(e) => setNomeMae(e.target.value)}
                                    placeholder="A operadora pede para confirmar sua identidade"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-wpp" {...stylex.props(formStyles.label)}>
                                    Seu número de WhatsApp (Celular)
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-wpp"
                                    value={whatsapp}
                                    onChange={(e) => setWhatsapp(maskPhone(e.target.value))}
                                    placeholder="(00) 99999-0000"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-tel2" {...stylex.props(formStyles.label)}>
                                    Outro telefone para recado (Opcional)
                                </label>
                                <input
                                    id="c-tel2"
                                    value={telefone2}
                                    onChange={(e) => setTelefone2(maskPhone(e.target.value))}
                                    placeholder="(00) 99999-0000"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: '1 / -1' }}>
                                <label htmlFor="c-email" {...stylex.props(formStyles.label)}>
                                    Seu e-mail (se você tiver)
                                </label>
                                <input
                                    id="c-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="seuemail@gmail.com"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* ==================== PASSO 2: ENDEREÇO ==================== */}
                {step === 2 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 2 de 4</div>
                                <h1 {...stylex.props(formStyles.title)}>Onde a internet será instalada?</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Digite o CEP da sua casa que preenchemos a rua automaticamente para você.
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#5B708B' }}>
                                Testar com CEP pronto:
                            </span>
                            {[
                                ['01310100', '01310-100 (São Paulo)'],
                                ['77020020', '77020-020 (Palmas)'],
                                ['28680000', '28680-000 (Cachoeiras/RJ)'],
                            ].map(([code, lbl]) => (
                                <button
                                    key={code}
                                    type="button"
                                    onClick={() => handleCep(code)}
                                    {...stylex.props(formStyles.btnChip)}
                                >
                                    <MapPin size={14} />
                                    <span>{lbl}</span>
                                </button>
                            ))}
                        </div>

                        <div {...stylex.props(formStyles.grid3)}>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-cep" {...stylex.props(formStyles.label)}>
                                    CEP da sua rua
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-cep"
                                    value={cep}
                                    onChange={(e) => handleCep(e.target.value)}
                                    placeholder="00000-000"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)} style={{ gridColumn: 'span 2' }}>
                                <label htmlFor="c-rua" {...stylex.props(formStyles.label)}>
                                    Nome da Rua ou Avenida
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-rua"
                                    value={logradouro}
                                    onChange={(e) => setLogradouro(e.target.value)}
                                    placeholder="Ex: Rua das Flores"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        </div>

                        {cepStatus && (
                            <div {...stylex.props(formStyles.alertBlue)}>
                                <CheckCircle2 size={20} color="#0066CC" style={{ flexShrink: 0 }} />
                                <span>{cepStatus}</span>
                            </div>
                        )}

                        <div {...stylex.props(formStyles.grid3)} style={{ marginTop: '16px' }}>
                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-num" {...stylex.props(formStyles.label)}>
                                    Número da casa
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-num"
                                    value={numero}
                                    onChange={(e) => setNumero(e.target.value)}
                                    placeholder="Ex: 120"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-comp" {...stylex.props(formStyles.label)}>
                                    Complemento (se tiver)
                                </label>
                                <input
                                    id="c-comp"
                                    value={complemento}
                                    onChange={(e) => setComplemento(e.target.value)}
                                    placeholder="Casa 2, Apto 10..."
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-bairro" {...stylex.props(formStyles.label)}>
                                    Bairro
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-bairro"
                                    value={bairro}
                                    onChange={(e) => setBairro(e.target.value)}
                                    placeholder="Nome do bairro"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-cidade" {...stylex.props(formStyles.label)}>
                                    Cidade
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-cidade"
                                    value={cidade}
                                    onChange={(e) => setCidade(e.target.value)}
                                    placeholder="Sua cidade"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-uf" {...stylex.props(formStyles.label)}>
                                    Estado (UF)
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-uf"
                                    maxLength={2}
                                    value={uf}
                                    onChange={(e) => setUf(e.target.value.toUpperCase())}
                                    placeholder="SP"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-ref" {...stylex.props(formStyles.label)}>
                                    Ponto de referência
                                </label>
                                <input
                                    id="c-ref"
                                    value={pontoReferencia}
                                    onChange={(e) => setPontoReferencia(e.target.value)}
                                    placeholder="Perto da padaria..."
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        </div>

                        <label {...stylex.props(styles.checkBoxLabel)}>
                            <input
                                type="checkbox"
                                checked={isCondominio}
                                onChange={(e) => setIsCondominio(e.target.checked)}
                                style={{ width: '20px', height: '20px', accentColor: '#0066CC', marginTop: '2px' }}
                            />
                            <span>
                                <strong>Moro em prédio ou condomínio</strong> (marque aqui se precisar avisar na portaria)
                            </span>
                        </label>

                        {isCondominio && (
                            <div {...stylex.props(formStyles.field)} style={{ marginTop: '14px' }}>
                                <label htmlFor="c-condo" {...stylex.props(formStyles.label)}>
                                    Nome do Prédio ou Condomínio
                                </label>
                                <input
                                    id="c-condo"
                                    value={nomeCondominio}
                                    onChange={(e) => setNomeCondominio(e.target.value)}
                                    placeholder="Ex: Residencial Jardim das Flores"
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        )}

                        <div {...stylex.props(formStyles.subHeading)}>
                            <span>Qual o melhor dia do mês para vencer sua conta?</span>
                        </div>
                        <div {...stylex.props(formStyles.pillRow)}>
                            {DUE_DAYS.map((day) => (
                                <button
                                    key={day}
                                    type="button"
                                    onClick={() => setDiaVencimento(day)}
                                    {...stylex.props(
                                        formStyles.pillOption,
                                        diaVencimento === day && formStyles.pillOptionActive,
                                    )}
                                >
                                    Todo dia {day}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* ==================== PASSO 3: PIX DO CLIENTE + INDICAÇÃO ==================== */}
                {step === 3 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 3 de 4</div>
                                <h1 {...stylex.props(formStyles.title)}>Chave PIX e Indicação</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    Informe o seu PIX para receber <strong>R$ 100</strong> depois da
                                    instalação. Se alguém te indicou, informe o PIX dessa pessoa
                                    também para ela ganhar o bônus!
                                </p>
                            </div>
                        </div>

                        {/* Bloco 1: PIX do Cliente */}
                        <div {...stylex.props(styles.pixCard)}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Gift size={22} color="#0066CC" />
                                    <strong style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px' }}>
                                        1. Sua Chave PIX (para receber seus R$ 100)
                                    </strong>
                                </div>

                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {cpf && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setClientePixTipo('CPF');
                                                setClientePixChave(cpf);
                                            }}
                                            {...stylex.props(formStyles.btnChip)}
                                        >
                                            Usar meu CPF
                                        </button>
                                    )}
                                    {whatsapp && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setClientePixTipo('TELEFONE');
                                                setClientePixChave(whatsapp);
                                            }}
                                            {...stylex.props(formStyles.btnChip)}
                                        >
                                            Usar meu WhatsApp
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div {...stylex.props(formStyles.pillRow)} style={{ marginBottom: '14px' }}>
                                {PIX_TYPES.map((pt) => (
                                    <button
                                        key={pt.id}
                                        type="button"
                                        onClick={() => setClientePixTipo(pt.id)}
                                        {...stylex.props(
                                            formStyles.pillOption,
                                            clientePixTipo === pt.id && formStyles.pillOptionActive,
                                        )}
                                    >
                                        {pt.label}
                                    </button>
                                ))}
                            </div>

                            <div {...stylex.props(formStyles.field)}>
                                <label htmlFor="c-pix-cli" {...stylex.props(formStyles.label)}>
                                    Digite a sua Chave PIX ({clientePixTipo})
                                    <span {...stylex.props(formStyles.required)}>*</span>
                                </label>
                                <input
                                    id="c-pix-cli"
                                    value={clientePixChave}
                                    onChange={(e) => setClientePixChave(e.target.value)}
                                    placeholder={
                                        clientePixTipo === 'CPF'
                                            ? '000.000.000-00'
                                            : clientePixTipo === 'TELEFONE'
                                              ? '(00) 99999-0000'
                                              : clientePixTipo === 'EMAIL'
                                                ? 'seuemail@gmail.com'
                                                : 'Cole aqui sua chave aleatória'
                                    }
                                    {...stylex.props(formStyles.input)}
                                />
                            </div>
                        </div>

                        {/* Bloco 2: Houve Indicação? */}
                        <div {...stylex.props(formStyles.subHeading)}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                <Sparkles size={18} color="#D97706" />
                                2. Alguém indicou você para o Busca.net?
                            </span>
                        </div>

                        <div {...stylex.props(styles.indicationGrid)}>
                            <button
                                type="button"
                                onClick={() => setIndicacaoTipo('NENHUMA')}
                                {...stylex.props(
                                    styles.indCard,
                                    indicacaoTipo === 'NENHUMA' && styles.indCardSelected,
                                )}
                            >
                                <User size={24} color={indicacaoTipo === 'NENHUMA' ? '#0066CC' : '#5B708B'} />
                                <strong style={{ fontSize: '16px', color: '#0F2342' }}>
                                    Não, vim sozinho(a)
                                </strong>
                                <span style={{ fontSize: '14px', color: '#334E68' }}>
                                    Só eu recebo os R$ 100 no PIX após instalar.
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setIndicacaoTipo('INDICADOR')}
                                {...stylex.props(
                                    styles.indCard,
                                    indicacaoTipo === 'INDICADOR' && styles.indCardSelected,
                                )}
                            >
                                <Users size={24} color={indicacaoTipo === 'INDICADOR' ? '#0066CC' : '#5B708B'} />
                                <strong style={{ fontSize: '16px', color: '#0F2342' }}>
                                    Sim, um Indicador
                                </strong>
                                <span style={{ fontSize: '14px', color: '#334E68' }}>
                                    Eu ganho R$ 100 e quem me indicou ganha R$ 50 no PIX.
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setIndicacaoTipo('TECNICO')}
                                {...stylex.props(
                                    styles.indCard,
                                    indicacaoTipo === 'TECNICO' && styles.indCardSelected,
                                )}
                            >
                                <Wrench size={24} color={indicacaoTipo === 'TECNICO' ? '#0066CC' : '#5B708B'} />
                                <strong style={{ fontSize: '16px', color: '#0F2342' }}>
                                    Sim, um Técnico
                                </strong>
                                <span style={{ fontSize: '14px', color: '#334E68' }}>
                                    Eu ganho R$ 100 e o técnico ganha R$ 100 no PIX.
                                </span>
                            </button>
                        </div>

                        {indicacaoTipo !== 'NENHUMA' && (
                            <div {...stylex.props(styles.indDetailsBox)}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                                    <UserCheck size={22} color="#854D0E" />
                                    <strong style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '17px', color: '#0F2342' }}>
                                        Dados e PIX do{' '}
                                        {indicacaoTipo === 'INDICADOR'
                                            ? 'Indicador (ganha R$ 50)'
                                            : 'Técnico Parceiro (ganha R$ 100)'}
                                    </strong>
                                </div>

                                <div {...stylex.props(formStyles.grid2)}>
                                    <div {...stylex.props(formStyles.field)}>
                                        <label htmlFor="c-ind-nome" {...stylex.props(formStyles.label)}>
                                            Nome de quem indicou
                                            <span {...stylex.props(formStyles.required)}>*</span>
                                        </label>
                                        <input
                                            id="c-ind-nome"
                                            value={indicadorNome}
                                            onChange={(e) => setIndicadorNome(e.target.value)}
                                            placeholder="Ex: Marcos (sobrinho) ou Carlos Técnico"
                                            {...stylex.props(formStyles.input)}
                                        />
                                    </div>

                                    <div {...stylex.props(formStyles.field)}>
                                        <label htmlFor="c-ind-wpp" {...stylex.props(formStyles.label)}>
                                            WhatsApp de quem indicou (Opcional)
                                        </label>
                                        <input
                                            id="c-ind-wpp"
                                            value={indicadorWhatsapp}
                                            onChange={(e) => setIndicadorWhatsapp(maskPhone(e.target.value))}
                                            placeholder="(00) 99999-0000"
                                            {...stylex.props(formStyles.input)}
                                        />
                                    </div>
                                </div>

                                <div style={{ marginTop: '14px', marginBottom: '10px' }}>
                                    <span {...stylex.props(formStyles.label)} style={{ display: 'block', marginBottom: '8px' }}>
                                        Tipo de Chave PIX do{' '}
                                        {indicacaoTipo === 'INDICADOR' ? 'Indicador' : 'Técnico'}:
                                    </span>
                                    <div {...stylex.props(formStyles.pillRow)}>
                                        {PIX_TYPES.map((pt) => (
                                            <button
                                                key={pt.id}
                                                type="button"
                                                onClick={() => setIndicadorPixTipo(pt.id)}
                                                {...stylex.props(
                                                    formStyles.pillOption,
                                                    indicadorPixTipo === pt.id && formStyles.pillOptionActive,
                                                )}
                                            >
                                                {pt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div {...stylex.props(formStyles.field)}>
                                    <label htmlFor="c-ind-pix" {...stylex.props(formStyles.label)}>
                                        Chave PIX do{' '}
                                        {indicacaoTipo === 'INDICADOR' ? 'Indicador' : 'Técnico'}
                                        <span {...stylex.props(formStyles.required)}>*</span>
                                    </label>
                                    <input
                                        id="c-ind-pix"
                                        value={indicadorPixChave}
                                        onChange={(e) => setIndicadorPixChave(e.target.value)}
                                        placeholder="Informe a chave PIX de quem te indicou"
                                        {...stylex.props(formStyles.input)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ==================== PASSO 4: FOTOS & CONFIRMAÇÃO ==================== */}
                {step === 4 && (
                    <div>
                        <div {...stylex.props(formStyles.sectionHeader)}>
                            <div>
                                <div {...stylex.props(formStyles.stepTag)}>Passo 4 de 4 — Último passo!</div>
                                <h1 {...stylex.props(formStyles.title)}>Fotos dos Documentos</h1>
                                <p {...stylex.props(formStyles.subtitle)}>
                                    A operadora precisa confirmar quem está pedindo a internet. É só
                                    tocar nos botões abaixo para enviar as fotos com segurança.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setRgFrente('foto_rg_frente.jpg');
                                    setRgVerso('foto_rg_verso.jpg');
                                    setComprovante('conta_de_luz.pdf');
                                    setSelfie('selfie_rosto.jpg');
                                }}
                                {...stylex.props(formStyles.btnChip)}
                            >
                                <Zap size={15} />
                                <span>Simular todas as fotos</span>
                            </button>
                        </div>

                        <div {...stylex.props(styles.docGrid)}>
                            {[
                                {
                                    title: '1. Frente do RG ou CNH',
                                    hint: 'Foto bem legível da frente do documento',
                                    val: rgFrente,
                                    setter: setRgFrente,
                                    sample: 'foto_rg_frente.jpg',
                                },
                                {
                                    title: '2. Verso do RG ou CNH',
                                    hint: 'Lado onde aparece o número do CPF',
                                    val: rgVerso,
                                    setter: setRgVerso,
                                    sample: 'foto_rg_verso.jpg',
                                },
                                {
                                    title: '3. Comprovante de Endereço',
                                    hint: 'Conta de luz, água ou telefone (opcional)',
                                    val: comprovante,
                                    setter: setComprovante,
                                    sample: 'conta_de_luz.pdf',
                                },
                                {
                                    title: '4. Foto do seu rosto (Selfie)',
                                    hint: 'Foto simples olhando para a câmera',
                                    val: selfie,
                                    setter: setSelfie,
                                    sample: 'selfie_rosto.jpg',
                                },
                            ].map((doc) => {
                                const done = Boolean(doc.val);
                                return (
                                    <div
                                        key={doc.title}
                                        {...stylex.props(styles.docSlot, done && styles.docSlotDone)}
                                    >
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                                                <strong style={{ fontSize: '16px', color: '#0F2342' }}>
                                                    {doc.title}
                                                </strong>
                                                {done && <CheckCircle2 size={22} color="#15803D" />}
                                            </div>
                                            <div style={{ fontSize: '14px', color: '#5B708B', marginTop: '4px' }}>
                                                {doc.hint}
                                            </div>
                                        </div>

                                        {done ? (
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', background: '#FFFFFF', padding: '10px 12px', borderRadius: '8px', border: '1px solid #86EFAC' }}>
                                                <span style={{ fontSize: '14px', fontWeight: 600, color: '#15803D' }}>
                                                    ✓ {doc.val}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => doc.setter(null)}
                                                    style={{ background: 'none', border: 'none', color: '#DC2626', fontWeight: 700, cursor: 'pointer', fontSize: '13.5px' }}
                                                >
                                                    Trocar
                                                </button>
                                            </div>
                                        ) : (
                                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                <label
                                                    {...stylex.props(formStyles.btnPrimary)}
                                                    style={{ flex: 1, minHeight: '44px', padding: '8px 12px', fontSize: '14px' }}
                                                >
                                                    <Upload size={16} />
                                                    <span>Escolher Foto</span>
                                                    <input
                                                        type="file"
                                                        accept="image/*,.pdf"
                                                        style={{ display: 'none' }}
                                                        onChange={(e) => {
                                                            const f = e.target.files?.[0];
                                                            if (f) doc.setter(f.name);
                                                        }}
                                                    />
                                                </label>
                                                <button
                                                    type="button"
                                                    onClick={() => doc.setter(doc.sample)}
                                                    {...stylex.props(formStyles.btnSecondary)}
                                                    style={{ minHeight: '44px', padding: '8px 14px', fontSize: '14px' }}
                                                >
                                                    <Camera size={16} />
                                                    <span>Simular</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <label {...stylex.props(styles.checkBoxLabel)}>
                            <input
                                type="checkbox"
                                checked={aceite}
                                onChange={(e) => setAceite(e.target.checked)}
                                style={{ width: '22px', height: '22px', accentColor: '#15803D', marginTop: '2px', flexShrink: 0 }}
                            />
                            <span>
                                <strong>Sim, eu autorizo!</strong> Concordo em enviar meus dados e
                                fotos com segurança (LGPD) para o <strong>Busca.net</strong>{' '}
                                verificar se tem vaga na operadora <strong>{operator.name}</strong> e
                                pagar o bônus no PIX após a instalação.
                            </span>
                        </label>
                    </div>
                )}

                {error && <div {...stylex.props(formStyles.alertError)}>⚠️ {error}</div>}

                <div {...stylex.props(formStyles.actionsRow)}>
                    {step > 1 ? (
                        <button
                            type="button"
                            onClick={() => {
                                setError(null);
                                setStep((s) => s - 1);
                            }}
                            {...stylex.props(formStyles.btnSecondary)}
                        >
                            <ArrowLeft size={18} />
                            <span>Voltar</span>
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={onChangeOffer}
                            {...stylex.props(formStyles.btnSecondary)}
                        >
                            <ArrowLeft size={18} />
                            <span>Voltar às Ofertas</span>
                        </button>
                    )}

                    {step < 4 ? (
                        <button
                            type="button"
                            onClick={handleNext}
                            {...stylex.props(formStyles.btnPrimary)}
                        >
                            <span>Continuar para o Passo {step + 1}</span>
                            <ArrowRight size={18} />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSubmit}
                            {...stylex.props(formStyles.btnGreen)}
                        >
                            <CheckCircle2 size={20} />
                            <span>Enviar meu Cadastro Agora</span>
                        </button>
                    )}
                </div>
            </section>
        </div>
    );
}
