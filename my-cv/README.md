# Olayinka Hazeez — DevOps CV Portfolio (Dockerized)

A containerized CV portfolio web application built from [Olayinka_Hazeez_DevOps_CV.docx](./Olayinka_Hazeez_DevOps_CV.docx), combining **Tooplate 2147 (Titan Folio)** dark-gradient glassmorphism and interactive timeline filtering with a **Figma-inspired** DevOps telemetry hero and bento architecture showcase.

## Architecture
- **Zero-dependency Node.js HTTP server** (`src/server.js`) serving the responsive SPA (`public/`), structured CV API (`GET /api/cv`), healthcheck (`GET /healthz`), validated inquiry endpoint (`POST /api/contact`), and direct CV download (`GET /download/cv`).
- **Hardened multi-stage Docker container** (`Dockerfile` + `docker-compose.yml`) that runs `node --test` during the build stage and runs in production as non-root user `node` with a read-only root filesystem, `no-new-privileges`, and an active `HEALTHCHECK`.

## Run with Docker Compose
```bash
docker compose up -d --build
```
Then open [http://localhost:8080](http://localhost:8080).

## Run Locally (Node.js 20+)
```bash
npm test
npm start
```

## Endpoints
- `GET /` — Portfolio web UI
- `GET /healthz` — Container health status
- `GET /api/cv` — Structured JSON CV payload
- `GET /download/cv` — Downloads `Olayinka_Hazeez_DevOps_CV.docx`
- `POST /api/contact` — Submits a contact inquiry
