# chat-mate-backend

## Run with Docker

Start the API and MongoDB together:

```sh
docker compose up --build
```

The API is available at `http://localhost:3001`, and MongoDB is available on `localhost:27017` for local tools. The API connects to MongoDB over the Compose network using the `mongo` service name. MongoDB data is persisted in the `mongo_data` volume.

Stop the containers with `docker compose down`. The database volume is kept so data remains available the next time the stack starts.

## Run locally

Copy `.env.example` to `.env` and set `MONGO_URI` to a reachable MongoDB connection string (for example, `mongodb://127.0.0.1:27017/chat_mate`), then run:

```sh
npm install
npm run dev
```