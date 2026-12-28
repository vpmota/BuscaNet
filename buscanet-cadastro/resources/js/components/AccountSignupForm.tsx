import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    User,
    Users,
    Wrench,
    Zap,
    KeyRound,
    Smartphone,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    ShieldCheck,
} from 'lucide-react';
import { colors, fonts } from '../styles/tokens.stylex';
import { formStyles } from '../styles/formStyles';
import { DEMO_SINGLE_IDENTITY, maskCPF, maskPhone } from '../data/mockCatalog';

export type AccountRole = 'CLIENTE' | 'INDICADOR' | 'TECNICO';
export type PixKeyType = 'CPF' | 'EMAIL' | 'TELEFONE' | 'CHAVE_ALEATORIA';

export interface AccountPrefillData {
    cpf: string;
    nome: string;
    email: string;
    telefone: string;
    tipoChavePix: PixKeyType;
    chavePix: string;
    roles: AccountRole[];
}

interface AccountSignupFormProps {
    roles: AccountRole[];
    onRolesChange: (roles: AccountRole[]) => void;
    onSingleIdentityChange: (detected: boolean) => void;
    onProceedToContract: (prefill: AccountPrefillData) => void;
}

const ROLE_CARDS: Array<{
    id: AccountRole;
    title: string;
    bonus: string;
    desc: string;
    icon: 'user' | 'users' | 'wrench';
}> = [
    {
        id: 'CLIENTE',
        title: 'Cliente',
        bonus: 'R$ 100 PIX',
        desc: 'Compare 24 operadoras, contrate com biometria segura e receba R$ 100 após instalação.',
        icon: 'user',
    },
    {
        id: 'INDICADOR',
        title: 'Indicador Parceiro',
        bonus: 'R$ 50 / venda',
        desc: 'Cadastro simplificado para indicar amigos/empresas e acompanhar bônus via PIX.',
        icon: 'users',
    },
    {
        id: 'TECNICO',
        title: 'Técnico Parceiro',
        bonus: 'R$ 100 / venda',
        desc: 'Para técnicos de operadoras indicarem clientes em campo com bonificação auditada.',
        icon: 'wrench',
    },
];

const PIX_TYPES: Array<{ id: PixKeyType; label: string }> = [
    { id: 'CPF', label: 'CPF' },
    { id: 'EMAIL', label: 'E-mail' },
    { id: 'TELEFONE', label: 'Telefone' },
    { id: 'CHAVE_ALEATORIA', label: 'Chave Aleatória' },
];

const styles = stylex.create({
    roleGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(3, minmax(0, 1fr))',
            '@media (max-width: 760px)': '1fr',
        },
        gap: '12px',
        marginBottom: '22px',
    },
    roleCard: {
        textAlign: 'left',
        paddingTop: '16px',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backgroundColor: {
            default: colors.navyInput,
            ':hover': 'rgba(8, 32, 74, 0.72)',
        },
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
    roleCardSelected: {
        borderColor: colors.cyan,
        backgroundColor: colors.cyanSoft,
    },
    roleTop: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
    },
    roleTitle: {
        fontFamily: fonts.display,
        fontSize: '13.5px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: colors.white,
    },
    roleBonus: {
        fontFamily: fonts.display,
        fontSize: '10.5px',
        fontWeight: 700,
        letterSpacing: '0.1em',
        color: colors.gold,
        backgroundColor: colors.goldSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.goldBorder,
        paddingTop: '3px',
        paddingBottom: '3px',
        paddingLeft: '7px',
        paddingRight: '7px',
    },
    roleDesc: {
        fontSize: '12px',
        color: colors.textSoft,
        fontWeight: 300,
        lineHeight: 1.45,
    },
    authToggle: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px',
        marginBottom: '14px',
    },
    authBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        paddingTop: '11px',
        paddingBottom: '11px',
        paddingLeft: '14px',
        paddingRight: '14px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        color: colors.textSoft,
        fontFamily: fonts.display,
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        cursor: 'pointer',
    },
    authBtnActive: {
        borderColor: colors.cyan,
        backgroundColor: colors.cyanSoft,
        color: colors.cyan,
    },
    checkboxRow: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        paddingTop: '14px',
        paddingBottom: '14px',
        paddingLeft: '14px',
        paddingRight: '14px',
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.line,
        marginTop: '18px',
        cursor: 'pointer',
        fontSize: '12.5px',
        color: colors.textSoft,
    },
    successBox: {
        backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(20, 200, 255, 0.2) 0%, rgba(4, 20, 48, 0.94) 65%)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        paddingTop: '28px',
        paddingBottom: '28px',
        paddingLeft: '26px',
        paddingRight: '26px',
    },
});

export function AccountSignupForm({
    roles,
    onRolesChange,
    onSingleIdentityChange,
    onProceedToContract,
}: AccountSignupFormProps) {
    const [cpf, setCpf] = useState('');
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [authType, setAuthType] = useState<'senha' | 'otp'>('senha');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [tipoChavePix, setTipoChavePix] = useState<PixKeyType>('CPF');
    const [chavePix, setChavePix] = useState('');
    const [aceiteLgpd, setAceiteLgpd] = useState(false);
    const [singleDetected, setSingleDetected] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const toggleRole = (role: AccountRole) => {
        const exists = roles.includes(role);
        if (exists && roles.length === 1) return;
        const next = exists ? roles.filter((r) => r !== role) : [...roles, role];
        onRolesChange(next);
    };

    const handleCpfChange = (raw: string) => {
        const formatted = maskCPF(raw);
        setCpf(formatted);
        const isDemo = formatted === DEMO_SINGLE_IDENTITY.cpf;
        setSingleDetected(isDemo);
        onSingleIdentityChange(isDemo);
        if (isDemo) {
            setNome(DEMO_SINGLE_IDENTITY.nome);
            setEmail(DEMO_SINGLE_IDENTITY.email);
            setTelefone(DEMO_SINGLE_IDENTITY.telefone);
            setTipoChavePix(DEMO_SINGLE_IDENTITY.tipoChavePix);
            setChavePix(DEMO_SINGLE_IDENTITY.chavePix);
        }
    };

    const fillDemoSingleIdentity = () => {
        handleCpfChange(DEMO_SINGLE_IDENTITY.cpf);
    };

    const needsPix = roles.includes('INDICADOR') || roles.includes('TECNICO');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);

        if (cpf.replace(/\D/g, '').length < 11) {
            setErrorMsg('Informe um CPF válido com 11 dígitos (ou clique em Testar CPF Único).');
            return;
        }
        if (!nome.trim() || !email.trim() || !telefone.trim()) {
            setErrorMsg('Preencha Nome Completo, E-mail e WhatsApp para continuar.');
            return;
        }
        if (authType === 'senha' && (!senha || senha !== confirmarSenha)) {
            setErrorMsg('Informe uma senha e confirme corretamente (ou escolha Login Fácil via OTP).');
            return;
        }
        if (needsPix && !chavePix.trim()) {
            setErrorMsg('Perfis Indicador ou Técnico exigem uma Chave PIX para recebimento de bônus.');
            return;
        }
        if (!aceiteLgpd) {
            setErrorMsg('É obrigatório aceitar os Termos de Uso e Política de Privacidade (LGPD).');
            return;
        }

        setSubmitted(true);
    };

    if (submitted) {
        return (
            <section {...stylex.props(formStyles.card)}>
                <div {...stylex.props(styles.successBox)}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            color: '#6EE7B7',
                            marginBottom: '10px',
                        }}
                    >
                        <CheckCircle2 size={22} />
                        <span
                            style={{
                                fontFamily: "'Space Grotesk', sans-serif",
                                fontSize: '11.5px',
                                fontWeight: 700,
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                            }}
                        >
                            IDENTIDADE ÚNICA ATIVADA • PREVIEW VISUAL
                        </span>
                    </div>

                    <h2 {...stylex.props(formStyles.title)}>
                        {singleDetected
                            ? 'Perfis Atualizados no CPF Existente!'
                            : 'Conta Busca.net Criada com Sucesso!'}
                    </h2>
                    <p {...stylex.props(formStyles.subtitle)} style={{ marginBottom: '20px' }}>
                        <strong>{nome}</strong> ({cpf}) agora possui acesso unificado com os perfis{' '}
                        <strong style={{ color: '#14C8FF' }}>{roles.join(' + ')}</strong>. Seus dados
                        básicos já podem ser reaproveitados diretamente na Ficha de Contratação.
                    </p>

                    <div {...stylex.props(formStyles.grid2)} style={{ marginBottom: '22px' }}>
                        <div
                            style={{
                                background: 'rgba(2, 11, 28, 0.78)',
                                border: '1px solid rgba(182, 201, 228, 0.16)',
                                padding: '14px',
                            }}
                        >
                            <div {...stylex.props(formStyles.label)}>Acesso Configurado</div>
                            <div style={{ marginTop: '4px', fontSize: '13.5px', color: '#FFFFFF' }}>
                                {authType === 'otp'
                                    ? 'Login Fácil via Código OTP (WhatsApp / E-mail)'
                                    : `E-mail (${email}) + Senha Criptografada`}
                            </div>
                        </div>
                        <div
                            style={{
                                background: 'rgba(2, 11, 28, 0.78)',
                                border: '1px solid rgba(182, 201, 228, 0.16)',
                                padding: '14px',
                            }}
                        >
                            <div {...stylex.props(formStyles.label)}>Chave PIX de Bonificação</div>
                            <div style={{ marginTop: '4px', fontSize: '13.5px', color: '#FFD426' }}>
                                {chavePix
                                    ? `${tipoChavePix}: ${chavePix}`
                                    : 'Configurável no momento da contratação'}
                            </div>
                        </div>
                    </div>

                    <div {...stylex.props(formStyles.actionsRow)}>
                        <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            {...stylex.props(formStyles.btn, formStyles.btnGhost)}
                        >
                            Editar Dados do Cadastro
                        </button>
                        <button
                            type="button"
                            onClick={() =>
                                onProceedToContract({
                                    cpf,
                                    nome,
                                    email,
                                    telefone,
                                    tipoChavePix,
                                    chavePix,
                                    roles,
                                })
                            }
                            {...stylex.props(formStyles.btn, formStyles.btnGold)}
                        >
                            <span>Ir para Ficha de Contratação</span>
                            <ArrowRight size={15} />
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <form onSubmit={handleSubmit} {...stylex.props(formStyles.card)} noValidate>
            <div {...stylex.props(formStyles.sectionHeader)}>
                <div>
                    <div {...stylex.props(formStyles.kicker)}>
                        <span {...stylex.props(formStyles.kickerLine)} />
                        <span>RBAC • Single Identity por CPF</span>
                    </div>
                    <h1 {...stylex.props(formStyles.title)}>Criar Conta Unificada Busca.net</h1>
                    <p {...stylex.props(formStyles.subtitle)}>
                        Escolha um ou mais perfis no mesmo CPF. Você pode começar como Indicador e
                        contratar internet depois sem preencher tudo novamente.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={fillDemoSingleIdentity}
                    {...stylex.props(formStyles.btnChip)}
                >
                    <Zap size={12} />
                    <span>Testar CPF Único (111.222.333-44)</span>
                </button>
            </div>

            {/* 1. Seleção de Perfil RBAC */}
            <div {...stylex.props(formStyles.subHeading)} style={{ marginTop: 0 }}>
                <span>01 / Selecione seus Perfis (Multi-perfil permitido)</span>
                <span style={{ color: '#7C96BA', fontSize: '10px' }}>ATIVO: {roles.join(' + ')}</span>
            </div>

            <div {...stylex.props(styles.roleGrid)}>
                {ROLE_CARDS.map((card) => {
                    const selected = roles.includes(card.id);
                    return (
                        <button
                            key={card.id}
                            type="button"
                            onClick={() => toggleRole(card.id)}
                            {...stylex.props(styles.roleCard, selected && styles.roleCardSelected)}
                        >
                            <div>
                                <div {...stylex.props(styles.roleTop)}>
                                    <span style={{ color: selected ? '#14C8FF' : '#7C96BA' }}>
                                        {card.icon === 'user' && <User size={18} />}
                                        {card.icon === 'users' && <Users size={18} />}
                                        {card.icon === 'wrench' && <Wrench size={18} />}
                                    </span>
                                    <span {...stylex.props(styles.roleBonus)}>{card.bonus}</span>
                                </div>
                                <div {...stylex.props(styles.roleTitle)} style={{ marginTop: '10px' }}>
                                    {card.title}
                                </div>
                                <div {...stylex.props(styles.roleDesc)} style={{ marginTop: '5px' }}>
                                    {card.desc}
                                </div>
                            </div>
                            <div
                                style={{
                                    fontSize: '10.5px',
                                    fontWeight: 700,
                                    letterSpacing: '0.14em',
                                    textTransform: 'uppercase',
                                    color: selected ? '#14C8FF' : '#7C96BA',
                                }}
                            >
                                {selected ? '✓ Perfil Selecionado' : '+ Ativar Perfil'}
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* 2. Identidade Única & Contato */}
            <div {...stylex.props(formStyles.subHeading)}>
                <span>02 / Dados de Identidade Única &amp; Contato</span>
            </div>

            <div {...stylex.props(formStyles.grid2)}>
                <div {...stylex.props(formStyles.field)}>
                    <div {...stylex.props(formStyles.labelRow)}>
                        <label htmlFor="acc-cpf" {...stylex.props(formStyles.label)}>
                            CPF (Chave Única)
                            <span {...stylex.props(formStyles.required)}>*</span>
                        </label>
                    </div>
                    <input
                        id="acc-cpf"
                        value={cpf}
                        onChange={(e) => handleCpfChange(e.target.value)}
                        placeholder="000.000.000-00"
                        {...stylex.props(formStyles.input)}
                    />
                </div>

                <div {...stylex.props(formStyles.field)}>
                    <label htmlFor="acc-nome" {...stylex.props(formStyles.label)}>
                        Nome Completo
                        <span {...stylex.props(formStyles.required)}>*</span>
                    </label>
                    <input
                        id="acc-nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Seu nome completo"
                        {...stylex.props(formStyles.input)}
                    />
                </div>

                <div {...stylex.props(formStyles.field)}>
                    <label htmlFor="acc-email" {...stylex.props(formStyles.label)}>
                        E-mail Principal
                        <span {...stylex.props(formStyles.required)}>*</span>
                    </label>
                    <input
                        id="acc-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@email.com"
                        {...stylex.props(formStyles.input)}
                    />
                </div>

                <div {...stylex.props(formStyles.field)}>
                    <label htmlFor="acc-tel" {...stylex.props(formStyles.label)}>
                        WhatsApp / Celular
                        <span {...stylex.props(formStyles.required)}>*</span>
                    </label>
                    <input
                        id="acc-tel"
                        value={telefone}
                        onChange={(e) => setTelefone(maskPhone(e.target.value))}
                        placeholder="(00) 99999-0000"
                        {...stylex.props(formStyles.input)}
                    />
                </div>
            </div>

            {singleDetected && (
                <div {...stylex.props(formStyles.alertCyan)}>
                    <ShieldCheck size={16} color="#14C8FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                        <strong>Identidade Única (Single Identity) detectada:</strong> CPF já ativo
                        como <strong>INDICADOR</strong> ({DEMO_SINGLE_IDENTITY.nome}). Dados básicos
                        reaproveitados automaticamente sem duplicar cadastro!
                    </div>
                </div>
            )}

            {/* 3. Credenciais de Acesso */}
            <div {...stylex.props(formStyles.subHeading)}>
                <span>03 / Credenciais de Acesso</span>
            </div>

            <div {...stylex.props(styles.authToggle)}>
                <button
                    type="button"
                    onClick={() => setAuthType('senha')}
                    {...stylex.props(styles.authBtn, authType === 'senha' && styles.authBtnActive)}
                >
                    <KeyRound size={14} />
                    <span>E-mail / CPF + Senha</span>
                </button>
                <button
                    type="button"
                    onClick={() => setAuthType('otp')}
                    {...stylex.props(styles.authBtn, authType === 'otp' && styles.authBtnActive)}
                >
                    <Smartphone size={14} />
                    <span>Login Fácil (Código OTP)</span>
                </button>
            </div>

            {authType === 'senha' ? (
                <div {...stylex.props(formStyles.grid2)}>
                    <div {...stylex.props(formStyles.field)}>
                        <label htmlFor="acc-pass" {...stylex.props(formStyles.label)}>
                            Criar Senha
                            <span {...stylex.props(formStyles.required)}>*</span>
                        </label>
                        <input
                            id="acc-pass"
                            type="password"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder="Mínimo 8 caracteres"
                            {...stylex.props(formStyles.input)}
                        />
                    </div>
                    <div {...stylex.props(formStyles.field)}>
                        <label htmlFor="acc-pass2" {...stylex.props(formStyles.label)}>
                            Confirmar Senha
                            <span {...stylex.props(formStyles.required)}>*</span>
                        </label>
                        <input
                            id="acc-pass2"
                            type="password"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            placeholder="Repita a senha"
                            {...stylex.props(formStyles.input)}
                        />
                    </div>
                </div>
            ) : (
                <div {...stylex.props(formStyles.alertCyan)}>
                    <Smartphone size={16} color="#14C8FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                        <strong>Modo Login Fácil ativado:</strong> Ao entrar no portal ou aplicativo,
                        enviaremos um código temporário (OTP) de 6 dígitos no seu WhatsApp ou E-mail.
                    </div>
                </div>
            )}

            {/* 4. Chave PIX para Bônus / Cashback */}
            <div {...stylex.props(formStyles.subHeading)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                    <Sparkles size={14} color="#FFD426" />
                    04 / Chave PIX para Bonificação {needsPix ? '(Obrigatória)' : '(Opcional)'}
                </span>
                {cpf.length === 14 && (
                    <button
                        type="button"
                        onClick={() => {
                            setTipoChavePix('CPF');
                            setChavePix(cpf);
                        }}
                        {...stylex.props(formStyles.btnChip)}
                    >
                        Usar meu CPF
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

            <div {...stylex.props(formStyles.field)}>
                <label htmlFor="acc-pix" {...stylex.props(formStyles.label)}>
                    Chave PIX ({tipoChavePix})
                    {needsPix && <span {...stylex.props(formStyles.required)}>*</span>}
                </label>
                <input
                    id="acc-pix"
                    value={chavePix}
                    onChange={(e) => setChavePix(e.target.value)}
                    placeholder={
                        tipoChavePix === 'CPF'
                            ? '000.000.000-00'
                            : tipoChavePix === 'EMAIL'
                              ? 'seu.pix@email.com'
                              : tipoChavePix === 'TELEFONE'
                                ? '(00) 99999-0000'
                                : 'Cole sua chave aleatória EVP'
                    }
                    {...stylex.props(formStyles.input)}
                />
                <span {...stylex.props(formStyles.helperText)}>
                    O bônus PIX é liquidado após confirmação física da instalação e período de
                    carência de 7 dias, com comprovante bancário auditado.
                </span>
            </div>

            {/* LGPD */}
            <label {...stylex.props(styles.checkboxRow)}>
                <input
                    type="checkbox"
                    checked={aceiteLgpd}
                    onChange={(e) => setAceiteLgpd(e.target.checked)}
                    style={{ accentColor: '#14C8FF', marginTop: '3px', width: '16px', height: '16px' }}
                />
                <span>
                    Li e aceito os <strong style={{ color: '#FFFFFF' }}>Termos de Uso</strong> e a{' '}
                    <strong style={{ color: '#FFFFFF' }}>Política de Privacidade (LGPD)</strong> do
                    Busca.net, autorizando o uso seguro dos meus dados para identificação única por
                    CPF e bonificação via PIX.
                </span>
            </label>

            {errorMsg && <div {...stylex.props(formStyles.alertError)}>{errorMsg}</div>}

            <div {...stylex.props(formStyles.actionsRow)}>
                <button
                    type="button"
                    onClick={() =>
                        onProceedToContract({
                            cpf,
                            nome,
                            email,
                            telefone,
                            tipoChavePix,
                            chavePix,
                            roles,
                        })
                    }
                    {...stylex.props(formStyles.btn, formStyles.btnGhost)}
                >
                    Ir Direto para Ficha Completa →
                </button>
                <button type="submit" {...stylex.props(formStyles.btn, formStyles.btnGold)}>
                    <span>Concluir Cadastro Unificado</span>
                    <ArrowRight size={15} />
                </button>
            </div>
        </form>
    );
}
