# Dummy API Server (Dockerized)

A minimal Express-based API you can run locally or in Docker to use as a target for k6 performance tests.

## Endpoints

- GET `/health` — quick health check, returns `{ status: 'ok' }`.
- GET `/slow?ms=500` — simulates latency by delaying response N ms (default 500).
- GET `/error?code=500` — returns a response with the provided status code (default 500).
- POST `/echo` — echoes JSON payload.

## Run Locally

Requirements: Node.js 18+.

```powershell
# From repo root
cd api-server
npm install
npm start
# Server listens on http://localhost:3000
```

## Build and Run with Docker

Requirements: Docker Desktop.

```powershell
# From repo root
cd api-server
# Build image
docker build -t k6-demo-api .
# Run container (exposes 3000)
docker run --rm -p 3000:3000 --name k6-demo-api k6-demo-api
```

## Test with k6

From repo root, in a separate terminal:

```powershell
# Basic test against local Docker container
k6 run --env BASE_URL=http://localhost:3000 .\test.js

# Try the slow endpoint directly (optional example)
# k6 supports inline scripts or edit test.js to hit /slow
```

## Notes

- The container exposes port 3000.
- Configure k6 base URL with `--env BASE_URL=...`.
- Adjust endpoints to simulate different scenarios (latency, errors, payload size).
