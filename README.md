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

- - Node.js 20.19 or later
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

Keep the backend running, then open another terminal from the project root:

```bash
cd server
npm test
```

## Testing

The following checks were performed:

- Backend API tests: 4 tests passed, 0 failed.
- Frontend production build: completed successfully using `npm run build`.
- Donation creation: manually verified.
- Donation claiming: manually verified.
- Donation deletion: manually verified.
- Search by food name and pickup location: manually verified.
- No-results message and clearing search: manually verified.

## Screenshots

_## Screenshots

### 1. FoodShare Home Page
![FoodShare Home Page](screenshots/home.png)

### 2. Donation Search
![Donation Search](screenshots/donation-search.png)

### 3. Search No-Results Message
![No Results](screenshots/no-results.png)

## AI-Assisted Development Experience (Code0)

The initial starter code was generated with Claude. The activities below describe my work with Code0 on that code.
Code0 was used as an AI coding assistant to inspect the existing project, plan improvements, and implement selected features. I reviewed the suggested changes and independently tested the application.

### Activity 1: Project Inspection and Understanding
- **Task:** Inspect the existing FoodShare project and understand its donation-claiming workflow.
- **How Code0 helped:** Analyzed the project structure and explained how the React frontend communicates with the Express backend and how donations are claimed using MongoDB.
- **Independent verification:** Reviewed the relevant files, including `App.jsx`, `api.js`, `donations.js`, and the Donation model.
- **Outcome:** Understood the existing application architecture and the claim workflow without modifying the code.

### Activity 2: Donation Search Feature
- **Task:** Add frontend search functionality for food donations.
- **How Code0 helped:** Planned and implemented a search input that filters donations by food name and pickup location, ignoring letter case and surrounding spaces. Added a friendly no-results message.
- **Independent verification:** Ran the frontend production build and manually tested matching searches, no-result searches, clearing the search field, posting, claiming, and deleting donations.
- **Outcome:** Search functionality worked successfully without changing the backend API.

### Activity 3: Backend Validation and API Testing
- **Task:** Improve validation for donation claims.
- **How Code0 helped:** Identified that non-string claimant names could be accepted and updated the claim route to reject missing, blank, numeric, and object-valued names. Added API tests for these cases.
- **Independent verification:** Reviewed the modified backend route and test cases, then independently executed `npm test`.
- **Outcome:** All four backend API tests passed successfully.

### Overall Learning
Using Code0 helped me understand an existing codebase, plan changes before implementation, improve backend validation, and add functionality. I also learned the importance of reviewing AI-generated code and independently verifying changes through builds and API tests.

## Known Limitations

- No user authentication or role-based access.
- Anyone with access to the application can claim or remove listings.
- Contact details are publicly visible.
- No pagination or live updates.
- Expired donations are hidden but remain in the database.
- The API URL is configured for local development.

## Repository

GitHub: https://github.com/Gauridesa/foodshare