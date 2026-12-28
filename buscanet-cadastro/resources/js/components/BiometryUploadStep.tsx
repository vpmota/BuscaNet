import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
    Camera,
    CheckCircle2,
    FileText,
    IdCard,
    ScanFace,
    ShieldCheck,
    Upload,
    Trash2,
} from 'lucide-react';
import { colors, fonts, radii } from '../styles/tokens.stylex';

export interface BiometryState {
    rgFrente: string | null;
    rgVerso: string | null;
    comprovanteResidencia: string | null;
    selfieBiometria: string | null;
}

interface BiometryUploadStepProps {
    value: BiometryState;
    onChange: (next: BiometryState) => void;
}

const styles = stylex.create({
    grid: {
        display: 'grid',
        gridTemplateColumns: {
            default: 'repeat(2, minmax(0, 1fr))',
            '@media (max-width: 720px)': '1fr',
        },
        gap: '16px',
    },
    slot: {
        backgroundColor: colors.navyInput,
        borderWidth: '1px',
        borderStyle: 'dashed',
        borderColor: colors.cyanBorder,
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '18px',
        paddingRight: '18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
        transition: 'all 0.22s ease',
    },
    slotDone: {
        borderStyle: 'solid',
        borderColor: colors.green,
        backgroundColor: 'rgba(16, 185, 129, 0.08)',
    },
    slotHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
    },
    slotIconWrap: {
        width: '38px',
        height: '38px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.cyanSoft,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        color: colors.cyan,
    },
    slotIconDone: {
        backgroundColor: colors.greenSoft,
        borderColor: colors.green,
        color: colors.greenText,
    },
    slotTitle: {
        fontFamily: fonts.display,
        fontSize: '13px',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: colors.white,
    },
    slotSub: {
        fontSize: '12px',
        color: colors.muted,
        marginTop: '3px',
    },
    fileBadge: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        paddingTop: '8px',
        paddingBottom: '8px',
        paddingLeft: '10px',
        paddingRight: '10px',
        backgroundColor: 'rgba(2, 11, 28, 0.8)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(16, 185, 129, 0.35)',
        fontSize: '12px',
        color: colors.greenText,
    },
    slotActions: {
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
    },
    actionBtn: {
        flex: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        paddingTop: '9px',
        paddingBottom: '9px',
        paddingLeft: '12px',
        paddingRight: '12px',
        backgroundColor: {
            default: 'rgba(20, 200, 255, 0.1)',
            ':hover': 'rgba(20, 200, 255, 0.22)',
        },
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        color: colors.cyan,
        fontFamily: fonts.display,
        fontSize: '10.5px',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        textDecoration: 'none',
    },
    actionBtnGold: {
        backgroundColor: {
            default: colors.goldSoft,
            ':hover': 'rgba(255, 212, 38, 0.26)',
        },
        borderColor: colors.goldBorder,
        color: colors.gold,
    },
    hudBox: {
        marginTop: '18px',
        backgroundColor: 'rgba(2, 11, 28, 0.88)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: colors.cyanBorder,
        paddingTop: '22px',
        paddingBottom: '22px',
        paddingLeft: '22px',
        paddingRight: '22px',
        display: 'grid',
        gridTemplateColumns: {
            default: '160px 1fr',
            '@media (max-width: 640px)': '1fr',
        },
        gap: '22px',
        alignItems: 'center',
    },
    hudFrame: {
        width: '150px',
        height: '150px',
        marginLeft: 'auto',
        marginRight: 'auto',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: '1.5px',
        borderStyle: 'dashed',
        borderColor: colors.cyan,
        borderRadius: radii.md,
        backgroundImage:
            'radial-gradient(circle at center, rgba(20, 200, 255, 0.16) 0%, rgba(2, 11, 28, 0.9) 70%)',
    },
    hudFrameDone: {
        borderStyle: 'solid',
        borderColor: colors.green,
        backgroundImage:
            'radial-gradient(circle at center, rgba(16, 185, 129, 0.22) 0%, rgba(2, 11, 28, 0.9) 70%)',
    },
    removeBtn: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        color: colors.muted,
        cursor: 'pointer',
        paddingTop: '2px',
        paddingBottom: '2px',
        paddingLeft: '4px',
        paddingRight: '4px',
    },
    progressTrack: {
        width: '100%',
        height: '5px',
        backgroundColor: 'rgba(182, 201, 228, 0.15)',
        marginTop: '10px',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundImage: 'linear-gradient(90deg, #14C8FF, #10B981)',
        transition: 'width 0.35s ease',
    },
});

export function BiometryUploadStep({ value, onChange }: BiometryUploadStepProps) {
    const [scanning, setScanning] = useState(false);

    const handleFileSelect = (key: keyof BiometryState, file: File | undefined) => {
        if (!file) return;
        onChange({ ...value, [key]: `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)` });
    };

    const simulateScan = () => {
        setScanning(true);
        setTimeout(() => {
            setScanning(false);
            onChange({
                ...value,
                selfieBiometria: 'selfie_liveness_verificada_2026.jpg (HUD OK • 98,4%)',
            });
        }, 700);
    };

    const simulateAll = () => {
        onChange({
            rgFrente: 'rg_cnh_frente_nitida.jpg (420 KB)',
            rgVerso: 'rg_cnh_verso_cpf.jpg (395 KB)',
            comprovanteResidencia: 'conta_energia_atual.pdf (610 KB)',
            selfieBiometria: 'selfie_liveness_verificada_2026.jpg (HUD OK • 98,4%)',
        });
    };

    const completedCount = [
        value.rgFrente,
        value.rgVerso,
        value.comprovanteResidencia,
        value.selfieBiometria,
    ].filter(Boolean).length;

    const docItems: Array<{
        key: 'rgFrente' | 'rgVerso' | 'comprovanteResidencia';
        title: string;
        subtitle: string;
        sampleName: string;
        icon: 'id' | 'doc';
    }> = [
        {
            key: 'rgFrente',
            title: 'RG ou CNH — Frente',
            subtitle: 'JPG, PNG ou PDF (até 8MB). Foto nítida e sem reflexo.',
            sampleName: 'rg_cnh_frente_nitida.jpg (420 KB)',
            icon: 'id',
        },
        {
            key: 'rgVerso',
            title: 'RG ou CNH — Verso',
            subtitle: 'CPF e filiação visíveis para conferência no balcão.',
            sampleName: 'rg_cnh_verso_cpf.jpg (395 KB)',
            icon: 'id',
        },
        {
            key: 'comprovanteResidencia',
            title: 'Comprovante de Residência',
            subtitle: 'Conta de luz, água ou fatura recente (PDF ou foto).',
            sampleName: 'comprovante_residencia.pdf (610 KB)',
            icon: 'doc',
        },
    ];

    return (
        <div>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '16px',
                }}
            >
                <div style={{ fontSize: '12.5px', color: '#B6C9E4' }}>
                    Progresso documental:{' '}
                    <strong style={{ color: completedCount === 4 ? '#6EE7B7' : '#14C8FF' }}>
                        {completedCount} de 4 itens validados
                    </strong>
                </div>
                <button
                    type="button"
                    onClick={simulateAll}
                    {...stylex.props(styles.actionBtn, styles.actionBtnGold)}
                    style={{ flex: '0 0 auto' }}
                >
                    <ShieldCheck size={14} />
                    <span>Simular Todos os Anexos</span>
                </button>
            </div>

            <div {...stylex.props(styles.grid)}>
                {docItems.map((item) => {
                    const currentFile = value[item.key];
                    const isDone = Boolean(currentFile);
                    return (
                        <div key={item.key} {...stylex.props(styles.slot, isDone && styles.slotDone)}>
                            <div>
                                <div {...stylex.props(styles.slotHeader)}>
                                    <div
                                        {...stylex.props(
                                            styles.slotIconWrap,
                                            isDone && styles.slotIconDone,
                                        )}
                                    >
                                        {isDone ? (
                                            <CheckCircle2 size={20} />
                                        ) : item.icon === 'id' ? (
                                            <IdCard size={20} />
                                        ) : (
                                            <FileText size={20} />
                                        )}
                                    </div>
                                    <span
                                        style={{
                                            fontSize: '10px',
                                            letterSpacing: '0.14em',
                                            textTransform: 'uppercase',
                                            fontWeight: 700,
                                            color: isDone ? '#6EE7B7' : '#7C96BA',
                                        }}
                                    >
                                        {isDone ? 'ANEXADO' : 'OBRIGATÓRIO'}
                                    </span>
                                </div>
                                <div style={{ marginTop: '12px' }}>
                                    <div {...stylex.props(styles.slotTitle)}>{item.title}</div>
                                    <div {...stylex.props(styles.slotSub)}>{item.subtitle}</div>
                                </div>
                            </div>

                            {currentFile ? (
                                <div {...stylex.props(styles.fileBadge)}>
                                    <span
                                        style={{
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        ✓ {currentFile}
                                    </span>
                                    <button
                                        type="button"
                                        title="Remover arquivo"
                                        onClick={() => onChange({ ...value, [item.key]: null })}
                                        {...stylex.props(styles.removeBtn)}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ) : (
                                <div {...stylex.props(styles.slotActions)}>
                                    <label {...stylex.props(styles.actionBtn)}>
                                        <Upload size={13} />
                                        <span>Enviar Arquivo</span>
                                        <input
                                            type="file"
                                            accept="image/*,.pdf"
                                            style={{ display: 'none' }}
                                            onChange={(e) =>
                                                handleFileSelect(item.key, e.target.files?.[0])
                                            }
                                        />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onChange({ ...value, [item.key]: item.sampleName })
                                        }
                                        {...stylex.props(styles.actionBtn, styles.actionBtnGold)}
                                    >
                                        <Camera size={13} />
                                        <span>Simular</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Bloco HUD de Selfie Biométrica */}
            <div {...stylex.props(styles.hudBox)}>
                <div
                    {...stylex.props(
                        styles.hudFrame,
                        Boolean(value.selfieBiometria) && styles.hudFrameDone,
                    )}
                >
                    <ScanFace
                        size={52}
                        color={value.selfieBiometria ? '#10B981' : '#14C8FF'}
                        strokeWidth={1.5}
                    />
                    <span
                        style={{
                            marginTop: '8px',
                            fontSize: '10px',
                            letterSpacing: '0.16em',
                            textTransform: 'uppercase',
                            color: value.selfieBiometria ? '#6EE7B7' : '#14C8FF',
                            fontWeight: 700,
                        }}
                    >
                        {scanning
                            ? 'ESCANEANDO...'
                            : value.selfieBiometria
                              ? 'MATCH OK'
                              : 'HUD BIOMETRIA'}
                    </span>
                </div>

                <div>
                    <div {...stylex.props(styles.slotTitle)}>
                        Selfie Biométrica Facial (Prova de Vida • LGPD)
                    </div>
                    <p
                        style={{
                            fontSize: '13px',
                            color: '#B6C9E4',
                            marginTop: '6px',
                            marginBottom: '12px',
                        }}
                    >
                        Enquadre o rosto em ambiente iluminado, sem boné ou óculos escuros. A imagem
                        é conferida lado a lado na mesa de balcão com o documento enviado.
                    </p>

                    {value.selfieBiometria ? (
                        <div {...stylex.props(styles.fileBadge)}>
                            <span>✓ {value.selfieBiometria}</span>
                            <button
                                type="button"
                                onClick={() => onChange({ ...value, selfieBiometria: null })}
                                {...stylex.props(styles.removeBtn)}
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ) : (
                        <div {...stylex.props(styles.slotActions)}>
                            <button
                                type="button"
                                onClick={simulateScan}
                                disabled={scanning}
                                {...stylex.props(styles.actionBtn, styles.actionBtnGold)}
                            >
                                <Camera size={14} />
                                <span>
                                    {scanning
                                        ? 'Validando Enquadramento...'
                                        : 'Iniciar Captura Biométrica (HUD)'}
                                </span>
                            </button>
                            <label {...stylex.props(styles.actionBtn)}>
                                <Upload size={14} />
                                <span>Carregar Selfie</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    capture="user"
                                    style={{ display: 'none' }}
                                    onChange={(e) =>
                                        handleFileSelect('selfieBiometria', e.target.files?.[0])
                                    }
                                />
                            </label>
                        </div>
                    )}

                    <div {...stylex.props(styles.progressTrack)}>
                        <div
                            {...stylex.props(styles.progressFill)}
                            style={{ width: `${(completedCount / 4) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
