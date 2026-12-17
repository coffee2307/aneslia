# Candidate only: build from a reviewed, clean tracked-source context.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
FROM node:22-bookworm-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3189 \
    NEXT_PUBLIC_ATHENA_STUDIO_ONLY=true \
    NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW=true \
    NEXT_PUBLIC_ATHENA_AUTH_ENABLED=false \
    NEXT_PUBLIC_ATHENA_GOOGLE_ENABLED=false \
    ATHENA_VPS_STANDALONE_BUILD=true \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000 NEXT_TELEMETRY_DISABLED=1 NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3189 \
    NEXT_PUBLIC_ATHENA_STUDIO_ONLY=true NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW=true \
    NEXT_PUBLIC_ATHENA_AUTH_ENABLED=false NEXT_PUBLIC_ATHENA_GOOGLE_ENABLED=false
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 CMD ["node","-e","fetch('http://127.0.0.1:3000/api/health',{signal:AbortSignal.timeout(3000)}).then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"]
CMD ["node","server.js"]
