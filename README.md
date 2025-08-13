# OpenTelemetry Node.js Example

A sample Node.js service with tracing and metrics using OpenTelemetry, Jaeger,
and MySQL.

## Features

- **Express** — HTTP server
- **MySQL** — stores dice roll results
- **Jaeger** — trace collection and visualization
- **OpenTelemetry** — automatic instrumentation and telemetry export

## How to Run

1. **Start infrastructure:**

   ```sh
   docker compose up -d
   ```

2. **Install dependencies:**

   ```sh
   npm install
   ```

3. **Start the server:**

   ```sh
   npm start
   ```

4. **Test the endpoint:**
   - Visit [http://localhost:8080/rolldice](http://localhost:8080/rolldice) —
     get a random number, result is saved to MySQL.
   - Jaeger UI: [http://localhost:16686](http://localhost:16686) — view traces.

## Description

- Each request to `/rolldice` generates a random number and saves it to the
  `dice_rolls` table in MySQL.
- All operations (HTTP, SQL) are automatically traced and visible in Jaeger.
- Metrics are printed to the console.

## MySQL Connection

- **host:** `localhost`
- **user:** `user`
- **password:** `password`
- **database:** `telemetry`
