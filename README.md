# FoodShare

FoodShare is a MERN-stack application designed to reduce food waste by connecting food donors with people and NGOs who can collect surplus food before it expires.

Restaurants, hostels, canteens and individuals can list surplus food, while others can browse available donations and claim them.

## Features

- **Post food donations:** Add food name, number of servings, pickup location, contact details and best-before time.
- **Browse donations:** View available, unexpired donations, with urgent donations prioritised.
- **Search donations:** Search by food name or pickup location.
- **Claim donations:** Claim available food. Only one claim can succeed for each donation.
- **Remove donations:** Delete a donation listing.
- **Validation and error handling:** Handle invalid inputs and API errors on the client and server.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 6 |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB, Mongoose 9 |
| Languages | JavaScript |
| Development tools | VS Code, Code0, Git, GitHub |

## Architecture

FoodShare follows a client-server architecture.

**Application flow:**

React Frontend → REST API (Express.js) → Mongoose → MongoDB

- `client/src/` – React application and API communication.
- `server/models/` – MongoDB data models.
- `server/routes/` – Backend API routes.
- `server/tests/` – Backend API tests.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/donations` | Retrieve available donations |
| POST | `/api/donations` | Create a donation |
| PATCH | `/api/donations/:id/claim` | Claim a donation |
| DELETE | `/api/donations/:id` | Delete a donation |

## Installation and Setup

### Prerequisites

- Node.js 20.6 or later
- npm
- MongoDB local installation or MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Gauridesa/foodshare.git
cd foodshare
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using the provided `.env.example` as a template.

Configure your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Do not commit your actual `.env` file or database credentials.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Configure the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your terminal (usually `http://localhost:5173`).

### 4. Run backend tests

From the project root:

```bash
cd server
npm test
```

## Testing

The following checks were performed:

- Backend API tests: 3 tests passed.
- Frontend production build: completed successfully using `npm run build`.
- Donation creation: manually verified.
- Donation claiming: manually verified.
- Donation deletion: manually verified.
- Search by food name and pickup location: manually verified.
- No-results message and clearing search: manually verified.

## Screenshots

_Add screenshots of the application here._

Suggested screenshots:
1. FoodShare home page.
2. Donation creation form.
3. Donation listing and search.
4. Search results and no-results message.
5. Claimed donation.

## AI-Assisted Development Experience

AI tools were used as development assistants during the project. Code0 was used to inspect existing functionality and implement a frontend search feature. The generated changes were reviewed and independently tested.

| Activity | How Code0 helped | Independent verification | Outcome |
|---|---|---|---|
| Claim workflow inspection | Inspected the existing claim process and explained the frontend-to-backend flow. | Reviewed the React component, API function, Express route and Mongoose model. | Understood how donation claiming works and how duplicate claims are prevented. |
| Donation search implementation | Added frontend search by food name and pickup location, including a no-results message. | Reviewed the code, tested search and clearing the search, and ran the frontend build and backend tests. | Search functionality implemented without changing the backend API. |
| Additional activity | To be completed. | To be completed. | To be completed. |

**AI tool transparency:** The initial project starter code was created with assistance from Claude. Code0 was subsequently used for specific inspection and implementation tasks. The code changes and application behaviour were independently reviewed and tested.

## Known Limitations

- No user authentication or role-based access.
- Anyone with access to the application can claim or remove listings.
- Contact details are publicly visible.
- No pagination or live updates.
- Expired donations are hidden but remain in the database.
- The API URL is configured for local development.

## Repository

GitHub: https://github.com/Gauridesa/foodshare