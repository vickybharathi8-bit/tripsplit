# TripSplit — local interview project

TripSplit is a local-first group travel planning and expense-sharing demonstration. It uses React/Vite, an Express API gateway, seven Node.js services, PostgreSQL and RabbitMQ. No paid API, subscription, AWS resource or external payment integration is required.

## Included modules

- Individual account registration and login (JWT); invited participants are linked to an account when they register with the invited email address.
- Trips, trip status, participant roster, participant removal and share-link preview.
- Itinerary stops and an OpenStreetMap preview. The route line is schematic: this build does not claim turn-by-turn routing, live traffic, distance or ETA. Public OpenStreetMap tiles have fair-use policies and are not unlimited.
- Trip budgets, decimal-safe expense records, expense edit/delete, purse-left calculation and cross-trip expense history.
- Organizer QR image upload, UPI instructions, participant contribution submissions and manual organizer verification/rejection. Payments are never automatically detected or processed.
- Trip polls with account-bound voting and voter names unless a poll is anonymous.
- Trip notes with author, pin, edit and delete controls.
- Persistent trip group chat stored in PostgreSQL; WhatsApp sharing opens a prefilled message for the user to review and send.
- Google Drive album links for completed-trip memories.

## Ports

| Component | Local address |
|---|---|
| Frontend | http://localhost:8100 |
| API gateway | http://localhost:5100 |
| PostgreSQL | localhost:5433 |
| RabbitMQ management | http://localhost:15672 |

Internal service ports remain 5101–5107. QR uploads are stored in the `tripsplit_uploads` Docker volume.

## Start on Windows PowerShell

1. Extract this project into your existing `C:\Users\Vicky\Documents\S3_Deploy\tripsplit` folder (or another local folder).
2. Keep your existing `.env` file if you already have one. For a fresh checkout, copy `.env.example` to `.env` and change the local passwords/JWT secret.
3. From the project root, run:

```powershell
docker compose up --build -d
```

4. Open http://localhost:8100 and register an account.

The `db-migrate` one-shot service applies additive schema changes after PostgreSQL becomes healthy and before the application services start. It does not delete or recreate the PostgreSQL volume. **Do not run `docker compose down -v`** if you want to preserve existing trips, accounts, expenses and uploaded QR images.

Useful commands:

```powershell
docker compose ps
docker compose logs -f --tail=100
docker compose logs -f db-migrate
docker compose down
```

`docker compose down` stops the containers but preserves named data volumes. Rebuilding images does not require deleting volumes.

## Free-service notes

- The map preview uses the public OpenStreetMap website/tile ecosystem. Respect its usage policies; the app does not proxy or scrape map data.
- The QR workflow is a manual UPI contribution record. It does not initiate or verify a bank transaction.
- WhatsApp is a user-initiated `wa.me` share link, not the paid WhatsApp Business API.
- Google Drive memories are ordinary user-supplied links; TripSplit does not call the Drive API.
- RabbitMQ is self-hosted in Docker. The app remains usable locally without provisioning cloud services.

## Data and security boundaries

- API routes require a valid bearer token except the read-only trip share preview and the QR image asset URL.
- Participant membership is checked for trip modules. Only the trip owner can manage the roster, budget, expenses, QR profile, poll creation and contribution verification.
- Poll voter identity is taken from the verified JWT, not a client-provided voter ID.
- Local `.env` credentials must not be committed or shared. The archive intentionally excludes `.env`.

## Validation status

Backend JavaScript syntax, frontend JSX/JavaScript parsing with the TypeScript parser, and Docker Compose YAML parsing were checked while preparing this source. A full Vite production build and Docker image build were **not verified in this environment** because dependency installation timed out and Docker CLI was unavailable. Run the Compose command above on the Windows Docker Desktop machine to perform the actual local image build. No claim is made that a runtime integration test has passed.
