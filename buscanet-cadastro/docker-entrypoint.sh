#!/usr/bin/env sh
set -e

# Garante uma APP_KEY válida mesmo se não for definida manualmente no Coolify
if [ -z "$APP_KEY" ]; then
    export APP_KEY="base64:$(php -r 'echo base64_encode(random_bytes(32));')"
fi

# Cache leve de rotas e views em produção
php artisan route:cache --no-interaction >/dev/null 2>&1 || true
php artisan view:cache --no-interaction >/dev/null 2>&1 || true

exec "$@"
