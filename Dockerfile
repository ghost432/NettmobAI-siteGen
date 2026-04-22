# ============================================================
# Quantum IA — Next.js 15 Monorepo — Production Dockerfile
# ============================================================

# ---------- Stage 1: Install & Build ----------
FROM oven/bun:1.2-debian AS builder
WORKDIR /app

# Build tools needed for native modules (better-sqlite3, etc.)
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ curl \
    && rm -rf /var/lib/apt/lists/*

# Copy full monorepo (required for correct workspace resolution)
COPY . .

# Build-time public env vars (baked into the client bundle)
ARG NEXT_PUBLIC_APP_URL=https://quantuminsightagency.com
ARG NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_POSTHOG_KEY
ARG NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=$NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_POSTHOG_KEY=$NEXT_PUBLIC_POSTHOG_KEY
ENV NEXT_PUBLIC_POSTHOG_HOST=$NEXT_PUBLIC_POSTHOG_HOST

# Skip env validation during build (runtime vars loaded from docker-compose env_file)
ENV SKIP_ENV_VALIDATION=1
ENV NODE_ENV=production
# Dummy values for required env vars during build (replaced at runtime by env_file)
ENV POSTGRES_URL=postgresql://placeholder:placeholder@localhost:5432/placeholder
ENV STRIPE_SECRET_KEY=placeholder
ENV STRIPE_WEBHOOK_SECRET=placeholder

# Install all dependencies (full project needed for correct workspace resolution)
RUN bun install

# Run next build directly (skip paraglide compile — messages are pre-generated)
# Pass SKIP_ENV_VALIDATION inline to ensure all worker processes inherit it
WORKDIR /app/apps/web
RUN SKIP_ENV_VALIDATION=1 \
    BETTER_AUTH_SECRET=build_placeholder \
    BETTER_GITHUB_CLIENT_ID=placeholder \
    BETTER_GITHUB_CLIENT_SECRET=placeholder \
    DATABASE_ID=placeholder \
    CLOUDFLARE_API_TOKEN=placeholder \
    TURNSTILE_SECRET_KEY=placeholder \
    RESEND_API_KEY=re_placeholder_build \
    RESEND_FROM=noreply@quantuminsightagency.com \
    bunx next build

# ---------- Stage 3: Runtime (minimal standalone image) ----------
FROM oven/bun:1.2-debian AS runner
WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# The standalone output traces and bundles all runtime dependencies
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

# Pre-generated paraglide i18n messages (needed by the server at runtime)
COPY --from=builder /app/apps/web/paraglide ./apps/web/paraglide

EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD curl -fsS http://localhost:3000/ || exit 1

CMD ["node", "apps/web/server.js"]
