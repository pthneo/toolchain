# Base image
FROM oven/bun:alpine AS base
RUN apk update
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Turborepo prepare stage
FROM base AS prepare
RUN bun install -g turbo
COPY . .
RUN turbo prune nextjs --docker

# Turborepo builder stage
FROM base AS builder
COPY --from=prepare /app/out/json .
RUN bun install
COPY --from=prepare /app/out/full .
RUN bun build

# Turborepo runner stage
FROM base AS runner
COPY --from=builder /app/out .
CMD ["bun", "run", "next", "start"]