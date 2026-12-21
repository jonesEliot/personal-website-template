# Image du site, pour un serveur (voir "Deploy on a server" dans le README)

# 1. Installer les packages et construire le site
FROM node:26-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Les packages d'abord : Docker garde cette étape en cache tant qu'ils ne changent pas
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN STANDALONE=true npm run build

# 2. Image finale : seulement les fichiers utiles au site (output: "standalone")
FROM node:26-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000
CMD ["node", "server.js"]
