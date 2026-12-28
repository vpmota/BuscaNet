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

## Deploy na VPS com Coolify (Docker Compose)

1. No **Coolify**, clique em **New Resource → Public Repository** (ou **Private Repository** via GitHub App) e informe:
   - Repositório: `https://github.com/vpmota/BuscaNet`
   - Branch: `main`
   - Build Pack: **Docker Compose**
   - Docker Compose Location: `/docker-compose.yml`
2. Na aba **General** (serviço `app`), defina seu domínio em **Domains** (ex.: `https://cadastro.seudominio.com.br`) — o Coolify roteia automaticamente via Traefik para a porta `80` do container.
3. *(Opcional)* Em **Environment Variables**, você pode fixar `APP_KEY` (ex.: `base64:...`); se deixar vazio, o `docker-entrypoint.sh` gera uma chave automaticamente na inicialização.
4. Clique em **Deploy**. O container compila o frontend (Vite + StyleX) e sobe PHP 8.4 + Apache com healthcheck em `/up`.
