# hostwares-test-fullstack

Fixture for Hostwares App Deploy: a Vite frontend (`client/`), an Express API (`server/`) and PostgreSQL.
The page calls `/api/visits`, which writes a row and returns the count, so one request proves the
frontend, the API, the gateway routing and the database together.
