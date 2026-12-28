-- ============================================================================
-- SISTEMA BUSCA.NET — SCRIPT DDL COMPLETO (MYSQL 8.0+ / 8.4 LTS)
-- 10 Tabelas (inclui categorias de operadoras e módulo de notícias)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS buscanet
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE buscanet;

-- 1. USUARIOS (Identidade Única por CPF)
CREATE TABLE usuarios (
    id              CHAR(36)     NOT NULL DEFAULT (UUID()),
    cpf             VARCHAR(14)  NOT NULL COMMENT 'Formato: 000.000.000-00',
    nome_completo   VARCHAR(150) NOT NULL,
    email           VARCHAR(150) NOT NULL,
    telefone        VARCHAR(20)  NOT NULL,
    senha_hash      VARCHAR(255) NOT NULL,
    ativo           BOOLEAN      NOT NULL DEFAULT TRUE,
    data_cadastro   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_usuarios_cpf (cpf),
    UNIQUE KEY uq_usuarios_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. USUARIOS_PERFIS (RBAC Multi-perfil)
CREATE TABLE usuarios_perfis (
    id              CHAR(36)    NOT NULL DEFAULT (UUID()),
    usuario_id      CHAR(36)    NOT NULL,
    perfil          VARCHAR(20) NOT NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_usuario_perfil (usuario_id, perfil),
    CONSTRAINT fk_perfis_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT chk_perfil_tipo CHECK (perfil IN ('CLIENTE', 'INDICADOR', 'BALCAO', 'FINANCEIRO', 'ADMIN'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. DADOS_INDICADOR (Relação 1:0..1)
CREATE TABLE dados_indicador (
    id               CHAR(36)     NOT NULL DEFAULT (UUID()),
    usuario_id       CHAR(36)     NOT NULL,
    tipo_chave_pix   VARCHAR(20)  NOT NULL,
    chave_pix        VARCHAR(100) NOT NULL,
    data_atualizacao DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_dados_indicador_usuario (usuario_id),
    CONSTRAINT fk_dados_indicador_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT chk_indicador_tipo_pix CHECK (tipo_chave_pix IN ('CPF', 'EMAIL', 'TELEFONE', 'CHAVE_ALEATORIA'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. OPERADORAS (4 Categorias: NACIONAL, REGIONAL, MVNO, SATELITE)
CREATE TABLE operadoras (
    id              CHAR(36)     NOT NULL DEFAULT (UUID()),
    nome            VARCHAR(100) NOT NULL,
    categoria       VARCHAR(20)  NOT NULL DEFAULT 'NACIONAL',
    tecnologia      VARCHAR(80)  NULL,
    descricao       TEXT         NULL,
    logo_url        VARCHAR(255) NULL,
    ativo           BOOLEAN      NOT NULL DEFAULT TRUE,
    data_criacao    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_operadoras_nome (nome),
    INDEX idx_operadoras_categoria (categoria, ativo),
    CONSTRAINT chk_operadora_categoria CHECK (categoria IN ('NACIONAL', 'REGIONAL', 'MVNO', 'SATELITE'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. PLANOS_INTERNET
CREATE TABLE planos_internet (
    id               CHAR(36)       NOT NULL DEFAULT (UUID()),
    operadora_id     CHAR(36)       NOT NULL,
    nome_plano       VARCHAR(100)   NOT NULL,
    velocidade_mbps  INT            NOT NULL,
    valor_mensal     DECIMAL(10, 2) NOT NULL,
    descricao        TEXT           NULL,
    ativo            BOOLEAN        NOT NULL DEFAULT TRUE,

    PRIMARY KEY (id),
    INDEX idx_planos_operadora_ativo (operadora_id, ativo),
    CONSTRAINT fk_planos_operadora FOREIGN KEY (operadora_id) REFERENCES operadoras(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_plano_velocidade CHECK (velocidade_mbps > 0),
    CONSTRAINT chk_plano_valor CHECK (valor_mensal > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. CAMPANHAS_BANNERS
CREATE TABLE campanhas_banners (
    id                  CHAR(36)     NOT NULL DEFAULT (UUID()),
    operadora_id        CHAR(36)     NOT NULL,
    plano_id            CHAR(36)     NULL,
    titulo              VARCHAR(120) NOT NULL,
    url_imagem_desktop  VARCHAR(255) NOT NULL,
    url_imagem_mobile   VARCHAR(255) NOT NULL,
    url_destino         VARCHAR(255) NULL,
    data_inicio         DATETIME     NOT NULL,
    data_fim            DATETIME     NOT NULL,
    ordem_exibicao      INT          NOT NULL DEFAULT 0,
    ativo               BOOLEAN      NOT NULL DEFAULT TRUE,

    PRIMARY KEY (id),
    INDEX idx_banners_vigentes (ativo, data_inicio, data_fim, ordem_exibicao),
    CONSTRAINT fk_banners_operadora FOREIGN KEY (operadora_id) REFERENCES operadoras(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_banners_plano FOREIGN KEY (plano_id) REFERENCES planos_internet(id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT chk_banner_periodo CHECK (data_fim > data_inicio)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. PEDIDOS_INSTALACAO
CREATE TABLE pedidos_instalacao (
    id                           CHAR(36)     NOT NULL DEFAULT (UUID()),
    codigo_protocolo_buscanet    VARCHAR(20)  NOT NULL,
    cliente_id                   CHAR(36)     NOT NULL,
    indicador_id                 CHAR(36)     NULL,
    plano_id                     CHAR(36)     NOT NULL,
    status                       VARCHAR(30)  NOT NULL DEFAULT 'PENDENTE_ANALISE',
    protocolo_operadora          VARCHAR(60)  NULL,
    logradouro                   VARCHAR(255) NOT NULL,
    numero                       VARCHAR(20)  NOT NULL,
    complemento                  VARCHAR(50)  NULL,
    bairro                       VARCHAR(80)  NOT NULL,
    cidade                       VARCHAR(80)  NOT NULL,
    uf                           CHAR(2)      NOT NULL,
    cep                          VARCHAR(9)   NOT NULL,
    data_solicitacao             DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_aprovacao_balcao        DATETIME     NULL,
    data_confirmacao_instalacao  DATETIME     NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_pedidos_protocolo (codigo_protocolo_buscanet),
    INDEX idx_pedidos_fila_balcao (status, data_solicitacao ASC),
    INDEX idx_pedidos_cliente (cliente_id, data_solicitacao DESC),
    INDEX idx_pedidos_indicador (indicador_id, data_solicitacao DESC),
    CONSTRAINT fk_pedidos_cliente FOREIGN KEY (cliente_id) REFERENCES usuarios(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_pedidos_indicador FOREIGN KEY (indicador_id) REFERENCES usuarios(id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_pedidos_plano FOREIGN KEY (plano_id) REFERENCES planos_internet(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_pedidos_status CHECK (status IN (
        'PENDENTE_ANALISE', 'DOCUMENTOS_REPROVADOS', 'APROVADO_BALCAO',
        'ENVIADO_OPERADORA', 'AGUARDANDO_INSTALACAO', 'INSTALACAO_CONFIRMADA',
        'BONUS_SOLICITADO', 'PAGO_CONCLUIDO'
    ))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. DOCUMENTACOES_BIOMETRIA (Relação 1:1)
CREATE TABLE documentacoes_biometria (
    id                       CHAR(36)     NOT NULL DEFAULT (UUID()),
    pedido_id                CHAR(36)     NOT NULL,
    url_foto_frente_doc      VARCHAR(255) NOT NULL,
    url_foto_verso_doc       VARCHAR(255) NOT NULL,
    url_selfie_biometria     VARCHAR(255) NOT NULL,
    status_validacao         VARCHAR(20)  NOT NULL DEFAULT 'PENDENTE',
    motivo_rejeicao          TEXT         NULL,
    analisado_por_usuario_id CHAR(36)     NULL,
    data_analise             DATETIME     NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uq_documentacoes_pedido (pedido_id),
    CONSTRAINT fk_docs_pedido FOREIGN KEY (pedido_id) REFERENCES pedidos_instalacao(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_docs_analista_balcao FOREIGN KEY (analisado_por_usuario_id) REFERENCES usuarios(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_docs_status CHECK (status_validacao IN ('PENDENTE', 'APROVADO', 'REJEITADO'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. SOLICITACOES_BONUS_PIX (Relação 1:0..1 — bloqueia duplicidade)
CREATE TABLE solicitacoes_bonus_pix (
    id                           CHAR(36)       NOT NULL DEFAULT (UUID()),
    pedido_id                    CHAR(36)       NOT NULL,
    indicador_id                 CHAR(36)       NOT NULL,
    valor_bonus                  DECIMAL(10, 2) NOT NULL DEFAULT 100.00,
    tipo_chave_utilizada         VARCHAR(20)    NOT NULL,
    chave_pix_utilizada          VARCHAR(100)   NOT NULL,
    data_solicitacao             DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    codigo_autenticacao_bancaria VARCHAR(100)   NULL,
    url_comprovante_pix          VARCHAR(255)   NULL,
    liquidado_por_usuario_id     CHAR(36)       NULL,
    data_liquidacao              DATETIME       NULL,
    liquidado                    BOOLEAN        NOT NULL DEFAULT FALSE,

    PRIMARY KEY (id),
    UNIQUE KEY uq_bonus_pedido (pedido_id),
    INDEX idx_bonus_fila_financeira (liquidado, data_solicitacao ASC),
    CONSTRAINT fk_bonus_pedido FOREIGN KEY (pedido_id) REFERENCES pedidos_instalacao(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_bonus_indicador FOREIGN KEY (indicador_id) REFERENCES usuarios(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_bonus_operador_financeiro FOREIGN KEY (liquidado_por_usuario_id) REFERENCES usuarios(id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_bonus_valor CHECK (valor_bonus > 0),
    CONSTRAINT chk_bonus_tipo_pix CHECK (tipo_chave_utilizada IN ('CPF', 'EMAIL', 'TELEFONE', 'CHAVE_ALEATORIA')),
    CONSTRAINT chk_bonus_baixa_comprovada CHECK (
        liquidado = FALSE OR url_comprovante_pix IS NOT NULL OR codigo_autenticacao_bancaria IS NOT NULL
    )
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. NOTICIAS (Radar Telecom na Home)
CREATE TABLE noticias (
    id              CHAR(36)     NOT NULL DEFAULT (UUID()),
    titulo          VARCHAR(180) NOT NULL,
    slug            VARCHAR(200) NOT NULL,
    resumo          VARCHAR(320) NOT NULL,
    conteudo        TEXT         NOT NULL,
    tag             VARCHAR(40)  NOT NULL COMMENT '5G, FIBRA, MVNO, SATELITE',
    url_capa        VARCHAR(255) NULL,
    publicado       BOOLEAN      NOT NULL DEFAULT TRUE,
    autor_id        CHAR(36)     NULL,
    data_publicacao DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_noticias_slug (slug),
    INDEX idx_noticias_home (publicado, data_publicacao DESC),
    CONSTRAINT fk_noticias_autor FOREIGN KEY (autor_id) REFERENCES usuarios(id)
        ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED INICIAL: 24 OPERADORAS MAPEADAS NAS 4 CATEGORIAS
-- ============================================================================
INSERT INTO operadoras (nome, categoria, tecnologia, descricao) VALUES
  -- 1. Grandes Grupos Nacionais (4)
  ('Vivo (Telefônica Brasil)', 'NACIONAL', 'Fibra + 5G', 'Atuação nacional em fibra óptica (Vivo Fibra) e rede móvel 5G.'),
  ('Claro', 'NACIONAL', 'Fibra / Coaxial + 5G', 'Atuação nacional via cabo coaxial/fibra (Claro net virtua) e rede móvel.'),
  ('TIM', 'NACIONAL', '5G + UltraFibra', 'Atuação nacional em rede móvel 5G e expansão em TIM UltraFibra.'),
  ('Oi (Oi Fibra / V.tal)', 'NACIONAL', 'Fibra Óptica / B2B', 'Focada em fibra óptica (Oi Fibra / V.tal) e soluções corporativas (Oi Soluções).'),

  -- 2. Principais Operadoras Regionais / ISPs (10)
  ('Giga+ Fibra (Alloha)', 'REGIONAL', 'Fibra Óptica', 'Grupo Alloha Fibra (Sumicity, Mob, VIP e outros) com presença multirregional.'),
  ('Brisanet', 'REGIONAL', 'Fibra + 5G Regional', 'Forte atuação no Nordeste e expansão em rede móvel 5G regional.'),
  ('Algar Telecom', 'REGIONAL', 'Fibra + Corp. Nacional', 'Triângulo Mineiro, interior de SP, Goiás, MS e atendimento corporativo nacional.'),
  ('Desktop', 'REGIONAL', 'Fibra Óptica', 'Forte presença no interior e litoral de São Paulo.'),
  ('Vero Internet', 'REGIONAL', 'Fibra Óptica', 'Forte atuação no Sul e Sudeste, fundida com a Americanet.'),
  ('Unifique', 'REGIONAL', 'Fibra + 5G Sul', 'Forte atuação em Santa Catarina, Paraná e Rio Grande do Sul.'),
  ('Ligga Telecom', 'REGIONAL', 'Fibra + 5G Norte', 'Antiga Copel Telecom, forte no Paraná e expansão na Região Norte.'),
  ('Brasil TecPar', 'REGIONAL', 'Ávato / Amigo Internet', 'Forte atuação no Sul, Sudeste e Centro-Oeste.'),
  ('Cabo Telecom / Conexão', 'REGIONAL', 'Fibra Óptica', 'Operadora regional consolidada em banda larga fixa.'),
  ('Sky Fibra', 'REGIONAL', 'Fibra Rede Neutra + TV', 'Banda larga fixa em fibra via rede neutra além da TV por satélite.'),

  -- 3. Operadoras Móveis Virtuais — MVNOs (7)
  ('Correios Celular', 'MVNO', 'Móvel Nacional', 'Operadora virtual nacional com capilaridade nas agências dos Correios.'),
  ('Nubank (NuCel)', 'MVNO', 'eSIM / 5G Digital', 'Telefonia móvel integrada ao ecossistema Nubank.'),
  ('Inter Cel', 'MVNO', 'Móvel + Super App', 'Operadora móvel virtual do Banco Inter.'),
  ('Laricel', 'MVNO', 'Móvel Digital', 'Operadora virtual com planos digitais flexíveis.'),
  ('Fluke', 'MVNO', 'Móvel Customizável', 'Operadora 100% digital com pacotes sob medida no aplicativo.'),
  ('Veek', 'MVNO', 'Móvel Freemium', 'Telefonia móvel digital com modelo flexível via aplicativo.'),
  ('Americanas / Magalu Chip', 'MVNO', 'Móvel Varejo', 'Operações móveis virtuais integradas às grandes redes de varejo.'),

  -- 4. Internet Via Satélite (3)
  ('Starlink (SpaceX)', 'SATELITE', 'Satélite LEO', 'Internet de órbita baixa com alta velocidade e cobertura nacional/rural.'),
  ('HughesNet', 'SATELITE', 'Satélite GEO', 'Internet via satélite consolidada para áreas rurais e remotas.'),
  ('Viasat', 'SATELITE', 'Satélite Alta Cap.', 'Banda larga via satélite para residências, escolas e empresas.');