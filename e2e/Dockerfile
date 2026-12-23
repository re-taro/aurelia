FROM node:26.15.1-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e AS node

FROM mcr.microsoft.com/playwright:v1.65.2-noble@sha256:d25b33f3d4d72b7cdc149823ebe8ced8df5d9cd2ceb543cfc92e1bfac071d2e5

ENV E2E_BASELINE=docker
ENV PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN=false

COPY --from=node /usr/local /usr/local

COPY --chmod=755 <<'EOF' /usr/local/bin/e2e
#!/bin/sh
set -eu

# Linux ではマウントした e2e/ の持ち主の権限で動かし、出力 (スクリーンショット・レポート) が root の持ち物にならないようにする
owner="$(stat -c '%u:%g' e2e)"

if [ "$(id -u)" = 0 ] && [ "${owner%:*}" != 0 ]; then
  export HOME=/tmp
  exec setpriv --reuid "${owner%:*}" --regid "${owner#*:}" --clear-groups \
    node_modules/.bin/playwright test -c e2e "$@"
fi

exec node_modules/.bin/playwright test -c e2e "$@"
EOF

WORKDIR /workspace

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN npm install --global "$(node -p 'require("./package.json").packageManager')" \
  && pnpm install --frozen-lockfile

COPY . .

RUN pnpm run e2e:build \
  && mkdir -p .astro .cloudflare node_modules/.mf \
  && chmod -R a+rwX .astro .cloudflare node_modules/.mf \
  && chmod a+rwX .

ENTRYPOINT ["e2e"]
