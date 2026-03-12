# AI Agent Instructions for events‑api

This is a very small Node/Express/MongoDB backend used in the Udemy "Basic Events Full Stack" course.  The primary goal of the codebase is to expose a simple CRUD REST API for `Event` documents.

Below are the bits of knowledge you need to be productive when working on this repository.

---
## High‑level architecture

* Single Express application instantiated in `index.js`.
* MongoDB is the only external service; connection URI is read from `process.env.MONGO_URI` (usually defined in a local `.env`).
* One Mongoose model (`models/Event.js`).  Schema contains `title`, `description`, `imageUrl` and timestamps.
* All route handlers live in `routes/events.js`.  They are mounted in `index.js` under `/events`.

The server listens on port **3000** and enables CORS for `http://localhost:5173` (the React front‑end used in the course).

---
## Key files and patterns

| File | Role | Notes / examples |
|------|------|------------------|
| `index.js` | entry point | setup of `express.json()`, CORS options, mongoose connection and `app.listen`.  When adding middleware, register it before `app.use('/events', …)`. |
| `models/Event.js` | Mongoose schema | export with `module.exports = mongoose.model('Event', eventSchema)`.  Add new fields or models using the same style.
| `routes/events.js` | CRUD handlers | each handler is an `async` function on the router object:
```js
router.get('/', async (req, res) => { ... });
router.post('/', async (req, res) => { ... });
```
Access route parameters via `req.params` and body via `req.body`.

When you create new routes, follow this pattern.  Use `await Model.<method>()`; the code currently omits `try/catch`, so wrap async calls if you add complex logic.

---
## Developer workflows

* **Install dependencies:** `npm install` (no `scripts` section in `package.json`).
* **Start server:** `node index.js` (or run with `nodemon` if you have it installed globally).
* **Environment:** copy `.env.example` (not included; create manually) and set `MONGO_URI=mongodb://…`.
* **Debugging:** simple `console.log` statements; restart process to pick up changes.

There are no automated tests in this repo; adding new code should include manual verification via curl/HTTP client.

---
## Code‑style / conventions

* CommonJS (`require`/`module.exports`) everywhere – do not introduce `import`/`export` unless you convert the whole project.
* All files are at project root or under `models/` and `routes/`.
* Use two‑space indentation and semicolons, as shown in existing files.
* Keep business logic minimal in route handlers; if it grows, factor it into a new module and `require` it.

---
## Integration points

* **MongoDB:** queries use Mongoose (`Event.find()`, `findByIdAndUpdate`, etc.).  The database must be reachable when the server starts; the application will log `MongoDB connected` or the error.
* **CORS:** hard‑coded origin; if the front‑end is moved, update the options in `index.js`.
* **Front‑end communication:** the React app (not in this repo) expects JSON bodies and uses the standard REST verbs at `http://localhost:3000/events`.

---
## Extending the project

1. Add new model files in `models/` and require them where needed.
2. Create new routers under `routes/` (e.g. `routes/users.js`) and mount them in `index.js`.
3. Prefer `async`/`await` with error handling; unhandled rejections will crash the process.
4. Maintain the existing export style (`module.exports = router`).

---
## Questions / missing pieces

* There is no `.env.example` or script definitions; verify with the user which commands they prefer to run.
* Error handling is minimal – consider adding a generic error‑handling middleware if you modify routes significantly.

Let me know if you'd like more detail in any section or if some conventions aren't clear.