# Full-Stack (MERN) Practicals — Complete Beginner Guide

This folder contains **14 exam practicals** arranged as **one continuous workflow**: starting from basic web pages (`HTML/CSS/JS`), moving into `React` frontends, building `Node.js/Express` APIs, connecting `MongoDB/Mongoose`, adding `JWT` auth, and putting everything together into a mini **MERN** app.

---

## 1. What is MERN & How Does It Work?

**MERN** is 4 JavaScript technologies working together:

| Letter | Tech | What it does | Where it runs |
|---|---|---|---|
| **M** | **MongoDB** (+ Mongoose) | Database that stores data as JSON-like documents | Local (`mongosh` / Compass) or Cloud (Atlas) |
| **E** | **Express.js** | Web framework that defines API routes (`/api/tasks`) & middleware | Server (Node.js) |
| **R** | **React** | Frontend library that builds the UI with components & state | User's browser |
| **N** | **Node.js** | JavaScript runtime that runs your Express backend outside the browser | Server |

### How One Click Flows Through MERN

```mermaid
flowchart LR
    U["User (Browser)"] --> R["React UI\n(App.jsx)"]
    R -- "fetch() HTTP request\n(GET/POST/PUT/DELETE + JSON)" --> E["Express + Node.js\n(server.js)"]
    E -- "Middleware & Auth\n(cors, json, JWT)" --> C["Route / Controller"]
    C -- "Mongoose query\n(find, create, update, delete)" --> M[("MongoDB\nDatabase")]
    M -- "Documents" --> C
    C -- "JSON Response\n(200 / 201 / 400 / 404)" --> R
    R -- "setState() re-renders UI" --> U
```

---

## 2. The Practical Workflow (How All 14 Connect)

```mermaid
flowchart TD
    P1["Phase 1: Web Basics\n#1 HTML5 -> #2 CSS3 -> #3 JS ES6+ & Fetch"]
    P2["Phase 2: React Frontend\n#4 Basics & Hooks -> #5 Forms -> #6 Router & Auth UI -> #7 Public API"]
    P3["Phase 3: Backend & API\n#8 Express Server -> #9 REST CRUD + Postman"]
    P4["Phase 4: Database & Security\n#10 MongoDB -> #11 Mongoose -> #12 JWT & Roles"]
    P5["Phase 5: Full MERN Integration\n#13 React + API CRUD -> #14 Mini MERN Project"]

    P1 --> P2 --> P3 --> P4 --> P5
```

### Complete Practical Index

| # | Phase | Topic | Main File |
|---|---|---|---|
| 1 | Phase 1: Web Basics | Semantic & accessible HTML5 forms, multimedia, validation | [`01-html5-semantic-forms.html`](./01-html5-semantic-forms.html) |
| 2 | Phase 1: Web Basics | Responsive CSS3, Flexbox, CSS Grid & media queries | [`02-css3-responsive-layout.html`](./02-css3-responsive-layout.html) |
| 3 | Phase 1: Web Basics | JS ES6+ arrays, objects, DOM events, promises, async/await, JSON & Fetch | [`03-js-es6-async-fetch.html`](./03-js-es6-async-fetch.html) |
| 4 | Phase 2: React | Functional components, props, state, events, conditionals, lists & hooks | [`04-react-basics-hooks.jsx`](./04-react-basics-hooks.jsx) |
| 5 | Phase 2: React | Reusable React form with controlled inputs, validation & dynamic UI | [`05-react-controlled-form.jsx`](./05-react-controlled-form.jsx) |
| 6 | Phase 2: React | React Router, route params, Context API & protected routes | [`06-react-router-context-protected.jsx`](./06-react-router-context-protected.jsx) |
| 7 | Phase 2: React | Public REST API in React with loading, error, search & pagination | [`07-react-api-search-pagination.jsx`](./07-react-api-search-pagination.jsx) |
| 8 | Phase 3: Backend | Node.js & Express server (npm, middleware, router, controller, `.env`) | [`08-node-express-server.js`](./08-node-express-server.js) |
| 9 | Phase 3: Backend | Express RESTful CRUD API (HTTP methods, status codes, validation, Postman) | [`09-express-crud-api.js`](./09-express-crud-api.js) |
| 10 | Phase 4: DB & Auth | MongoDB CRUD, queries, aggregation, indexing & data modeling | [`10-mongodb-operations.js`](./10-mongodb-operations.js) |
| 11 | Phase 4: DB & Auth | Mongoose schemas, models, validation, references & `populate()` | [`11-mongoose-models-populate.js`](./11-mongoose-models-populate.js) |
| 12 | Phase 4: DB & Auth | JWT authentication & role-based authorization (RBAC) | [`12-jwt-auth-rbac.js`](./12-jwt-auth-rbac.js) |
| 13 | Phase 5: MERN | React frontend integrated with Node/Express + MongoDB CRUD | [`13-react-mern-crud.jsx`](./13-react-mern-crud.jsx) |
| 14 | Phase 5: MERN | Complete mini MERN stack project (GitHub & deployment ready) | [`14-mini-mern-project/README.md`](./14-mini-mern-project/README.md) |

---

## 3. Phase 1 — Web Basics (No Setup Needed)

Just create a `.html` file and open it in a browser (or right-click → **Open with Live Server** in VS Code).
Shortcut in VS Code: type `!` and press **Tab** for the HTML boilerplate.

- **HTML5 Semantic & Forms:** [`01-html5-semantic-forms.html`](./01-html5-semantic-forms.html) — `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<figure>`, `<audio>`, `<video>`, `<label>` + `for`, and built-in validation (`required`, `minlength`, `type="email"`, `pattern`, `min`/`max`).
- **CSS3 Responsive Layout:** [`02-css3-responsive-layout.html`](./02-css3-responsive-layout.html) — **Flexbox** for 1D rows (navbar), **CSS Grid** for 2D cards, and **`@media`** queries for tablet/mobile.
- **JavaScript ES6+ & Async:** [`03-js-es6-async-fetch.html`](./03-js-es6-async-fetch.html) — `map`/`filter`/`reduce`, DOM `addEventListener`, `JSON.stringify`/`JSON.parse`, `Promise`, `async`/`await`, and `fetch()`.

---

## 4. Phase 2 — React Setup & File Structure

### How to Create a React App (from scratch using Vite)

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

### What Every React File / Folder Does

```text
frontend/
├── index.html          # Single HTML page; contains <div id="root"></div>
├── package.json        # Project name, scripts (dev, build), installed packages
├── .env                # Frontend env vars (must start with VITE_)
├── public/             # Static files served directly (images, icons)
└── src/
    ├── main.jsx        # Entry point — mounts <App /> inside #root
    ├── App.jsx         # Main component — paste Practicals #4–#7 & #13 here
    ├── App.css         # Styles for App
    └── components/     # (Optional) Reusable components you split out later
```

### Order to Write Every React Component
1. `import` hooks (`useState`, `useEffect`, etc.)
2. Declare `useState(...)` variables at the top
3. Write handler functions (`handleSubmit`, `loadData`, etc.)
4. `return ( ... )` JSX at the bottom

### Practicals in This Phase
- **Components, Props, State, Lists & Hooks:** [`04-react-basics-hooks.jsx`](./04-react-basics-hooks.jsx)
- **Controlled Forms & Validation:** [`05-react-controlled-form.jsx`](./05-react-controlled-form.jsx)
- **Routing, Context API & Protected Routes:** [`06-react-router-context-protected.jsx`](./06-react-router-context-protected.jsx) — first run:
  ```bash
  npm install react-router-dom
  ```
- **Public API + Loading / Error / Search / Pagination:** [`07-react-api-search-pagination.jsx`](./07-react-api-search-pagination.jsx)

---

## 5. Phase 3 — Node.js & Express Backend Setup

### How to Create a Backend from Scratch

```bash
mkdir backend
cd backend
npm init -y
npm install express dotenv cors
```

Create `server.js` and run:

```bash
node server.js
```

### Order to Write Every Express File
1. `require(...)` imports (`dotenv`, `express`, `cors`, etc.)
2. `const app = express();`
3. Middleware (`app.use(cors());`, `app.use(express.json());`, logger)
4. Routes / Controllers (`app.get`, `app.post`, `app.put`, `app.delete`)
5. `app.listen(PORT, ...)`

### HTTP Methods & Status Codes Cheat Sheet (Postman)

| Method | Action | Common Status Codes |
|---|---|---|
| `GET` | Read data | `200 OK`, `404 Not Found` |
| `POST` | Create new data | `201 Created`, `400 Bad Request` |
| `PUT` | Update existing data | `200 OK`, `400`, `404` |
| `DELETE` | Delete data | `200 OK`, `404 Not Found` |
| Auth errors | Missing / wrong token or role | `401 Unauthorized`, `403 Forbidden` |

In **Postman**, for `POST` and `PUT`: select **Body → raw → JSON** and send valid JSON.

### Practicals in This Phase
- **Server, Middleware, Router, Controller & `.env`:** [`08-node-express-server.js`](./08-node-express-server.js) (`npm install express dotenv`)
- **RESTful CRUD API + Validation:** [`09-express-crud-api.js`](./09-express-crud-api.js) (`npm install express`)

---

## 6. Phase 4 — MongoDB, Mongoose & JWT Auth

### MongoDB Setup (Local Compass / `mongosh` or Atlas)
- **Local:** Open **MongoDB Compass**, connect to `mongodb://127.0.0.1:27017`.
- **Cloud (Atlas):** Create a free cluster → Database Access (user/password) → Network Access (`0.0.0.0/0` for dev) → Copy connection string into `MONGO_URI`.

### Key Packages
```bash
npm install mongoose              # For Practical #11
npm install bcryptjs jsonwebtoken # For Practical #12
```

### Practicals in This Phase
- **MongoDB CRUD, Queries, Aggregation, Indexing & Modeling:** [`10-mongodb-operations.js`](./10-mongodb-operations.js) (run inside `mongosh` / Compass Shell)
- **Mongoose Schemas, Models, Validation, References & `populate()`:** [`11-mongoose-models-populate.js`](./11-mongoose-models-populate.js)
- **JWT Login & Role-Based Access Control (RBAC):** [`12-jwt-auth-rbac.js`](./12-jwt-auth-rbac.js)
  - Send token in Postman under **Headers**: `Authorization: Bearer <your_token>`

---

## 7. Phase 5 — Full MERN Project Structure & Running Both Together

### Standard MERN Folder Layout

```text
my-mern-project/
├── backend/
│   ├── server.js          # Express server + MongoDB + routes
│   ├── package.json       # Backend dependencies & "start" script
│   └── .env               # PORT, MONGO_URI, JWT_SECRET (never push to GitHub!)
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── .env               # VITE_API_URL=http://localhost:5000/api
│   └── src/
│       ├── main.jsx
│       └── App.jsx        # React UI calling backend via fetch()
└── README.md              # Setup, API list & deployment notes
```

### Running Full MERN Locally (Use 2 Terminals)
- **Terminal 1 (Backend):** `cd backend && npm install && node server.js` (runs on port `5000`)
- **Terminal 2 (Frontend):** `cd frontend && npm install && npm run dev` (runs on port `5173`)

> **Common Exam Gotchas:**
> 1. Forgot `app.use(cors())` in Express → browser blocks React requests.
> 2. Forgot `app.use(express.json())` → `req.body` is `undefined`.
> 3. Forgot `Headers: { "Content-Type": "application/json" }` in `fetch()` → backend doesn't parse JSON body.
> 4. Always add `node_modules/` and `.env` to `.gitignore` before pushing to GitHub.

### Practicals in This Phase
- **React + Express + MongoDB CRUD:** [`13-react-mern-crud.jsx`](./13-react-mern-crud.jsx)
- **Mini MERN Project (Auth + Tasks CRUD + Deploy Guide):**
  - Overview & deploy checklist: [`14-mini-mern-project/README.md`](./14-mini-mern-project/README.md)
  - Backend: [`14-mini-mern-project/backend/server.js`](./14-mini-mern-project/backend/server.js) | [`package.json`](./14-mini-mern-project/backend/package.json) | [`.env.example`](./14-mini-mern-project/backend/.env.example)
  - Frontend: [`14-mini-mern-project/frontend/App.jsx`](./14-mini-mern-project/frontend/App.jsx)
