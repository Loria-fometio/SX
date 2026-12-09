## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker

Requirements: Docker Engine with the Compose plugin.

Build and start the production app:

```bash
docker compose up --build -d
```

Open [http://localhost:3000](http://localhost:3000). Compose stores SQLite data in the `strategix-data` named volume, so it survives container recreation and image upgrades. The container runs as a non-root user and exposes port 3000.

Useful commands:

```bash
docker compose logs -f app
docker compose down
```

`docker compose down` keeps the database volume. To permanently remove the database as well, run `docker compose down --volumes`.
# Strategix Africa
