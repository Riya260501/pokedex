# ── STAGE 1: builder ──────────────────────────────────────────
# Use Node to install dependencies and compile React into
# static files. After this stage, Node is thrown away.
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files FIRST (before source code)
# WHY: Docker caches each line as a "layer". If package.json
# hasn't changed, Docker reuses the cached node_modules layer
# on the next build → much faster rebuilds.
COPY package.json package-lock.json* ./
RUN npm ci --silent

# Now copy source code and build
COPY public/ ./public/
COPY src/    ./src/
RUN npm run build
# Output is now in /app/build/ — just HTML, CSS, JS files

# ── STAGE 2: runner ───────────────────────────────────────────
# Use tiny Nginx image (~22MB) to serve the static files.
# We ONLY copy /app/build from stage 1.
# Node, node_modules (300MB+) are completely left behind.
FROM nginx:alpine AS runner

COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx-app.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
