# Pokedex - Full Deployment Pipeline

React app containerised with Docker and served over HTTPS via Nginx.

## How to run

### 1. Generate TLS certificate
    mkdir certs
    openssl req -x509 -nodes -days 365 -newkey rsa:2048       -keyout certs/server.key -out certs/server.crt       -subj "/C=IN/ST=Delhi/L=Delhi/O=Pokedex/CN=localhost"

### 2. Start everything
    docker compose up --build

### 3. Open in browser
Visit https://localhost and accept the self-signed cert warning.

## Architecture
    Browser (HTTPS :443)
           down
      Nginx container        <- SSL termination + HTTP->HTTPS redirect
           down plain HTTP
      React App container    <- Nginx serving compiled React on port 80
           down
      PokeAPI (external)

## Stack
- React 18 (no UI library, custom CSS)
- Docker multi-stage build (Node builder -> Nginx runner)
- Nginx reverse proxy with self-signed TLS
- docker-compose for orchestration

## Files
- Dockerfile          - multi-stage build
- nginx.conf          - HTTPS reverse proxy config
- nginx-app.conf      - SPA routing inside app container
- docker-compose.yml  - orchestrates app + nginx containers
- certs/              - TLS certificate (not committed to git)
