# Space body simulator

Click to create planets, then watch them attract each other and merge on collision. The simulation
runs on the backend, so every viewer sees the same planets. It resets when the last viewer leaves.

## Development

Run the backend and frontend in separate terminals.

```sh
cd backend
uv run fastapi dev
```

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

Vite proxies API requests to port 8000, the `fastapi dev` default. `ECONNREFUSED` errors from Vite
mean the backend is not running on that port. The Docker container uses 8001 instead, because
another project occupies 8000 on the production server.
