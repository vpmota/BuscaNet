import { useCallback, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { colors, fonts } from './styles/tokens.stylex';
import { FiberBackdrop } from './components/FiberBackdrop';
import { Navbar, type CadastroMode } from './components/Navbar';
import { SidebarTelemetry, type StepItem } from './components/SidebarTelemetry';
import {
    AccountSignupForm,
    type AccountPrefillData,
    type AccountRole,
} from './components/AccountSignupForm';
import { ContractWizard } from './components/ContractWizard';
import { LogoMark } from './components/LogoMark';

const ACCOUNT_STEPS: StepItem[] = [
    { id: 1, code: 'MOD 01', title: 'Perfis RBAC', subtitle: 'Cliente, Indicador ou Técnico' },
    { id: 2, code: 'MOD 02', title: 'Identidade Única', subtitle: 'CPF, Contato e Senha / OTP' },
    { id: 3, code: 'MOD 03', title: 'Carteira PIX', subtitle: 'Chave de bônus e aceite LGPD' },
];

const CONTRACT_STEPS: StepItem[] = [
    { id: 1, code: 'ETAPA 01', title: 'Operadora & Plano', subtitle: '24 operadoras + origem (?ref=)' },
    { id: 2, code: 'ETAPA 02', title: 'Dados Pessoais', subtitle: 'Ficha GIGA+ e Single Identity' },
    { id: 3, code: 'ETAPA 03', title: 'Endereço & Fatura', subtitle: 'CEP, condomínio e vencimento' },
    { id: 4, code: 'ETAPA 04', title: 'Docs & Biometria', subtitle: 'RG/CNH frente, verso e selfie' },
    { id: 5, code: 'ETAPA 05', title: 'PIX & Protocolo', subtitle: 'Cashback R$ 100 e Termo LGPD' },
];

const styles = stylex.create({
    shell: {
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
    },
    main: {
        flex: 1,
        width: '100%',
        maxWidth: '1360px',
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingTop: 'clamp(24px, 3.5vw, 40px)',
        paddingBottom: '56px',
        paddingLeft: 'clamp(16px, 4vw, 40px)',
        paddingRight: 'clamp(16px, 4vw, 40px)',
    },
    layoutGrid: {
        display: 'grid',
        gridTemplateColumns: {
            default: '345px minmax(0, 1fr)',
            '@media (max-width: 1024px)': '1fr',
        },
        gap: '24px',
        alignItems: 'start',
    },
    footer: {
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: colors.line,
        backgroundColor: 'rgba(2, 11, 28, 0.92)',
        paddingTop: '24px',
        paddingBottom: '24px',
        paddingLeft: 'clamp(16px, 4vw, 48px)',
        paddingRight: 'clamp(16px, 4vw, 48px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '14px',
        fontFamily: fonts.display,
        fontSize: '11px',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: colors.muted,
    },
});

export function App() {
    const [mode, setMode] = useState<CadastroMode>('conta');
    const [wizardStep, setWizardStep] = useState(1);
    const [roles, setRoles] = useState<AccountRole[]>(['CLIENTE']);
    const [prefill, setPrefill] = useState<AccountPrefillData | null>(null);
    const [singleIdentityDetected, setSingleIdentityDetected] = useState(false);
    const [planSummary, setPlanSummary] = useState({
        operatorName: 'Giga+ Fibra (Alloha)',
        planName: 'Giga+ Fibra 600 Mega',
        planPrice: 'R$ 99,90/mês',
        planSpeed: '600 Mbps',
    });

    const handleSelectionSummaryChange = useCallback(
        (summary: {
            operatorName: string;
            planName: string;
            planPrice: string;
            planSpeed: string;
        }) => {
            setPlanSummary(summary);
        },
        [],
    );

    const handleProceedToContract = (data: AccountPrefillData) => {
        setPrefill(data);
        setMode('contratacao');
        setWizardStep(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleModeChange = (nextMode: CadastroMode) => {
        setMode(nextMode);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <FiberBackdrop />
            <div id="topo" {...stylex.props(styles.shell)}>
                <Navbar mode={mode} onModeChange={handleModeChange} />

                <main {...stylex.props(styles.main)}>
                    <div {...stylex.props(styles.layoutGrid)}>
                        <SidebarTelemetry
                            mode={mode}
                            currentStep={mode === 'contratacao' ? wizardStep : 1}
                            steps={mode === 'contratacao' ? CONTRACT_STEPS : ACCOUNT_STEPS}
                            onStepClick={
                                mode === 'contratacao'
                                    ? (stepId) => setWizardStep(stepId)
                                    : undefined
                            }
                            selectedOperatorName={planSummary.operatorName}
                            selectedPlanName={planSummary.planName}
                            selectedPlanPrice={planSummary.planPrice}
                            selectedPlanSpeed={planSummary.planSpeed}
                            selectedRoles={roles}
                            singleIdentityDetected={singleIdentityDetected}
                        />

                        <div>
                            {mode === 'conta' ? (
                                <AccountSignupForm
                                    roles={roles}
                                    onRolesChange={setRoles}
                                    onSingleIdentityChange={setSingleIdentityDetected}
                                    onProceedToContract={handleProceedToContract}
                                />
                            ) : (
                                <ContractWizard
                                    step={wizardStep}
                                    onStepChange={setWizardStep}
                                    prefill={prefill}
                                    onSelectionSummaryChange={handleSelectionSummaryChange}
                                    onSingleIdentityChange={setSingleIdentityDetected}
                                    onGoToAccount={() => handleModeChange('conta')}
                                />
                            )}
                        </div>
                    </div>
                </main>

                <footer {...stylex.props(styles.footer)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <LogoMark />
                        <span>© 2026 • Plataforma Unificada de Conectividade</span>
                    </div>
                    <div>Laravel + React/TypeScript + StyleX • Interface Gráfica (Sem Backend)</div>
                </footer>
            </div>
        </>
    );
}
