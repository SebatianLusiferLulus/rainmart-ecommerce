# RAIN MART Production Container (Node 24 LTS required for built-in node:sqlite)
FROM node:24-alpine

ENV NODE_ENV=production \
    PORT=3000 \
    TRUST_PROXY=1 \
    DATABASE_PATH=/data/rainmart.db \
    UPLOAD_DIR=/data/uploads \
    LOG_DIR=/data/logs \
    COOKIE_SECURE=true \
    COOKIE_SAMESITE=strict

WORKDIR /app

# 1. Install backend production dependencies first (better layer caching)
COPY backend/package*.json ./backend/
RUN npm --prefix backend ci --omit=dev

# 2. Copy application source (Storefront + Admin + Backend + Product images)
COPY . .

# 3. Prepare persistent data directory and run as non-root user
RUN mkdir -p /data/uploads/slips /data/uploads/products /data/logs \
    && chown -R node:node /app /data

USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "backend/server.js"]
