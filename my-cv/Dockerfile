# syntax=docker/dockerfile:1

FROM node:22-alpine AS test
WORKDIR /app
COPY package.json ./
COPY src ./src
COPY public ./public
COPY test ./test
COPY netlify ./netlify
COPY Olayinka_Hazeez_DevOps_CV.docx ./
RUN node --test test/*.test.js

FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production \
    PORT=8080 \
    HOST=0.0.0.0

COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
COPY --chown=node:node public ./public
COPY --chown=node:node Olayinka_Hazeez_DevOps_CV.docx ./

USER node
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/healthz').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "src/server.js"]
