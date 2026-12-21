# ─── Stage 1: Builder ────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies first (layer-cache friendly)
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

# Copy source & env file for production build
COPY . .

# Build expects ./env/.env.production — supply via --build-arg or mount
ARG ENV_TARGET=production
RUN NODE_ENV=production ENV_TARGET=${ENV_TARGET} npx rspack build --config rspack.prod.ts

# ─── Stage 2: Runtime ────────────────────────────────────────────────────────
FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000

# Only install the express runtime dep
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

# Copy built assets and the static server
COPY --from=builder /app/build ./build
COPY server.js ./

# Drop root privileges
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 3000

CMD ["node", "server.js"]
