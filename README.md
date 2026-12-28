# BuscaNet

Plataforma unificada para comparação de planos (Fibra, 5G, MVNOs e Satélite), contratação com biometria facial (LGPD) e programa de bonificação via PIX.

## Estrutura do Repositório

- `buscanet-cadastro/` — Interface gráfica de Cadastro & Contratação Digital em **Laravel + React/TypeScript + StyleX** (tema escuro SpaceX Edition, sem banco de dados/backend).
- `1 Projeto/` — Especificação técnica e apresentação interativa do protótipo (5 atores).
- `2 Diagramas UML/` — Casos de uso, atividades, classes e sequências.
- `3 Logos/` — Identidade visual oficial `busca net` (SVG/PNG).
- `4 Prototipo/` — Protótipo HTML interativo da vitrine pública.
- `5 Arquivos/` — Scripts SQL DDL (MySQL 8+) e diretrizes de arquitetura.

## Como rodar o layout de cadastro localmente

```bash
cd buscanet-cadastro
composer install
npm install
npm run build
php artisan serve
```

Acesse `http://127.0.0.1:8000`.
