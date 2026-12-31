# FoodShare

Events, hostels and canteens often throw away good food. FoodShare lets donors post surplus food and lets people or NGOs claim it before it expires.

## Features
- Post a donation with servings, pickup location, contact and best-before time
- See unexpired donations, most urgent first
- Claim food (only one claim can succeed)
- Remove a listing
- Validation and error messages on client and server

## Tech stack
MongoDB, Express.js, React (Vite), Node.js

## Architecture
React -> REST API (Express) -> Mongoose -> MongoDB

- `client/src`: components and `api.js` (all HTTP calls)
- `server/models`: data schema
- `server/routes`: endpoints
- `server/tests`: API tests

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/donations | List unexpired donations |
| POST | /api/donations | Create |
| PATCH | /api/donations/:id/claim | Claim |
| DELETE | /api/donations/:id | Remove |

## Setup and run
Needs Node 20.6+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env    # set MONGO_URI
    npm run dev

In a second terminal:

    cd client
    npm install
    npm run dev             # open http://localhost:5173

Tests (with the server running): `cd server && npm test`

## Screenshots
_Add screenshots here._

## AI development experience
_Describe how you used AI tools, including Code0._

| Task | How it helped | What I verified | Outcome |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

## Known limitations
- No login, so anyone can claim or remove a listing
- Contact numbers are public
- No search, pagination or live updates
- Expired donations are hidden but stay in the database
- API URL is hardcoded for local use
