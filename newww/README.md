# MERN Stack Practical Viva Preparation

A complete, beginner-friendly viva guide covering **every topic and question** in the MCA MERN Stack practical syllabus — organized practical-wise with crisp answers, code examples, comparison tables, debugging solutions, examiner modifications, and rapid-fire revision.

- **⭐** = High-priority viva question
- **⚠️** = Tricky question examiners ask to test understanding

---

## Table of Contents

- [MERN Workflow & Practical Files Guide](#mern-workflow--practical-files-guide)
- [Most Important Viva Questions](#most-important-viva-questions)
1. [Practical 1: HTML5 Forms, Semantic HTML and Accessibility (Q1–Q114)](#practical-1-html5-forms-semantic-html-and-accessibility)
2. [Practical 2: CSS3, Flexbox, Grid and Responsive Design (Q1–Q95)](#practical-2-css3-flexbox-grid-and-responsive-design)
3. [Practical 3: JavaScript ES6, Arrays, Objects and DOM (Q1–Q125)](#practical-3-javascript-es6-arrays-objects-and-dom)
4. [Practical 4: Promises, Async/Await, JSON and Fetch API (Q1–Q83)](#practical-4-promises-asyncawait-json-and-fetch-api)
5. [Practical 5: React Components, Props, State, Events and Hooks (Q1–Q92)](#practical-5-react-components-props-state-events-and-hooks)
6. [Practical 6: React Forms, Validation, Router and Context API (Q1–Q75)](#practical-6-react-forms-validation-router-and-context-api)
7. [Practical 7: React REST API Integration, Search, Loading and Pagination (Q1–Q70)](#practical-7-react-rest-api-integration-search-loading-and-pagination)
8. [Practical 8: Node.js, Express.js, Middleware, Routers and Controllers (Q1–Q137)](#practical-8-nodejs-expressjs-middleware-routers-and-controllers)
9. [Practical 9: MongoDB, CRUD, Queries, Aggregation, Indexing and Mongoose (Q1–Q185)](#practical-9-mongodb-crud-queries-aggregation-indexing-and-mongoose)
10. [Practical 10: Complete MERN Stack, JWT Authentication and Role-Based Authorization (Q1–Q165)](#practical-10-complete-mern-stack-jwt-authentication-and-role-based-authorization)
11. [Section 11: Common JavaScript and Programming Questions (Q1–Q30)](#section-11-common-javascript-and-programming-questions)
12. [Section 12: Code Output and Debugging Questions (Q1–Q35)](#section-12-code-output-and-debugging-questions)
13. [Section 13: Examiner Modification Questions (Q1–Q50)](#section-13-examiner-modification-questions)
14. [Section 14: Important Differences for Quick Revision (63 Tables)](#section-14-important-differences-for-quick-revision)
15. [Section 15: Complete Project Explanation Questions (Q1–Q30)](#section-15-complete-project-explanation-questions)
16. [Section 16: Final Rapid-Fire Viva (Q1–Q53)](#section-16-final-rapid-fire-viva)
- [Final Syntax Cheat Sheet](#final-syntax-cheat-sheet)

---

## MERN Workflow & Practical Files Guide

These practical files follow **one continuous workflow**: from basic web pages (`HTML/CSS/JS`) to `React`, then `Node.js/Express`, `MongoDB/Mongoose`, `JWT` auth, and a complete mini **MERN** app.

### How One Click Flows Through MERN

```mermaid
flowchart LR
    U["User (Browser)"] --> R["React UI\n(App.jsx)"]
    R -- "fetch() HTTP + JSON" --> E["Express + Node.js\n(server.js)"]
    E -- "cors, json, JWT" --> C["Route / Controller"]
    C -- "Mongoose query" --> M[("MongoDB")]
    M -- "Documents" --> C
    C -- "JSON + Status Code" --> R
    R -- "setState() re-renders" --> U
```

### Practical Files Index

| # | Phase | Topic | Main File |
|---|---|---|---|
| 1 | Web Basics | HTML5 semantic tags, forms, multimedia, validation | [`01-html5-semantic-forms.html`](./01-html5-semantic-forms.html) |
| 2 | Web Basics | CSS3, Flexbox, CSS Grid & media queries | [`02-css3-responsive-layout.html`](./02-css3-responsive-layout.html) |
| 3 | Web Basics | JS ES6+ arrays, objects, DOM, promises, async/await, Fetch | [`03-js-es6-async-fetch.html`](./03-js-es6-async-fetch.html) |
| 4 | React | Functional components, props, state, events, lists & hooks | [`04-react-basics-hooks.jsx`](./04-react-basics-hooks.jsx) |
| 5 | React | Controlled React form with validation & dynamic UI | [`05-react-controlled-form.jsx`](./05-react-controlled-form.jsx) |
| 6 | React | React Router, route params, Context API & protected routes | [`06-react-router-context-protected.jsx`](./06-react-router-context-protected.jsx) |
| 7 | React | Public REST API with loading, error, search & pagination | [`07-react-api-search-pagination.jsx`](./07-react-api-search-pagination.jsx) |
| 8 | Backend | Node.js & Express server, middleware, router, controller, `.env` | [`08-node-express-server.js`](./08-node-express-server.js) |
| 9 | Backend | Express RESTful CRUD API & Postman testing | [`09-express-crud-api.js`](./09-express-crud-api.js) |
| 10 | Database | MongoDB CRUD, queries, aggregation, indexing & modeling | [`10-mongodb-operations.js`](./10-mongodb-operations.js) |
| 11 | Database | Mongoose schemas, models, validation, references & `populate()` | [`11-mongoose-models-populate.js`](./11-mongoose-models-populate.js) |
| 12 | Security | JWT authentication & role-based authorization (RBAC) | [`12-jwt-auth-rbac.js`](./12-jwt-auth-rbac.js) |
| 13 | Full MERN | React frontend integrated with Express + MongoDB CRUD | [`13-react-mern-crud.jsx`](./13-react-mern-crud.jsx) |
| 14 | Full MERN | Mini MERN project (GitHub & deployment ready) | [`14-mini-mern-project/README.md`](./14-mini-mern-project/README.md) |

### Quick Setup Reference

```bash
# React (Vite)
npm create vite@latest frontend -- --template react
cd frontend && npm install && npm run dev

# Backend (Node + Express)
mkdir backend && cd backend
npm init -y
npm install express cors dotenv mongoose bcryptjs jsonwebtoken
node server.js
```

Standard MERN folder layout:

```text
my-mern-project/
├── backend/   (server.js, package.json, .env)
├── frontend/  (index.html, package.json, .env, src/main.jsx, src/App.jsx)
└── README.md
```

> **Common Exam Gotchas:** Remember `app.use(cors())`, `app.use(express.json())`, `"Content-Type": "application/json"` in `fetch()`, and add `node_modules/` and `.env` to `.gitignore`.

---

## Most Important Viva Questions

If you only have 5 minutes before the viva, revise these first:

1. **⭐ What is the difference between semantic and non-semantic HTML?** Semantic tags (`<header>`, `<main>`, `<article>`) describe meaning; non-semantic tags (`<div>`, `<span>`) only group elements.
2. **⭐ Difference between Flexbox and Grid?** Flexbox is **1D** (row *or* column); Grid is **2D** (rows *and* columns together).
3. **⭐ `var` vs `let` vs `const`?** `var` is function-scoped and redeclarable; `let` is block-scoped and reassignable; `const` is block-scoped and cannot be reassigned.
4. **⭐ `map()` vs `filter()` vs `forEach()`?** `map()` transforms and returns a new array; `filter()` selects matching items into a new array; `forEach()` just loops and returns `undefined`.
5. **⭐ `async/await` vs Promises?** `async/await` is cleaner syntax over Promises so asynchronous code reads top-to-bottom like synchronous code.
6. **⭐ Props vs State in React?** Props are **read-only** inputs from a parent; state is **mutable** data managed inside a component that triggers re-render on change.
7. **⭐ Controlled vs Uncontrolled inputs?** Controlled inputs store their value in React state (`value` + `onChange`); uncontrolled inputs rely on the DOM itself.
8. **⭐ Middleware in Express?** A function `(req, res, next)` that runs between request and response (e.g., logging, JSON parsing, JWT check). Call `next()` to continue.
9. **⭐ `req.body` vs `req.params` vs `req.query`?** `body` = POST/PUT JSON payload; `params` = URL path values like `/users/:id`; `query` = `?key=value` string.
10. **⭐ Schema vs Model in Mongoose?** Schema defines structure and validation rules; Model is the compiled interface used to run CRUD queries on a collection.
11. **⭐ Authentication vs Authorization (401 vs 403)?** Authentication verifies *who you are* (`401`); authorization verifies *what you are allowed to do* (`403`).
12. **⭐ Why hash passwords with bcrypt and use JWT?** Hashing protects stored passwords if the DB leaks; JWT allows stateless authentication across protected API requests.

---

# Practical 1: HTML5 Forms, Semantic HTML and Accessibility

## A. HTML Fundamentals

### Question 1: ⭐ What is HTML?
**Answer:** HTML is the standard markup language used to build the **structure and content** of web pages using tags and elements such as headings, paragraphs, images, links, and forms.

**Example:**
```html
<h1>Hello World</h1>
<p>Welcome to my webpage.</p>
```

### Question 2: What does HTML stand for?
**Answer:** HTML stands for **HyperText Markup Language**. *HyperText* means links connecting pages, and *Markup* means wrapping content in tags to give it structure.

### Question 3: What is HTML5?
**Answer:** HTML5 is the latest major version of HTML. It adds **semantic tags** (`<header>`, `<nav>`, `<main>`), **native multimedia** (`<audio>`, `<video>`), and **built-in form validation** (`required`, `email`, `pattern`).

### Question 4: ⭐ What is the difference between HTML and HTML5?
**Answer:** HTML5 is the modern upgrade over older HTML versions with semantic structure, multimedia without plugins, and richer form controls.

| Feature | Older HTML | HTML5 |
|---|---|---|
| Doctype | Long and complex | Short: `<!DOCTYPE html>` |
| Multimedia | Required Flash plugins | Built-in `<audio>` and `<video>` |
| Layout tags | Mostly `<div>` | Semantic `<header>`, `<main>`, `<footer>`, `<article>` |
| Form validation | Needed JavaScript | Built-in `required`, `min`, `max`, `pattern` |

### Question 5: ⚠️ Is HTML a programming language? Why?
**Answer:** **No.** HTML is a **markup language**, not a programming language. It cannot perform logic, loops, conditions, or calculations — it only describes the structure of content.

### Question 6: What is an HTML element?
**Answer:** An HTML element is the complete unit consisting of an **opening tag**, **content**, and a **closing tag** (or a single void tag like `<img>`).

**Example:** `<p>Hello</p>` is an HTML paragraph element.

### Question 7: What is an HTML tag?
**Answer:** A tag is the keyword enclosed in angle brackets (`< >`) that marks the start or end of an element, such as `<p>` (opening tag) and `</p>` (closing tag).

### Question 8: What is an HTML attribute?
**Answer:** An attribute gives **extra information** about an element and is placed inside the opening tag as `name="value"`.

**Example:**
```html
<a href="https://example.com" target="_blank">Visit</a>
```

### Question 9: What is the difference between an element and a tag?
**Answer:** A **tag** is just the marker (`<p>` or `</p>`). An **element** is the tag *plus* its content (`<p>Hello</p>`).

### Question 10: ⭐ What is the basic structure of an HTML document?
**Answer:** Every HTML5 page has `<!DOCTYPE html>`, `<html>`, `<head>` (metadata/title), and `<body>` (visible content).

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>My Page</title>
</head>
<body>
  <h1>Hello</h1>
</body>
</html>
```

### Question 11: What is `<!DOCTYPE html>`?
**Answer:** It is a declaration at the top of the file telling the browser to render the page in **HTML5 standards mode**. It is not an HTML element and has no closing tag.

### Question 12: Why do we use the `<html>` tag?
**Answer:** `<html>` is the **root element** that wraps the entire HTML document (both `<head>` and `<body>`). Adding `lang="en"` helps screen readers and search engines know the page language.

### Question 13: What is the purpose of `<head>`?
**Answer:** `<head>` holds **metadata** not shown directly on the page — such as the page `<title>`, character set, viewport settings, CSS links, and SEO tags.

### Question 14: What is the purpose of `<body>`?
**Answer:** `<body>` contains everything **visible to the user** inside the browser window, including text, images, forms, buttons, audio, and video.

### Question 15: What is the use of the `<title>` tag?
**Answer:** `<title>` sets the text displayed on the **browser tab**, in bookmarks, and as the clickable title in search engine results.

### Question 16: ⚠️ What is the difference between `<head>` and `<header>`?
**Answer:** `<head>` contains invisible page **metadata** and sits outside `<body>`. `<header>` is a visible **semantic container** inside `<body>` for headings, logos, or navigation bars.

### Question 17: What are block-level elements?
**Answer:** Block-level elements always start on a **new line** and take up the **full available width** of their parent container.

### Question 18: What are inline elements?
**Answer:** Inline elements stay on the **same line** as surrounding content and only take as much width as their content needs.

### Question 19: Give examples of block and inline elements.
**Answer:**
- **Block:** `<div>`, `<p>`, `<h1>`–`<h6>`, `<section>`, `<header>`, `<ul>`, `<li>`, `<form>`
- **Inline:** `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`, `<input>`, `<label>`

### Question 20: ⭐ What is the difference between `<div>` and `<span>`?
**Answer:** `<div>` is a **block-level** generic container used to group sections of layout. `<span>` is an **inline** generic container used to style or wrap part of a line of text.

### Question 21: What are empty or void elements?
**Answer:** Void elements have **no content and no closing tag**. They are self-contained.

### Question 22: Give examples of void elements.
**Answer:** Common void elements are `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`, and `<source>`.

### Question 23: Is HTML case-sensitive?
**Answer:** **No.** HTML tag names and attribute names are case-insensitive (`<DIV>` works like `<div>`), though lowercase is the standard convention.

### Question 24: What are comments in HTML?
**Answer:** Comments are notes ignored by the browser, used to explain code or temporarily disable markup.

**Example:** `<!-- This is a comment -->`

### Question 25: What is nesting in HTML?
**Answer:** Nesting means placing one HTML element inside another. Elements must be closed in **reverse order** of opening (LIFO): `<p><strong>Text</strong></p>`.

## B. Semantic HTML

### Question 26: ⭐ What is semantic HTML?
**Answer:** Semantic HTML uses tags whose names clearly describe their **meaning and role** to both developers and machines (browsers, screen readers, search engines), such as `<header>`, `<nav>`, `<main>`, `<article>`, and `<footer>`.

### Question 27: Why is semantic HTML important?
**Answer:** It makes code **easier to read**, improves **SEO** rankings, and enables **screen readers** to navigate the page properly for visually impaired users.

### Question 28: What is the purpose of `<header>`?
**Answer:** `<header>` represents the introductory area of a page or section, usually holding a logo, heading, or navigation menu.

### Question 29: What is the purpose of `<footer>`?
**Answer:** `<footer>` represents the bottom area of a page or section, typically containing copyright text, contact details, or footer links.

### Question 30: What is the purpose of `<main>`?
**Answer:** `<main>` wraps the **primary, unique content** of the page (excluding repeated headers, navbars, sidebars, and footers).

### Question 31: What is the purpose of `<nav>`?
**Answer:** `<nav>` defines a section containing **major navigation links**, such as the top menu or sidebar links.

### Question 32: What is the purpose of `<section>`?
**Answer:** `<section>` groups related content around a single theme or topic, usually with its own heading (e.g., an "About" or "Registration" section).

### Question 33: What is the purpose of `<article>`?
**Answer:** `<article>` wraps **independent, self-contained content** that makes sense on its own if shared elsewhere — like a blog post, news item, or product card.

### Question 34: ⭐ What is the difference between `<section>` and `<article>`?
**Answer:** A `<section>` groups related parts of a page (dependent on the page), whereas an `<article>` is standalone and reusable independently (like a blog post or comment).

### Question 35: What is the difference between `<div>` and `<section>`?
**Answer:** `<div>` is non-semantic and only used for styling or layout grouping. `<section>` is semantic and tells browsers and screen readers that its contents share a thematic topic.

### Question 36: ⚠️ Can we use multiple `<header>` elements?
**Answer:** **Yes.** You can have one `<header>` for the whole page and additional `<header>` elements inside individual `<article>` or `<section>` tags.

### Question 37: ⚠️ Can we use multiple `<footer>` elements?
**Answer:** **Yes.** Just like `<header>`, a page can have a main `<footer>` plus separate `<footer>` elements inside `<article>` or `<section>` blocks.

### Question 38: Why should we use `<main>`?
**Answer:** It lets screen-reader users **skip directly** to the main content instead of listening to repeated navigation menus, and tells search engines where the core content lives. (Use only **one** visible `<main>` per page.)

### Question 39: What are the advantages of semantic elements?
**Answer:** Better readability, cleaner structure, stronger **SEO**, built-in **accessibility** landmarks, and easier long-term maintenance.

### Question 40: How does semantic HTML help SEO?
**Answer:** Search engine crawlers understand which parts are headings, navigation, main content, and articles, so they index the page more accurately.

### Question 41: How does semantic HTML help accessibility?
**Answer:** Screen readers expose semantic tags as **landmarks** so users can jump straight to `<nav>`, `<main>`, or `<footer>` using keyboard shortcuts.

## C. HTML Forms

### Question 42: What is an HTML form?
**Answer:** An HTML form collects user input (text, email, selections, files) and sends it to a server or JavaScript handler for processing.

### Question 43: Why do we use the `<form>` element?
**Answer:** `<form>` groups input controls together and defines **where** (`action`) and **how** (`method`) the entered data should be submitted.

### Question 44: What is the purpose of the `action` attribute?
**Answer:** `action` specifies the **URL** where the form data is sent when submitted (e.g., `action="/submit"`).

### Question 45: What is the purpose of the `method` attribute?
**Answer:** `method` defines the **HTTP method** used to submit the form — normally `GET` or `POST`.

### Question 46: ⭐ What is the difference between GET and POST?
**Answer:** **GET** appends data to the URL and is meant for fetching/searching. **POST** sends data inside the request body and is meant for creating records or sending sensitive data.

| Feature | GET | POST |
|---|---|---|
| Where data goes | URL query string (`?name=Aryan`) | HTTP request body |
| Visibility | Visible in browser address bar & history | Hidden from address bar |
| Size limit | Limited by URL length | Much larger data allowed |
| Use case | Search, filters, reading data | Login, registration, sensitive data |

### Question 47: What is the default method of an HTML form?
**Answer:** The default method is **`GET`** if no `method` attribute is specified.

### Question 48: What is the difference between GET and POST in terms of security?
**Answer:** **GET** exposes form values in the URL, browser history, and server logs, making it unsafe for passwords. **POST** puts data in the request body — still always use **HTTPS** to encrypt POST data in transit.

### Question 49: What is the purpose of the `<input>` element?
**Answer:** `<input>` is a void form control used to capture user data. Its behavior changes based on the `type` attribute.

### Question 50: What are the different input types in HTML5?
**Answer:** Common HTML5 input types include `text`, `password`, `email`, `number`, `tel`, `date`, `url`, `search`, `radio`, `checkbox`, `file`, `range`, `color`, `submit`, and `reset`.

### Question 51: What is the difference between `text` and `password` input types?
**Answer:** `type="text"` displays typed characters normally. `type="password"` masks typed characters as dots or asterisks so others cannot read them on screen.

### Question 52: What is the purpose of `type="email"`?
**Answer:** It tells the browser to expect an email format (e.g., `user@domain.com`), shows an email keyboard on mobile, and checks basic format on submit.

### Question 53: What is the purpose of `type="number"`?
**Answer:** It restricts entry to numeric values, provides increment/decrement arrows, and supports `min`, `max`, and `step` validation.

### Question 54: What is the purpose of `type="date"`?
**Answer:** It displays a native calendar date-picker widget so users can choose a date in a consistent format (`YYYY-MM-DD`).

### Question 55: What is the purpose of `type="tel"`?
**Answer:** It is designed for telephone numbers and brings up a numeric keypad on mobile devices. Combine it with `pattern` to enforce exact digits.

### Question 56: What is the purpose of `type="radio"`?
**Answer:** Radio buttons let users pick **only one option** from a group sharing the same `name`.

### Question 57: What is the purpose of `type="checkbox"`?
**Answer:** Checkboxes let users toggle **zero, one, or multiple** options independently (such as hobbies or accepting terms).

### Question 58: ⭐ What is the difference between radio buttons and checkboxes?
**Answer:** Radio buttons allow **single selection** within a group. Checkboxes allow **multiple independent selections** (or turning a single option on/off).

### Question 59: ⚠️ Why should radio buttons have the same `name` attribute?
**Answer:** Sharing the same `name` groups them together so the browser knows only **one** option in that group can be selected at a time.

### Question 60: What is the purpose of the `<label>` element?
**Answer:** `<label>` gives a readable name to a form input. Clicking the label also focuses or toggles the linked input, and screen readers announce it.

### Question 61: Why is the `for` attribute used in labels?
**Answer:** The label's `for` attribute matches the input's **`id`** to link them together for clicking and accessibility.

```html
<label for="email">Email:</label>
<input id="email" type="email" name="email" required />
```

### Question 62: What is the purpose of the `name` attribute?
**Answer:** `name` acts as the **key** when form data is submitted to the server (for example, `email=aryan@mail.com`).

### Question 63: ⭐ What is the difference between `id` and `name`?
**Answer:** `id` uniquely identifies an element inside the HTML document (for CSS, JS, and `<label for>`). `name` identifies the form field **key** sent to the server and groups radio buttons.

### Question 64: What is the purpose of the `value` attribute?
**Answer:** `value` sets the initial text in a text input, or the exact data sent to the server for radio buttons, checkboxes, and `<option>` items.

### Question 65: What is the purpose of the `<select>` element?
**Answer:** `<select>` creates a **dropdown list** so users can pick an option from a predefined menu.

### Question 66: What is the purpose of `<option>`?
**Answer:** `<option>` defines each selectable choice inside a `<select>` dropdown.

### Question 67: What is the purpose of `<textarea>`?
**Answer:** `<textarea>` creates a **multi-line** text input field, useful for addresses, comments, or bios.

### Question 68: What is the difference between `<button>` and `<input type="submit">`?
**Answer:** `<input type="submit">` can only show plain text via `value`. `<button>` has an opening and closing tag, so it can hold text, icons, or HTML, and supports `type="submit"`, `button`, or `reset`.

### Question 69: ⚠️ What is the default type of a `<button>` inside a form?
**Answer:** **`submit`**. If you want a button inside a form to *not* submit the form, explicitly set `type="button"`.

### Question 70: What is the purpose of the `placeholder` attribute?
**Answer:** `placeholder` displays a short hint inside an empty input (like `"Enter email"`) that disappears as soon as the user types.

## D. HTML5 Validation

### Question 71: What is form validation?
**Answer:** Form validation checks that user input is **present, complete, and in the right format** before accepting or saving it.

### Question 72: What is client-side validation?
**Answer:** Validation performed in the **browser** (using HTML5 attributes or JavaScript) before the request reaches the server. It gives instant feedback.

### Question 73: What is server-side validation?
**Answer:** Validation performed on the **backend server** (e.g., Express / Mongoose) after receiving the request. It protects the database and business rules.

### Question 74: ⭐ What is the difference between client-side and server-side validation?
**Answer:** Client-side is fast and improves UX, but can be bypassed. Server-side is slightly slower (requires a request) but is **mandatory for security**.

### Question 75: What is the `required` attribute?
**Answer:** `required` prevents form submission if the field is left empty.

### Question 76: What is the `minlength` attribute?
**Answer:** `minlength` sets the **minimum number of characters** allowed in a text/password input (e.g., `minlength="6"`).

### Question 77: What is the `maxlength` attribute?
**Answer:** `maxlength` caps the **maximum number of characters** a user can type into an input.

### Question 78: What is the `min` attribute?
**Answer:** `min` sets the **minimum numeric or date value** allowed (e.g., `min="18"` for age).

### Question 79: What is the `max` attribute?
**Answer:** `max` sets the **maximum numeric or date value** allowed (e.g., `max="60"`).

### Question 80: What is the `pattern` attribute?
**Answer:** `pattern` validates input text against a **regular expression (regex)** before submission.

### Question 81: What is the `step` attribute?
**Answer:** `step` defines the allowed numeric increments for `type="number"` or `range` (e.g., `step="0.5"` or `step="2"`).

### Question 82: ⭐ How can we validate a 10-digit phone number using HTML?
**Answer:** Use `type="tel"` with `pattern="[0-9]{10}"`:
```html
<input type="tel" name="phone" pattern="[0-9]{10}" required placeholder="10-digit number" />
```

### Question 83: How can we make an email field compulsory?
**Answer:** Combine `type="email"` and `required`:
```html
<input type="email" name="email" required />
```

### Question 84: ⚠️ Does `type="email"` verify whether an email address actually exists?
**Answer:** **No.** It only checks basic syntax (like containing `@` and text around it). To verify an email truly exists, the backend must send a verification link or OTP.

### Question 85: ⚠️ Can HTML validation be bypassed?
**Answer:** **Yes.** Anyone can open browser DevTools and remove `required`/`pattern`, add `novalidate`, or send raw requests using Postman or `curl`.

### Question 86: ⭐ Why is server-side validation necessary?
**Answer:** Because client-side validation can be bypassed. Server-side validation guarantees invalid, missing, or malicious data never enters the database.

### Question 87: What happens if we remove the `required` attribute?
**Answer:** The browser allows the form to be submitted even if that field is empty (unless another check like JS or backend validation blocks it).

### Question 88: What is the difference between `required` and `pattern`?
**Answer:** `required` checks that a field is **not empty**. `pattern` checks that a non-empty value **matches a specific regex format**.

### Question 89: Can we apply multiple validation attributes to one input?
**Answer:** **Yes.** For example, `<input type="text" required minlength="3" maxlength="20" pattern="[A-Za-z ]+" />` applies all four checks together.

## E. Accessibility

### Question 90: What is web accessibility?
**Answer:** Web accessibility (a11y) means designing websites so **everyone**, including people with visual, hearing, or motor disabilities, can read and use them effectively.

### Question 91: What is ARIA?
**Answer:** **ARIA** stands for *Accessible Rich Internet Applications*. It provides extra HTML attributes (like `aria-label`, `role`, `aria-live`) that help screen readers understand custom UI elements.

### Question 92: ⭐ What is the purpose of the `alt` attribute?
**Answer:** `alt` provides **alternative text** for an `<img>` when the image fails to load and is read aloud by screen readers.

### Question 93: Why should every form input have a label?
**Answer:** Labels tell both sighted and screen-reader users exactly what data to enter, and clicking the label focuses the input.

### Question 94: What is keyboard accessibility?
**Answer:** It means every interactive control (links, buttons, inputs, menus) can be reached and operated using only the keyboard (`Tab`, `Enter`, `Space`, arrow keys).

### Question 95: What is screen-reader accessibility?
**Answer:** It ensures assistive software can read page structure, headings, labels, buttons, and status messages logically using semantic HTML and ARIA.

### Question 96: Why is semantic HTML useful for screen readers?
**Answer:** Screen readers recognize tags like `<nav>`, `<main>`, `<button>`, and `<h1>` and announce their purpose so users can jump between sections easily.

### Question 97: What is the difference between `alt` and `title`?
**Answer:** `alt` is read by screen readers and displays when an image fails to load. `title` shows a small tooltip on mouse hover and is not a replacement for `alt`.

### Question 98: ⚠️ Why should we not use placeholder text as the only label?
**Answer:** Placeholder text **disappears** once the user starts typing, has low contrast, and is not reliably announced as a proper label by all screen readers.

## F. Practical and Tricky Questions

### Question 99: How would you create a student registration form?
**Answer:** Combine `<form>` with semantic `<label>` elements, validation attributes, and a submit button:
```html
<form action="/register" method="POST">
  <label for="name">Name:</label>
  <input id="name" name="name" type="text" required minlength="3" />
  <label for="email">Email:</label>
  <input id="email" name="email" type="email" required />
  <button type="submit">Register</button>
</form>
```

### Question 100: How would you make the name field compulsory?
**Answer:** Add the `required` attribute: `<input type="text" name="name" required />`.

### Question 101: How would you restrict a password to at least six characters?
**Answer:** Use `type="password"` with `minlength="6"` and `required`:
```html
<input type="password" name="password" required minlength="6" />
```

### Question 102: How would you restrict phone input to exactly 10 digits?
**Answer:** Use `type="tel"` with `pattern="[0-9]{10}"`:
```html
<input type="tel" name="phone" pattern="[0-9]{10}" required />
```

### Question 103: How would you allow only one gender selection?
**Answer:** Use radio buttons with the **same `name`**:
```html
<label><input type="radio" name="gender" value="male" required /> Male</label>
<label><input type="radio" name="gender" value="female" /> Female</label>
```

### Question 104: How would you allow multiple hobbies to be selected?
**Answer:** Use checkboxes (they allow multiple selections independently):
```html
<label><input type="checkbox" name="hobbies" value="coding" /> Coding</label>
<label><input type="checkbox" name="hobbies" value="reading" /> Reading</label>
```

### Question 105: How would you create a dropdown for courses?
**Answer:** Wrap `<option>` tags inside `<select>`:
```html
<select name="course" required>
  <option value="">-- Select Course --</option>
  <option value="bca">BCA</option>
  <option value="mca">MCA</option>
</select>
```

### Question 106: ⚠️ What happens if two radio buttons have different names?
**Answer:** The browser treats them as **separate groups**, so the user can select **both** at the same time instead of just one.

### Question 107: What happens if a form has no `action` attribute?
**Answer:** The form submits its data back to the **current page's URL**.

### Question 108: ⚠️ What happens if the input has no `name` attribute?
**Answer:** Its value is **not included** when the form submits data to the server.

### Question 109: Why is a label better than a placeholder?
**Answer:** A label stays visible while typing, links properly via `for`/`id`, improves screen-reader support, and enlarges the clickable focus area.

### Question 110: ⚠️ What happens if we use GET for a password form?
**Answer:** The password appears in **plain text** inside the browser URL bar, history, bookmarks, and server access logs — a serious security risk.

### Question 111: How would you add an image or video to an HTML page?
**Answer:** Use `<img>` with `src` and `alt` for images, and `<video controls>` with `<source>` for videos:
```html
<img src="campus.jpg" alt="College campus" width="300" />
<video controls width="320">
  <source src="intro.mp4" type="video/mp4" />
</video>
```

### Question 112: What is the difference between `<audio>` and `<video>`?
**Answer:** `<audio>` embeds sound-only media (MP3, WAV, OGG). `<video>` embeds visual video with optional audio (MP4, WebM) and supports `width`/`height`.

### Question 113: What are the `controls`, `autoplay`, `muted` and `loop` attributes?
**Answer:** `controls` shows play/pause/volume buttons; `autoplay` starts playing automatically (usually requires `muted`); `muted` silences audio initially; `loop` replays the media automatically when it ends.

### Question 114: ⚠️ What is the purpose of the `required` attribute in a select element?
**Answer:** When the first `<option>` has an empty value (`value=""`), `required` forces the user to pick a real option before the form can be submitted.

> **One-line Summary (Practical 1):** Use semantic HTML5 tags for structure and accessibility, link every `<label>` to its input with `for`/`id`, add `name` and HTML5 validation attributes, and always back them up with server-side validation.

---
# Practical 2: CSS3, Flexbox, Grid and Responsive Design

## A. CSS Fundamentals

### Question 1: ⭐ What is CSS?
**Answer:** CSS is a stylesheet language used to control the **presentation and layout** of HTML elements — colors, fonts, spacing, borders, Flexbox, Grid, and responsiveness.

### Question 2: What does CSS stand for?
**Answer:** CSS stands for **Cascading Style Sheets**.

### Question 3: Why do we use CSS?
**Answer:** It separates **design from structure** (HTML), makes pages visually appealing and responsive across devices, and lets one stylesheet style many pages consistently.

### Question 4: What is CSS3?
**Answer:** CSS3 is the modern version of CSS that introduced **Flexbox**, **CSS Grid**, **media queries**, **CSS variables**, animations, transitions, gradients, and rounded corners.

### Question 5: ⭐ What are the different ways to apply CSS?
**Answer:** There are three ways:
1. **Inline CSS** (inside the element's `style` attribute)
2. **Internal CSS** (inside `<style>` in `<head>`)
3. **External CSS** (in a separate `.css` file linked with `<link>`)

### Question 6: What is inline CSS?
**Answer:** Styles written directly on an HTML element: `<p style="color: red;">Hi</p>`. Useful only for quick tests; hard to maintain.

### Question 7: What is internal CSS?
**Answer:** Styles placed inside `<style>...</style>` in the `<head>` of a single HTML file. Good for single-page exams/demos.

### Question 8: What is external CSS?
**Answer:** Styles placed in a separate `.css` file and linked via `<link rel="stylesheet" href="style.css" />`. Reusable across multiple HTML pages.

### Question 9: Which CSS method is generally preferred for large projects?
**Answer:** **External CSS**, because it keeps HTML clean, avoids repetition, enables browser caching, and lets one change update the entire site.

### Question 10: What is a CSS selector?
**Answer:** A selector targets the specific HTML element(s) you want to style (for example, `p`, `.card`, `#header`).

### Question 11: What are element selectors?
**Answer:** They select all elements of a given tag name, such as `p { color: blue; }` targeting every `<p>`.

### Question 12: What are class selectors?
**Answer:** They start with a dot (`.`) and style any element with that `class` attribute, e.g., `.card { padding: 16px; }`. Reusable on many elements.

### Question 13: What are ID selectors?
**Answer:** They start with a hash (`#`) and target one unique element by its `id`, e.g., `#navbar { background: black; }`.

### Question 14: ⭐ What is the difference between class and ID?
**Answer:** A **class** (`.`) can be reused on **many elements**. An **ID** (`#`) must be **unique** to one element per page and has higher CSS specificity.

### Question 15: What is a universal selector?
**Answer:** The asterisk `*` matches **every element** on the page. Commonly used for CSS resets:
```css
* { box-sizing: border-box; margin: 0; padding: 0; }
```

### Question 16: What is a grouping selector?
**Answer:** Separating selectors with commas applies the same rule to all of them: `h1, h2, h3 { font-family: sans-serif; }`.

### Question 17: ⭐ What is the difference between `margin` and `padding`?
**Answer:** **`padding`** is space **inside** the border (between content and border). **`margin`** is space **outside** the border (pushing other elements away).

### Question 18: ⭐ What is the CSS box model?
**Answer:** Every HTML element is treated as a rectangular box made of four layers from inside out: **Content → Padding → Border → Margin**.

### Question 19: Explain content, padding, border and margin.
**Answer:**
- **Content:** The text, image, or child elements inside the box.
- **Padding:** Transparent breathing space around the content inside the border.
- **Border:** The visible line surrounding the padding and content.
- **Margin:** Outer transparent space separating the box from neighboring elements.

### Question 20: What is the `border` property?
**Answer:** A shorthand setting border width, style, and color: `border: 2px solid black;`.

### Question 21: What is the `background-color` property?
**Answer:** It fills the area behind an element's content and padding with a solid color (e.g., `background-color: #f1f5f9;`).

### Question 22: What is the `font-size` property?
**Answer:** It controls the size of text, using units like `px`, `rem`, or `em` (e.g., `font-size: 16px;`).

### Question 23: What is the `display` property?
**Answer:** It controls how an element generates a layout box — common values are `block`, `inline`, `inline-block`, `flex`, `grid`, and `none`.

### Question 24: ⚠️ What is the difference between `display: none` and `visibility: hidden`?
**Answer:** `display: none` **removes** the element completely from the layout (takes no space). `visibility: hidden` makes it invisible, but it **still occupies its space**.

### Question 25: What is the difference between relative and absolute units?
**Answer:** **Absolute units** (like `px`) are fixed sizes. **Relative units** (like `%`, `em`, `rem`, `vw`, `vh`) scale based on parent, root font, or screen size.

### Question 26: What are `px`, `%`, `em`, `rem`, `vh` and `vw`?
**Answer:**
- `px`: Fixed pixels.
- `%`: Percentage of the **parent** element.
- `em`: Relative to the **element's/parent's** font size.
- `rem`: Relative to the **root (`<html>`)** font size.
- `vh`: 1% of viewport **height**.
- `vw`: 1% of viewport **width**.

### Question 27: What is CSS specificity?
**Answer:** Specificity is the priority score browsers use when multiple rules target the same element: **Inline > ID (`#`) > Class (`.`) > Element (`p`)**.

### Question 28: What is the CSS cascade?
**Answer:** The cascade decides which style wins when rules conflict, based on **importance (`!important`)**, **specificity**, and **source order** (later rules win on ties).

### Question 29: What is inheritance in CSS?
**Answer:** Some properties (like `color` and `font-family`) pass automatically from parent to child elements. Box properties (like `margin`, `padding`, `border`) do **not** inherit.

## B. Flexbox

### Question 30: ⭐ What is Flexbox?
**Answer:** Flexbox (Flexible Box Layout) is a **1D CSS layout model** for aligning and distributing items along a single row *or* a single column.

### Question 31: Why do we use Flexbox?
**Answer:** It makes navbars, centering, spacing items evenly, and aligning dynamic-sized boxes much simpler than older floats or positioning hacks.

### Question 32: What is a flex container?
**Answer:** The parent element with `display: flex;` applied to it. It controls how its direct children line up.

### Question 33: What is a flex item?
**Answer:** Every **direct child** element inside a flex container automatically becomes a flex item.

### Question 34: What is `display: flex`?
**Answer:** It turns an element into a flex container and places its direct children side by side in a row by default.

### Question 35: What is `flex-direction`?
**Answer:** It sets the **main axis** direction: `row`, `row-reverse`, `column`, or `column-reverse`.

### Question 36: What is the default value of `flex-direction`?
**Answer:** **`row`** (items flow left to right).

### Question 37: What is `justify-content`?
**Answer:** It aligns flex items along the **main axis** (horizontal in `row`, vertical in `column`) — values include `flex-start`, `center`, `space-between`, `space-around`, `space-evenly`.

### Question 38: What is `align-items`?
**Answer:** It aligns flex items along the **cross axis** (vertical in `row`, horizontal in `column`) — values include `stretch`, `center`, `flex-start`, `flex-end`.

### Question 39: What is `align-content`?
**Answer:** It aligns **multiple wrapped lines** of flex items along the cross axis (only works when `flex-wrap: wrap` creates more than one line).

### Question 40: ⭐ What is the difference between `justify-content` and `align-items`?
**Answer:** `justify-content` controls alignment along the **main axis**. `align-items` controls alignment along the **cross axis** (perpendicular to the main axis).

### Question 41: What is `flex-wrap`?
**Answer:** It controls whether items stay on one line (`nowrap`, default) or wrap onto new lines (`wrap`) when the container runs out of space.

### Question 42: What is the purpose of `gap`?
**Answer:** `gap` sets uniform spacing **between** flex or grid items without adding outer margins on the edges.

### Question 43: What is `flex-grow`?
**Answer:** It defines how much a flex item should **grow** to fill leftover space in the container (default `0` = do not grow).

### Question 44: What is `flex-shrink`?
**Answer:** It defines how much a flex item can **shrink** when the container is too small (default `1`).

### Question 45: What is `flex-basis`?
**Answer:** It sets the **initial size** of a flex item before remaining space is distributed (e.g., `flex-basis: 200px`).

### Question 46: What is the difference between row and column direction?
**Answer:** `row` places items horizontally (main axis = horizontal). `column` stacks items vertically (main axis = vertical), swapping the roles of `justify-content` and `align-items`.

### Question 47: ⭐ How can you center an element using Flexbox?
**Answer:** Set `display: flex`, `justify-content: center`, and `align-items: center` on the parent:
```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

### Question 48: ⚠️ What happens if `display: flex` is removed?
**Answer:** The container reverts to normal block layout, children stack vertically, and flex properties like `justify-content`, `align-items`, and `gap` stop working.

## C. CSS Grid

### Question 49: ⭐ What is CSS Grid?
**Answer:** CSS Grid is a **2D CSS layout system** that lets you design layouts with **rows and columns at the same time**.

### Question 50: Why do we use CSS Grid?
**Answer:** It cleanly builds full-page layouts, dashboards, and responsive card galleries without extra wrapper divs.

### Question 51: What is a grid container?
**Answer:** The parent element with `display: grid;`.

### Question 52: What is a grid item?
**Answer:** Any **direct child** inside a grid container.

### Question 53: What is `grid-template-columns`?
**Answer:** It defines the number and width of columns in a grid (e.g., `repeat(3, 1fr)` creates three equal columns).

### Question 54: What is `grid-template-rows`?
**Answer:** It defines the number and height of rows in a grid (e.g., `grid-template-rows: 80px auto 60px;`).

### Question 55: ⭐ What is the `fr` unit?
**Answer:** `fr` stands for **fractional unit**. It divides the **free/available space** in a grid container proportionally.

### Question 56: What does `1fr 1fr 1fr` mean?
**Answer:** It splits the container width into **3 equal columns**, each taking one-third of the available space.

### Question 57: What is the purpose of `grid-gap` or `gap`?
**Answer:** `gap` (the modern name for `grid-gap`) adds equal spacing between grid rows and columns.

### Question 58: What is `grid-column`?
**Answer:** It controls which column lines a grid item starts/ends on or spans across, e.g., `grid-column: span 2;`.

### Question 59: What is `grid-row`?
**Answer:** It controls which row lines a grid item starts/ends on or spans across, e.g., `grid-row: 1 / 3;`.

### Question 60: ⭐ What is the difference between Grid and Flexbox?
**Answer:** **Flexbox** is **1D** (row *or* column). **Grid** is **2D** (rows *and* columns together).

### Question 61: When should we use Grid?
**Answer:** Use Grid for overall page layouts, card galleries, dashboards, and any design requiring strict alignment across both rows and columns.

### Question 62: When should we use Flexbox?
**Answer:** Use Flexbox for navbars, toolbars, button groups, centering content, and single-axis alignment.

### Question 63: Can Grid and Flexbox be used together?
**Answer:** **Yes.** A very common pattern is CSS Grid for the overall page/cards, and Flexbox *inside* the navbar or each card.

### Question 64: How can you create three equal columns using Grid?
**Answer:**
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

## D. Responsive Web Design

### Question 65: ⭐ What is responsive web design?
**Answer:** Building websites that automatically **adapt their layout and sizing** to look clean on desktops, tablets, and mobile phones.

### Question 66: Why is responsive design important?
**Answer:** Most users browse on mobile phones. A responsive site prevents horizontal scrolling, tiny text, and broken layouts across screen sizes.

### Question 67: ⭐ What is a media query?
**Answer:** A CSS rule (`@media`) that applies styles **only when** a device matches a condition such as screen width.

### Question 68: What is the syntax of a media query?
**Answer:**
```css
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

### Question 69: What is `max-width`?
**Answer:** In media queries, `max-width: 768px` applies styles when the screen width is **768px or smaller** (desktop-first approach).

### Question 70: What is `min-width`?
**Answer:** In media queries, `min-width: 768px` applies styles when the screen width is **768px or larger** (mobile-first approach).

### Question 71: What is the difference between `max-width` and `min-width` in media queries?
**Answer:** `max-width` targets screens **up to** a width (smaller devices). `min-width` targets screens **starting from** a width (larger devices).

### Question 72: What is a breakpoint?
**Answer:** A specific screen width where the layout changes (common breakpoints: `480px`/`600px` mobile, `768px` tablet, `1024px+` desktop).

### Question 73: What is mobile-first design?
**Answer:** Writing base CSS for **small mobile screens first**, then adding `@media (min-width: ...)` rules to expand the layout for tablets and desktops.

### Question 74: ⭐ What is the viewport meta tag?
**Answer:** A `<meta>` tag in `<head>` that tells mobile browsers to match the page width to the device screen instead of zooming out:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

### Question 75: Why do we use `width=device-width`?
**Answer:** It sets the CSS layout viewport width equal to the actual device screen width so media queries trigger properly.

### Question 76: What is the purpose of `initial-scale=1.0`?
**Answer:** It sets the initial zoom level to **100%** (no automatic zooming in or out) when the page loads on mobile.

### Question 77: How do you make a three-column layout responsive?
**Answer:** Use `repeat(3, 1fr)` on desktop, `repeat(2, 1fr)` under `768px`, and `1fr` under `480px`.

### Question 78: How do you make a navigation bar vertical on mobile?
**Answer:** Inside a mobile media query, change `.navbar` to `flex-direction: column;`.

### Question 79: What happens when a screen width becomes smaller than a media-query breakpoint?
**Answer:** For a `max-width` query, the browser **immediately activates** the CSS rules inside that `@media` block and updates the layout.

### Question 80: What is the difference between fixed and fluid layouts?
**Answer:** **Fixed layouts** use rigid pixel widths (e.g., `width: 1200px`) and overflow small screens. **Fluid layouts** use relative units (`%`, `fr`, `vw`) that stretch and shrink smoothly.

## E. Practical and Tricky Questions

### Question 81: How would you create a navigation bar using Flexbox?
**Answer:**
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
}
```

### Question 82: How would you create three cards using Grid?
**Answer:** Wrap three `<div class="card">` elements in a parent styled with `display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px;`.

### Question 83: How would you change three columns into one column on mobile?
**Answer:**
```css
@media (max-width: 600px) {
  .grid { grid-template-columns: 1fr; }
}
```

### Question 84: How would you center a div horizontally and vertically?
**Answer:** On the parent: `display: flex; justify-content: center; align-items: center; min-height: 100vh;` (or with Grid: `display: grid; place-items: center;`).

### Question 85: ⚠️ What happens if `justify-content` is used without Flexbox?
**Answer:** **Nothing happens** (unless the parent is `display: grid`). `justify-content` is ignored on normal `block` elements.

### Question 86: ⚠️ What happens if `grid-template-columns` is not specified?
**Answer:** Grid defaults to a **single column** (`1fr`), stacking all grid items vertically.

### Question 87: What does `1fr` mean?
**Answer:** One equal share (fraction) of the **available space** inside the grid container.

### Question 88: ⚠️ Can Flexbox create multiple rows?
**Answer:** **Yes**, if you set `flex-wrap: wrap;` on the container. However, rows align independently — for strict row-and-column alignment, use CSS Grid.

### Question 89: ⚠️ Is Grid better than Flexbox?
**Answer:** **Neither is universally better.** They solve different problems: Flexbox for 1D alignment, Grid for 2D layouts.

### Question 90: How would you hide an element on mobile?
**Answer:**
```css
@media (max-width: 600px) {
  .desktop-only { display: none; }
}
```

### Question 91: ⚠️ What is the difference between `width: 100%` and `100vw`?
**Answer:** `100%` fills the **parent container** without causing scrollbar overflow. `100vw` is 100% of the **entire viewport width**, which can trigger horizontal overflow if a vertical scrollbar is visible.

### Question 92: Why is the viewport meta tag important?
**Answer:** Without it, mobile browsers pretend the screen is ~980px wide and shrink the whole site, breaking `@media` queries.

### Question 93: What is the difference between `display: flex` and `display: grid`?
**Answer:** `display: flex` lays items out in **one direction** (row or column). `display: grid` creates a **two-dimensional matrix** of rows and columns.

### Question 94: How would you create a responsive image?
**Answer:**
```css
img {
  max-width: 100%;
  height: auto;
}
```

### Question 95: How would you make a website responsive without using a framework?
**Answer:** Include the **viewport meta tag**, use **relative units** (`%`, `fr`, `rem`), build layouts with **Flexbox/Grid**, add **`max-width: 100%`** on images, and adjust columns with **`@media` queries**.

> **One-line Summary (Practical 2):** Use the box model for spacing, Flexbox for 1D alignment, CSS Grid for 2D cards/layouts, and the viewport meta tag + `@media` queries for responsive screens.

---
# Practical 3: JavaScript ES6, Arrays, Objects and DOM

## A. JavaScript Fundamentals

### Question 1: ⭐ What is JavaScript?
**Answer:** JavaScript is a high-level, interpreted programming language used to add **interactivity, logic, and dynamic behavior** to web pages (and also build servers with Node.js).

### Question 2: Is JavaScript the same as Java?
**Answer:** **No.** They are completely different languages. Java is statically typed and compiled to bytecode; JavaScript is dynamically typed and runs in browsers and Node.js.

### Question 3: What is ECMAScript?
**Answer:** ECMAScript (ES) is the **official standard specification** that defines how JavaScript should work across browsers and runtimes.

### Question 4: What is ES6?
**Answer:** ES6 (ECMAScript 2015) is a major update to JavaScript that introduced modern syntax like `let`, `const`, arrow functions, destructuring, spread/rest, template literals, classes, and Promises.

### Question 5: ⭐ What are the important features introduced in ES6?
**Answer:** `let` and `const`, **arrow functions**, **template literals**, **destructuring**, **spread/rest (`...`)**, **default parameters**, **Promises**, **modules (`import`/`export`)**, and **classes**.

### Question 6: What is a variable?
**Answer:** A variable is a **named container** in memory used to store data values (like a student's name or marks).

### Question 7: ⭐ What is the difference between `var`, `let` and `const`?
**Answer:**

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function-scoped | Block-scoped | Block-scoped |
| Re-declare in same scope | Allowed | Not allowed | Not allowed |
| Re-assign | Allowed | Allowed | Not allowed |
| Hoisting | Hoisted as `undefined` | Hoisted (Temporal Dead Zone) | Hoisted (Temporal Dead Zone) |

### Question 8: What is variable scope?
**Answer:** Scope defines **where in the code** a variable can be accessed and used.

### Question 9: What is global scope?
**Answer:** A variable declared outside all functions and blocks is in global scope and can be accessed anywhere in the file.

### Question 10: What is function scope?
**Answer:** A variable declared with `var` inside a function is accessible only inside that function (even outside inner `if`/`for` blocks).

### Question 11: What is block scope?
**Answer:** Variables declared with `let` or `const` inside `{ }` (like `if` or `for`) exist **only inside those curly braces**.

### Question 12: ⚠️ What is hoisting?
**Answer:** Hoisting is JavaScript's behavior of moving **declarations** to the top of their scope before execution. Function declarations can be called before they appear; `var` is initialized to `undefined`; `let`/`const` stay in the Temporal Dead Zone until their line executes.

### Question 13: What are JavaScript data types?
**Answer:** JavaScript has **primitive** types (single values) and **non-primitive** (reference) types (collections/objects).

### Question 14: What are primitive data types?
**Answer:** `String`, `Number`, `Boolean`, `Undefined`, `Null`, `BigInt`, and `Symbol`.

### Question 15: What are non-primitive data types?
**Answer:** `Object`, `Array`, and `Function` (stored by reference).

### Question 16: ⭐ What is the difference between `null` and `undefined`?
**Answer:** **`undefined`** means a variable has been declared but **not assigned a value yet**. **`null`** is an **intentional empty value** assigned by the programmer.

### Question 17: What is `NaN`?
**Answer:** `NaN` stands for **Not-a-Number**. It appears when a numeric operation fails, such as `Number("abc")` or `0 / 0`.

### Question 18: ⭐ What is the difference between `==` and `===`?
**Answer:** `==` (loose equality) compares values **after type conversion** (`5 == "5"` is `true`). `===` (strict equality) compares **both value and data type** (`5 === "5"` is `false`). Always prefer `===`.

### Question 19: What are arithmetic operators?
**Answer:** `+` (add), `-` (subtract), `*` (multiply), `/` (divide), `%` (remainder), `**` (exponent), `++` (increment), `--` (decrement).

### Question 20: What are logical operators?
**Answer:** `&&` (AND — both true), `||` (OR — at least one true), and `!` (NOT — reverses boolean).

### Question 21: What is the ternary operator?
**Answer:** A shorthand `if-else`: `condition ? valueIfTrue : valueIfFalse`.
```javascript
const status = marks >= 40 ? "Pass" : "Fail";
```

### Question 22: What is a function?
**Answer:** A reusable block of code designed to perform a specific task when called.

### Question 23: What is a function declaration?
**Answer:** A named function defined with the `function` keyword. It is **hoisted**, so it can be called before its line in code:
```javascript
function add(a, b) { return a + b; }
```

### Question 24: What is a function expression?
**Answer:** A function assigned to a variable. It is **not hoisted** before initialization:
```javascript
const add = function (a, b) { return a + b; };
```

### Question 25: What is an arrow function?
**Answer:** Shorter ES6 syntax for writing functions:
```javascript
const add = (a, b) => a + b;
```

### Question 26: ⭐ What is the difference between a normal function and an arrow function?
**Answer:** Arrow functions have shorter syntax, support implicit return, do **not** have their own `this` binding (they inherit `this` from the outer scope), and do not have their own `arguments` object.

### Question 27: What is a callback function?
**Answer:** A function passed as an **argument** to another function to be executed later (e.g., inside `map()`, `filter()`, or `addEventListener()`).

### Question 28: What is an anonymous function?
**Answer:** A function without a name, commonly used inline as a callback: `btn.addEventListener("click", () => console.log("Clicked"))`.

### Question 29: What is a template literal?
**Answer:** A string enclosed in backticks (`` ` ` ``) that supports multi-line text and embedded expressions using `${}`.

### Question 30: What is string interpolation?
**Answer:** Inserting variables or expressions directly inside a template literal:
```javascript
const name = "Aryan";
console.log(`Hello, ${name}!`);
```

## B. Arrays

### Question 31: What is an array?
**Answer:** An ordered list used to store multiple values inside a single variable, wrapped in square brackets `[ ]`.

### Question 32: How do you create an array in JavaScript?
**Answer:** `const students = ["Aryan", "Riya", "Kabir"];`

### Question 33: What is an array index?
**Answer:** The numeric position of an element inside an array, used to read or update it (`students[0]` is `"Aryan"`).

### Question 34: Does array indexing start from zero?
**Answer:** **Yes.** JavaScript arrays are **0-indexed** — the last element is at `arr[arr.length - 1]`.

### Question 35: What is the `length` property?
**Answer:** It returns the total number of elements currently inside the array.

### Question 36: What is `push()`?
**Answer:** Adds one or more elements to the **end** of an array and returns the new length.

### Question 37: What is `pop()`?
**Answer:** Removes and returns the **last** element of an array.

### Question 38: What is `shift()`?
**Answer:** Removes and returns the **first** element of an array (shifting remaining elements left).

### Question 39: What is `unshift()`?
**Answer:** Adds one or more elements to the **beginning** of an array and returns the new length.

### Question 40: What is `splice()`?
**Answer:** **Modifies the original array** by adding, removing, or replacing elements at a given index: `arr.splice(startIndex, deleteCount, ...newItems)`.

### Question 41: What is `slice()`?
**Answer:** Returns a **shallow copy** of a portion of an array (`arr.slice(start, end)`) **without modifying** the original array.

### Question 42: ⭐ What is the difference between `slice()` and `splice()`?
**Answer:** `slice()` **does not mutate** the original array and returns the copied portion. `splice()` **mutates** the original array to add or remove items.

### Question 43: What is `forEach()`?
**Answer:** Runs a callback once for each array item. It **always returns `undefined`** — use it for side effects like logging.

### Question 44: ⭐ What is `map()`?
**Answer:** Transforms every element using a callback and returns a **new array** of the same length.
```javascript
const doubled = [1, 2, 3].map((x) => x * 2); // [2, 4, 6]
```

### Question 45: ⭐ What is `filter()`?
**Answer:** Returns a **new array** containing only elements for which the callback returns `true`.
```javascript
const big = [1, 2, 3, 4].filter((x) => x > 2); // [3, 4]
```

### Question 46: What is `find()`?
**Answer:** Returns the **first single element** that matches the condition (or `undefined` if none match).

### Question 47: What is `reduce()`?
**Answer:** Reduces an entire array down to a **single value** (like a sum) using an accumulator:
```javascript
const sum = [10, 20, 30].reduce((acc, n) => acc + n, 0); // 60
```

### Question 48: ⭐ What is the difference between `map()` and `forEach()`?
**Answer:** `map()` returns a **new transformed array** (chainable). `forEach()` returns **`undefined`** and is only for running code per element.

### Question 49: ⭐ What is the difference between `filter()` and `find()`?
**Answer:** `filter()` returns an **array of all matches**. `find()` returns only the **first matching element** (or `undefined`).

### Question 50: Does `map()` modify the original array?
**Answer:** **No.** It creates and returns a brand-new array.

### Question 51: Does `filter()` modify the original array?
**Answer:** **No.** It returns a new array containing only the matching items.

### Question 52: What is the difference between `push()` and `unshift()`?
**Answer:** `push()` adds elements to the **end** of the array; `unshift()` adds elements to the **start** of the array.

### Question 53: How do you sort an array?
**Answer:** Use `sort()`. For strings: `names.sort()`. For numbers, always pass a compare function: `nums.sort((a, b) => a - b)` (ascending) because default `sort()` compares as strings!

### Question 54: How do you reverse an array?
**Answer:** Call `arr.reverse()` (mutates the original array) or `[...arr].reverse()` to keep the original intact.

### Question 55: How do you check whether an array contains an element?
**Answer:** Use `arr.includes(value)`, which returns `true` or `false`.

### Question 56: What is `includes()`?
**Answer:** A method on both arrays and strings that returns `true` if the specified value/substring is found, otherwise `false`.

## C. Objects

### Question 57: What is an object in JavaScript?
**Answer:** A collection of related **key–value pairs** representing an entity (such as a student with name, age, and course).

### Question 58: How do you create an object?
**Answer:**
```javascript
const student = { name: "Aryan", age: 21, course: "MCA" };
```

### Question 59: What are properties and methods?
**Answer:** **Properties** are data values stored on an object (`student.name`). **Methods** are functions stored as properties on an object (`student.greet()`).

### Question 60: How do you access object properties?
**Answer:** Using **dot notation** (`student.name`) or **bracket notation** (`student["name"]`).

### Question 61: What is dot notation?
**Answer:** Accessing properties with a dot: `student.age`. Simple and preferred when the key name is fixed and valid.

### Question 62: What is bracket notation?
**Answer:** Accessing properties with square brackets and a string/variable: `student[key]` or `student["first-name"]`.

### Question 63: What is the difference between dot and bracket notation?
**Answer:** Dot notation only works with literal identifier names. Bracket notation works with **dynamic variable keys** and keys containing spaces or hyphens.

### Question 64: How do you add a property to an object?
**Answer:** Assign to a new key: `student.email = "aryan@mail.com";`.

### Question 65: How do you delete an object property?
**Answer:** Use the `delete` keyword: `delete student.age;`.

### Question 66: ⭐ What is object destructuring?
**Answer:** Extracting properties directly into variables:
```javascript
const { name, course } = student;
```

### Question 67: ⭐ What is the spread operator?
**Answer:** `...` **expands** an array or object into individual elements/properties — great for copying or merging without mutation:
```javascript
const copy = { ...student, age: 22 };
```

### Question 68: What is the rest operator?
**Answer:** `...` **collects** remaining function arguments or destructured properties into an array/object:
```javascript
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }
```

### Question 69: ⚠️ What is the difference between spread and rest?
**Answer:** Same `...` syntax, opposite jobs: **Spread** *expands* values (in calls, arrays, objects). **Rest** *gathers* remaining values (in function parameters or destructuring).

### Question 70: What is an array of objects?
**Answer:** An array where every element is an object — the standard way APIs return lists of records:
```javascript
const students = [{ name: "Aryan", age: 21 }, { name: "Riya", age: 22 }];
```

### Question 71: How do you access an object inside an array?
**Answer:** Combine array index and dot notation: `students[0].name` gives `"Aryan"`.

### Question 72: ⭐ What is JSON?
**Answer:** JSON (**JavaScript Object Notation**) is a lightweight, text-based data format used to send data between frontend, backend, and databases.

### Question 73: ⭐ What is the difference between a JavaScript object and JSON?
**Answer:** A JS object lives in memory and can hold functions and unquoted keys. **JSON** is a **string** format where all keys and strings must use **double quotes**, and functions are not allowed.

### Question 74: What does `JSON.stringify()` do?
**Answer:** Converts a JavaScript object or array into a **JSON string** (used before sending data in `fetch()` body or saving to `localStorage`).

### Question 75: What does `JSON.parse()` do?
**Answer:** Converts a **JSON string** back into a usable JavaScript object or array.

## D. DOM Manipulation

### Question 76: ⭐ What is DOM?
**Answer:** DOM is a programming interface that turns an HTML document into a **tree of objects** so JavaScript can read, add, update, or remove elements dynamically.

### Question 77: What does DOM stand for?
**Answer:** **Document Object Model**.

### Question 78: What is the DOM tree?
**Answer:** The parent–child hierarchy representing HTML elements, starting from `document` → `html` → `head`/`body` → headings, divs, text, etc.

### Question 79: How does JavaScript interact with HTML?
**Answer:** Through the global `document` object — selecting elements, changing text/styles/attributes, creating or removing nodes, and listening to events.

### Question 80: What is `document`?
**Answer:** The root browser object representing the entire loaded HTML page.

### Question 81: What is `getElementById()`?
**Answer:** Selects the single element whose `id` matches the given string: `document.getElementById("title")`.

### Question 82: What is `querySelector()`?
**Answer:** Selects the **first** element matching any CSS selector (`#id`, `.class`, `div p`).

### Question 83: What is `querySelectorAll()`?
**Answer:** Returns a `NodeList` of **all** elements matching a CSS selector.

### Question 84: What is the difference between `getElementById()` and `querySelector()`?
**Answer:** `getElementById("box")` only accepts an ID name (no `#`). `querySelector("#box")` accepts **any CSS selector** (ID, class, tag, attribute).

### Question 85: What is `innerHTML`?
**Answer:** Gets or sets the **HTML markup** inside an element (parses tags like `<b>Hi</b>`).

### Question 86: What is `textContent`?
**Answer:** Gets or sets only the **plain text** inside an element (treats HTML tags as literal characters).

### Question 87: ⭐ What is the difference between `innerHTML` and `textContent`?
**Answer:** `innerHTML` parses HTML tags (risks **XSS** if given untrusted user input). `textContent` inserts **safe plain text** only and is faster.

### Question 88: What is `createElement()`?
**Answer:** Creates a new HTML element node in memory (e.g., `const li = document.createElement("li");`).

### Question 89: What is `appendChild()`?
**Answer:** Inserts a created node as the **last child** inside a parent element: `ul.appendChild(li);`.

### Question 90: What is `remove()`?
**Answer:** Directly removes an element from the DOM: `li.remove();`.

### Question 91: What is `classList`?
**Answer:** A property giving easy methods to inspect and update an element's CSS classes without overwriting existing ones.

### Question 92: What are `add()`, `remove()` and `toggle()` in `classList`?
**Answer:** `add("active")` adds a class; `remove("active")` removes it; `toggle("active")` adds it if missing and removes it if already present.

### Question 93: What is an event?
**Answer:** An action that happens in the browser — such as `click`, `input`, `change`, `submit`, or `keydown`.

### Question 94: What is an event listener?
**Answer:** A callback function waiting to run whenever a specific event occurs on an element.

### Question 95: What is `addEventListener()`?
**Answer:** Attaches an event handler to an element cleanly:
```javascript
btn.addEventListener("click", () => console.log("Clicked"));
```

### Question 96: What is `onclick`?
**Answer:** An event property (`btn.onclick = fn`) or inline HTML attribute used to attach a single click handler.

### Question 97: What is the difference between `onclick` and `addEventListener()`?
**Answer:** `onclick` only keeps **one** handler (a second assignment overwrites the first). `addEventListener()` allows **multiple** handlers on the same event and supports options like capturing.

### Question 98: What is the event object?
**Answer:** The object (`e` or `event`) automatically passed into every event handler containing details about the event (target element, key pressed, mouse position, etc.).

### Question 99: What is `event.target`?
**Answer:** The exact HTML element that **triggered** the event (for example, the specific `<input>` or `<button>` clicked).

### Question 100: What is the `value` property of an input?
**Answer:** Returns or sets the current text entered inside an `<input>`, `<select>`, or `<textarea>`.

### Question 101: What is form submission?
**Answer:** The `submit` event fired when a user clicks a submit button or presses Enter inside a form. By default, it reloads the page.

### Question 102: ⭐ What is `preventDefault()`?
**Answer:** Stops the browser's default action — most commonly used in forms (`e.preventDefault()`) to **prevent page reload** so JS or React can handle the submit.

### Question 103: What is event bubbling?
**Answer:** When an event fires on a child element and then **bubbles upward** through its parent, grandparent, and `document` unless stopped with `stopPropagation()`.

### Question 104: What is event delegation?
**Answer:** Attaching **one** event listener to a parent (like `<ul>`) instead of every child (`<li>`), and checking `event.target` to see which child was clicked.

## E. Practical and Tricky Questions

### Question 105: How do you add a new student to an array?
**Answer:** `students.push("Neha");` (or immutably: `const updated = [...students, "Neha"];`).

### Question 106: How do you display array elements in an HTML list?
**Answer:**
```javascript
list.innerHTML = students.map((s) => `<li>${s}</li>`).join("");
```

### Question 107: How do you add an object to an array?
**Answer:** `students.push({ name: "Neha", age: 21 });`.

### Question 108: How do you delete an element from an array?
**Answer:** Immutably with `filter()`: `students = students.filter((s) => s.id !== targetId);` (or by index with `splice(index, 1)`).

### Question 109: How do you filter students by age?
**Answer:** `const adults = students.filter((s) => s.age >= 20);`.

### Question 110: How do you display only student names?
**Answer:** `const names = students.map((s) => s.name);`.

### Question 111: How do you convert names to uppercase using `map()`?
**Answer:** `const upper = names.map((n) => n.toUpperCase());`.

### Question 112: How do you count the number of students?
**Answer:** Read `students.length`.

### Question 113: How do you clear an input after form submission?
**Answer:** `input.value = "";` (in React: `setName("");`).

### Question 114: What happens if you use `innerHTML = ""`?
**Answer:** It **clears all child elements and text** inside that container.

### Question 115: What happens if you forget to call a function?
**Answer:** Writing `greet` without `()` only references the function object — its body **does not execute**.

### Question 116: ⚠️ What happens if an element ID does not exist?
**Answer:** `document.getElementById("missing")` returns **`null`**. Trying to read `.textContent` or `.value` on it throws a `TypeError: Cannot read properties of null`.

### Question 117: What happens if you use `const` and try to reassign it?
**Answer:** JavaScript throws a **`TypeError: Assignment to constant variable`**.

### Question 118: ⚠️ Can you modify the properties of an object declared with `const`?
**Answer:** **Yes.** `const` only prevents reassigning the *variable binding* — you can still update `obj.name = "Riya"` or `arr.push(4)`.

### Question 119: What does `return` do?
**Answer:** Immediately **stops** a function and sends a value back to the caller.

### Question 120: What is the difference between `return` and `console.log()`?
**Answer:** `console.log()` only **prints** to the developer console for debugging. `return` actually **gives the value back** so other code can use it.

### Question 121: ⚠️ What happens if `map()` is used without returning anything?
**Answer:** It produces a new array filled with **`undefined`** values (one for each element).

### Question 122: What is the output of `[1,2,3].map(x => x * 2)`?
**Answer:** **`[2, 4, 6]`**.

### Question 123: What is the output of `[1,2,3].filter(x => x > 1)`?
**Answer:** **`[2, 3]`**.

### Question 124: ⚠️ What is the output of `[1,2,3].forEach(x => x * 2)`?
**Answer:** **`undefined`**, because `forEach()` never returns a new array.

### Question 125: ⭐ Why should `textContent` be preferred over `innerHTML` when inserting plain user-provided text?
**Answer:** Because `innerHTML` executes/renders injected HTML tags and scripts (**Cross-Site Scripting / XSS** risk), whereas `textContent` displays user input strictly as safe plain text.

> **One-line Summary (Practical 3):** Prefer `const`/`let`, `===`, and `map()`/`filter()`/`reduce()`, use `textContent` for safe DOM updates, and call `e.preventDefault()` on forms.

---
# Practical 4: Promises, Async/Await, JSON and Fetch API

## A. Asynchronous JavaScript

### Question 1: What is synchronous programming?
**Answer:** Code runs **line by line, one task at a time**. Each line waits for the previous line to finish before running.

### Question 2: ⭐ What is asynchronous programming?
**Answer:** Long-running tasks (like API calls or timers) start in the background so the rest of the program **keeps running without freezing**.

### Question 3: What is the difference between synchronous and asynchronous execution?
**Answer:** Synchronous waits for each step to complete (blocks execution). Asynchronous starts slow work and handles the result later via callbacks, Promises, or `async/await`.

### Question 4: What is blocking code?
**Answer:** Code that stops the main thread from doing anything else (like heavy loops or synchronous file reads) until it finishes.

### Question 5: What is non-blocking code?
**Answer:** Code that lets the program handle other clicks, renders, or requests while waiting for slow I/O like `fetch()`.

### Question 6: ⭐ What is a Promise?
**Answer:** A Promise is a JavaScript object representing the **eventual result** (success or failure) of an asynchronous operation.

```javascript
const p = new Promise((resolve, reject) => {
  const ok = true;
  if (ok) resolve("Success!");
  else reject("Failed!");
});
```

### Question 7: Why do we use Promises?
**Answer:** To avoid deeply nested callbacks (**callback hell**), handle async results cleanly, and centralize error handling with `.catch()`.

### Question 8: ⭐ What are the three states of a Promise?
**Answer:**
1. **Pending** (still running)
2. **Fulfilled** (completed successfully with a value)
3. **Rejected** (failed with an error reason)

### Question 9: What is pending?
**Answer:** The initial state when the async task has started but has not resolved or rejected yet.

### Question 10: What is fulfilled?
**Answer:** The state when `resolve(value)` is called — the operation succeeded.

### Question 11: What is rejected?
**Answer:** The state when `reject(error)` is called — the operation failed.

### Question 12: What is `.then()`?
**Answer:** A method that runs when a Promise is **fulfilled**, receiving the resolved value.

### Question 13: What is `.catch()`?
**Answer:** A method that runs when a Promise is **rejected** (or an error is thrown in an earlier `.then()`).

### Question 14: What is `.finally()`?
**Answer:** A method that runs **always** after a Promise settles — whether fulfilled or rejected (great for hiding a loading spinner).

### Question 15: What is the difference between resolve and reject?
**Answer:** `resolve(data)` marks the Promise as **fulfilled** and passes the result to `.then()`. `reject(err)` marks it as **rejected** and passes the error to `.catch()`.

### Question 16: What is Promise chaining?
**Answer:** Linking multiple `.then()` calls one after another because each `.then()` returns a new Promise — useful for sequential async steps like `fetch().then(r => r.json()).then(data => ...)`.

### Question 17: What is `Promise.all()`?
**Answer:** Runs multiple Promises in parallel and resolves with an array of all results — or **rejects immediately** if *any* Promise rejects.

### Question 18: What is `Promise.race()`?
**Answer:** Returns a Promise that settles as soon as the **first** input Promise settles (whether fulfilled or rejected).

### Question 19: What is `Promise.allSettled()`?
**Answer:** Waits for **all** Promises to finish (even if some fail) and returns an array of status objects (`fulfilled`/`rejected`).

### Question 20: What happens if a Promise is rejected?
**Answer:** Execution skips remaining `.then()` blocks and jumps to the nearest `.catch()` (or `catch` block in `try/catch`). Without one, you get an **unhandled promise rejection**.

### Question 21: What is error handling in asynchronous JavaScript?
**Answer:** Catching failures from async tasks using `.catch()` on Promise chains or `try { await ... } catch (err) { ... }` in `async` functions.

## B. Async/Await

### Question 22: What is `async`?
**Answer:** A keyword placed before a function so it can use `await` inside and **automatically returns a Promise**.

### Question 23: What is `await`?
**Answer:** A keyword that **pauses execution inside an `async` function** until a Promise settles, then unwraps its resolved value.

### Question 24: ⭐ Why do we use `async/await`?
**Answer:** It makes asynchronous code read cleanly **top-to-bottom like synchronous code**, avoiding nested `.then()` chains.

### Question 25: ⚠️ What does an `async` function return?
**Answer:** It **always returns a Promise**, even if you return a plain value like `return 5;`.

### Question 26: Can `await` be used outside an `async` function?
**Answer:** In normal scripts/functions, **No** — it causes a `SyntaxError`. (Only ES module top-level supports top-level `await`.)

### Question 27: ⚠️ What happens if we forget to use `await`?
**Answer:** You get a **`Promise { <pending> }`** object instead of the actual data (e.g., `res.json()` returns a Promise, not an array).

### Question 28: ⚠️ Does `await` block the entire browser?
**Answer:** **No.** It pauses only the current `async` function while the browser stays responsive to clicks and animations.

### Question 29: ⭐ What is the difference between `async/await` and `.then()`?
**Answer:** Both work on Promises under the hood. `.then()` uses callback chaining; `async/await` uses cleaner linear syntax with standard `try/catch` error handling.

### Question 30: What is `try/catch`?
**Answer:** Code in `try` runs normally; if any error occurs or an awaited Promise rejects, control jumps to `catch (err)` so the app handles it gracefully instead of crashing.

### Question 31: Why is `finally` used?
**Answer:** The `finally` block runs whether `try` succeeded or `catch` ran — ideal for cleanup tasks like `setLoading(false)`.

### Question 32: Can we use multiple `await` statements in one function?
**Answer:** **Yes.** For example:
```javascript
const res = await fetch(url);
const data = await res.json();
```

### Question 33: What is the difference between sequential and parallel asynchronous execution?
**Answer:** **Sequential** awaits tasks one after another (slower if independent). **Parallel** starts them together with `Promise.all([task1(), task2()])` so total time equals the slowest task.

## C. Fetch API and HTTP

### Question 34: ⭐ What is Fetch API?
**Answer:** A built-in browser (and modern Node.js) function used to make **HTTP requests** to APIs and servers and receive responses.

### Question 35: Why do we use `fetch()`?
**Answer:** To load dynamic data from backend/public APIs (`GET`) or send form data to servers (`POST`, `PUT`, `DELETE`) without reloading the page.

### Question 36: What does `fetch()` return?
**Answer:** A **Promise** that resolves to a **`Response`** object.

### Question 37: What is an API?
**Answer:** **Application Programming Interface** — a set of rules and endpoints allowing two software systems (like React and Express) to talk to each other.

### Question 38: ⭐ What is a REST API?
**Answer:** An API designed around **resources (URLs)** and standard **HTTP methods** (`GET`, `POST`, `PUT`, `DELETE`), usually exchanging JSON data.

### Question 39: What is an endpoint?
**Answer:** A specific API URL where a resource is accessed, such as `GET /api/students` or `DELETE /api/tasks/12`.

### Question 40: What is an HTTP request?
**Answer:** A message sent by the client containing a **method**, **URL**, **headers**, and an optional **body** (JSON data).

### Question 41: What is an HTTP response?
**Answer:** The reply sent back by the server containing a **status code**, **headers**, and a **body** (usually JSON).

### Question 42: What are HTTP methods?
**Answer:** Verbs describing the action to perform: `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`.

### Question 43: What is `GET`?
**Answer:** Fetches/reads data from the server without changing it.

### Question 44: What is `POST`?
**Answer:** Sends new data to the server to **create** a resource.

### Question 45: What is `PUT`?
**Answer:** **Replaces** an existing resource completely with the new data sent.

### Question 46: What is `PATCH`?
**Answer:** **Partially updates** only the specific fields sent for an existing resource.

### Question 47: What is `DELETE`?
**Answer:** Removes an existing resource from the server.

### Question 48: ⭐ What is the difference between `PUT` and `PATCH`?
**Answer:** `PUT` replaces the **entire record** (missing fields may be overwritten). `PATCH` updates **only the provided fields**.

### Question 49: What is a status code?
**Answer:** A 3-digit number returned in every HTTP response indicating whether the request succeeded, failed due to client input, or failed on the server.

### Question 50: What does status code `200` mean?
**Answer:** **OK** — request succeeded.

### Question 51: What does status code `201` mean?
**Answer:** **Created** — a new resource was successfully created (used for `POST`).

### Question 52: What does status code `400` mean?
**Answer:** **Bad Request** — client sent invalid or missing data.

### Question 53: What does status code `401` mean?
**Answer:** **Unauthorized** — authentication required (missing or invalid login/token).

### Question 54: What does status code `403` mean?
**Answer:** **Forbidden** — authenticated, but not allowed to access this resource (e.g., wrong role).

### Question 55: What does status code `404` mean?
**Answer:** **Not Found** — the requested URL or record does not exist.

### Question 56: What does status code `500` mean?
**Answer:** **Internal Server Error** — an unexpected bug or crash occurred on the server.

### Question 57: What is `response.ok`?
**Answer:** A boolean property on the `Response` object that is `true` for status codes **200–299** and `false` otherwise (like `404` or `500`).

### Question 58: ⚠️ Does `fetch()` reject automatically for HTTP 404?
**Answer:** **No!** `fetch()` only rejects on **network failures** (no internet, DNS error). For `404`/`500`, it resolves with `response.ok === false`.

### Question 59: ⭐ Why should we check `response.ok`?
**Answer:** To explicitly throw an error on HTTP failures (`404`, `500`) so they enter your `catch` block instead of silently trying to parse an error page as data.

### Question 60: What does `response.json()` do?
**Answer:** Reads the response body stream and **parses it from JSON text** into a JavaScript object or array.

### Question 61: Is `response.json()` synchronous or asynchronous?
**Answer:** **Asynchronous** — it returns a Promise, so you must `await response.json()`.

### Question 62: What is the difference between request JSON and response JSON?
**Answer:** **Request JSON** is data the client sends to the server (`JSON.stringify(body)`). **Response JSON** is data the server sends back (`await res.json()`).

### Question 63: What is a public API?
**Answer:** An open API accessible over the internet (sometimes needing an API key) for testing or external data.

### Question 64: What is JSONPlaceholder?
**Answer:** A free fake REST API (`https://jsonplaceholder.typicode.com`) that returns sample users, posts, and todos for learning and practical exams.

## D. Practical and Tricky Questions

### Question 65: How do you fetch data from an API?
**Answer:**
```javascript
async function loadUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  console.log(data);
}
```

### Question 66: How do you display fetched data on a webpage?
**Answer:** Map the array into HTML list items and assign to the container (`list.innerHTML = users.map(u => `<li>${u.name}</li>`).join("")`), or in React store in state and `.map()` in JSX.

### Question 67: How do you handle API errors?
**Answer:** Wrap `fetch()` in `try/catch`, check `if (!res.ok) throw new Error(...)`, and show a friendly error message in the UI.

### Question 68: How do you show a loading message?
**Answer:** Set `loading = true` (or `list.textContent = "Loading..."`) right before calling `fetch()`.

### Question 69: How do you hide the loading message after the response?
**Answer:** Put `setLoading(false)` inside the **`finally`** block so it turns off on both success and failure.

### Question 70: Why should API calls be placed inside `try/catch`?
**Answer:** Network requests can fail anytime (offline, bad URL, server down). `try/catch` prevents uncaught errors from breaking the app.

### Question 71: What happens if the internet connection fails?
**Answer:** `fetch()` rejects with a `TypeError` (network error), which jumps straight into the `catch` block.

### Question 72: What happens if the API returns an empty array?
**Answer:** The request succeeds (`200 OK`), `data.length === 0`, and you should display a helpful message like `"No records found."`.

### Question 73: What happens if the API returns `404`?
**Answer:** `fetch()` resolves with `res.ok === false` and `res.status === 404`. If you check `if (!res.ok) throw new Error("Not found")`, it jumps to `catch`.

### Question 74: ⚠️ What happens if you forget `await response.json()`?
**Answer:** You get a **Promise object** instead of the array/object, so `.map()` throws `data.map is not a function`.

### Question 75: ⚠️ What happens if you call `fetch()` without checking `response.ok`?
**Answer:** HTTP errors like `404` or `500` won't trigger `catch`, and your app may crash later while trying to read properties from an error response.

### Question 76: How do you display only the first five API results?
**Answer:** Use `.slice(0, 5)` before `.map()`: `users.slice(0, 5).map(u => ...)`.

### Question 77: How do you display only usernames?
**Answer:** `users.map((u) => u.username)`.

### Question 78: How do you display company names from an API?
**Answer:** Access the nested property: `users.map((u) => u.company.name)`.

### Question 79: How do you convert API data into HTML?
**Answer:** Use `.map()` to turn each object into an HTML string and `.join("")` to combine them (or create DOM elements with `createElement()` and `textContent`).

### Question 80: How would you implement search on fetched data?
**Answer:** Filter the saved array with `.filter(item => item.name.toLowerCase().includes(query.toLowerCase()))`.

### Question 81: How would you implement pagination?
**Answer:** Track `page` and `perPage`, then display `items.slice((page - 1) * perPage, page * perPage)` with Prev/Next buttons.

### Question 82: What is the difference between API data and locally stored data?
**Answer:** **API data** comes live from a server/database and is shared across devices. **Locally stored data** (arrays, `localStorage`) exists only in that browser.

### Question 83: Why should we avoid making unnecessary API calls?
**Answer:** Extra calls slow down the app, waste bandwidth/server load, and can hit API rate limits.

> **One-line Summary (Practical 4):** Always `await` both `fetch()` and `res.json()`, check `res.ok`, wrap calls in `try/catch/finally`, and show loading/error states clearly.

---
# Practical 5: React Components, Props, State, Events and Hooks

## A. React Fundamentals

### Question 1: ⭐ What is React?
**Answer:** React is a JavaScript library for building fast, interactive **user interfaces (UIs)** using reusable components and a declarative state model.

### Question 2: Who developed React?
**Answer:** **Facebook (Meta)** developed React and open-sourced it in 2013.

### Question 3: ⭐ Is React a library or a framework?
**Answer:** React is a **library** focused only on the UI layer. Routing, global state, and API calls are handled with external libraries or native browser APIs.

### Question 4: Why do we use React?
**Answer:** Reusable components, efficient updates via the **Virtual DOM**, clean state-driven UI, and a huge ecosystem for building modern SPAs.

### Question 5: What is a Single Page Application?
**Answer:** A web app that loads **one HTML page** once and dynamically updates only the changed parts using JavaScript, without full browser page reloads.

### Question 6: What is SPA?
**Answer:** SPA stands for **Single Page Application** (like Gmail, Instagram Web, or any Vite React app).

### Question 7: ⭐ What is a component?
**Answer:** A component is an independent, reusable piece of UI (like a Navbar, Button, or StudentCard) that returns JSX.

### Question 8: What are functional components?
**Answer:** Plain JavaScript functions that take `props` and return JSX. Modern React uses functional components with Hooks for everything.
```jsx
function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>;
}
```

### Question 9: What are class components?
**Answer:** Older ES6 class-based components extending `React.Component` with a `render()` method and `this.state` / lifecycle methods.

### Question 10: What is the difference between functional and class components?
**Answer:** Functional components are shorter, simpler, use **Hooks** (`useState`, `useEffect`), and have no `this` keyword. Class components are verbose and considered legacy for new code.

### Question 11: ⭐ What is JSX?
**Answer:** JSX lets you write **HTML-like syntax inside JavaScript** so UI markup stays right next to component logic.

### Question 12: What does JSX stand for?
**Answer:** **JavaScript XML**.

### Question 13: Is JSX compulsory in React?
**Answer:** **No.** You can use `React.createElement(...)`, though almost everyone uses JSX because it is far more readable.

### Question 14: ⚠️ Can browsers understand JSX directly?
**Answer:** **No.** Browsers only understand plain JavaScript. Build tools (Babel / Vite / esbuild) compile JSX into `React.createElement()` calls first.

### Question 15: What is Babel?
**Answer:** A JavaScript compiler/transpiler that converts modern ES6+ JS and **JSX** into standard browser-compatible JavaScript.

### Question 16: ⭐ What is the Virtual DOM?
**Answer:** A lightweight **in-memory copy** of the real DOM. When state changes, React compares the new Virtual DOM with the old one (**diffing**) and updates **only the changed nodes** in the real DOM.

### Question 17: What is the difference between Virtual DOM and Real DOM?
**Answer:** Real DOM updates are heavier and affect browser layout/painting. Virtual DOM diffs fast in memory first and batches only minimal real DOM changes.

### Question 18: What is reconciliation?
**Answer:** React's diffing algorithm that compares the previous and new Virtual DOM trees to decide the exact minimal updates needed on screen.

### Question 19: What is component reusability?
**Answer:** Building a component once (e.g., `<StudentCard />`) and rendering it many times with different `props`.

### Question 20: What is the purpose of `import`?
**Answer:** Brings functions, components, hooks, or styles from other files/packages into the current file.

### Question 21: What is the purpose of `export default`?
**Answer:** Exports **one main value** from a file so another file can import it with any name (`import App from "./App.jsx"`).

### Question 22: What is the difference between named export and default export?
**Answer:** A file can have **one `export default`** (imported without braces) and **multiple named `export`s** (imported inside `{ }` with exact names).

### Question 23: What is Vite?
**Answer:** A fast modern build tool and dev server used to create and run React projects (`npm create vite@latest`).

### Question 24: Why do we use npm?
**Answer:** **Node Package Manager** installs, updates, and manages third-party libraries (like `react`, `react-router-dom`, `express`) and runs project scripts.

### Question 25: What is `node_modules`?
**Answer:** The folder holding all downloaded npm packages and their sub-dependencies. Never push it to GitHub (add to `.gitignore`).

### Question 26: What is `package.json`?
**Answer:** The project manifest listing metadata, scripts (`dev`, `build`, `start`), and installed dependencies.

### Question 27: What is the purpose of `npm run dev`?
**Answer:** Starts the Vite local development server with instant Hot Module Replacement (HMR) so changes show up immediately in the browser.

## B. Components and Props

### Question 28: ⭐ What are props?
**Answer:** **Props** (*properties*) are **read-only inputs** passed from a parent component to a child component, similar to function arguments.

### Question 29: Why do we use props?
**Answer:** To customize reusable components with different data and callbacks (e.g., `<Student name="Aryan" />`).

### Question 30: How do you pass props from parent to child?
**Answer:** Like HTML attributes on the JSX tag:
```jsx
<Student name="Aryan" age={21} />
```

### Question 31: Are props mutable?
**Answer:** **No.** Props are strictly **immutable (read-only)** inside the child component.

### Question 32: ⚠️ Can a child component modify its props?
**Answer:** **No.** To change data, the parent updates its own state (often triggered by a callback function passed down as a prop).

### Question 33: ⭐ What is the difference between props and state?
**Answer:** **Props** come from the parent and are **read-only**. **State** lives inside the component, is **mutable via its setter**, and triggers a re-render when updated.

### Question 34: What is prop drilling?
**Answer:** Passing props down through several middle components that don't need them just to reach a deeply nested child.

### Question 35: What is component composition?
**Answer:** Building complex UIs by nesting smaller focused components together (instead of inheritance).

### Question 36: What is a reusable component?
**Answer:** A component written generically using props so it can appear in multiple places with different data/behavior.

### Question 37: What is the `children` prop?
**Answer:** A special prop holding whatever JSX is nested **between** a component's opening and closing tags: `<Card><p>Inside</p></Card>`.

### Question 38: How do you pass multiple props?
**Answer:** Add multiple attributes on the tag (`<User name="Aryan" role="admin" />`) and destructure them in the child: `function User({ name, role })`.

### Question 39: What are default props or default parameter values?
**Answer:** In modern React functional components, set defaults right in the parameter destructuring: `function Button({ label = "Submit" })`.

## C. State and Hooks

### Question 40: ⭐ What is state?
**Answer:** State is dynamic data **owned and managed by a component**. Whenever state updates, React automatically **re-renders** the UI.

### Question 41: Why do we use state?
**Answer:** Regular local variables reset on every render and don't update the screen. State persists across renders and tells React to update the UI.

### Question 42: What is a Hook?
**Answer:** A special built-in function starting with **`use`** (like `useState`, `useEffect`) that lets functional components use React features like state and lifecycle effects.

### Question 43: ⭐ What is `useState()`?
**Answer:** The Hook used to add a state variable to a functional component:
```jsx
const [count, setCount] = useState(0);
```

### Question 44: What does `useState()` return?
**Answer:** An **array of 2 elements**: `[currentValue, setterFunction]`.

### Question 45: What is the initial state?
**Answer:** The value passed inside `useState(initialValue)` used during the very first render (e.g., `0`, `""`, `[]`, `false`, `null`).

### Question 46: What is a state setter function?
**Answer:** The second item returned by `useState` (e.g., `setCount`). Calling it updates the value and schedules a re-render.

### Question 47: ⚠️ Why should we not directly modify state?
**Answer:** Mutating `count++` or `students.push(x)` directly **does not notify React**, so the UI will **not re-render**. Always call the setter with a new value/copy.

### Question 48: What happens when state changes?
**Answer:** React re-runs the component function, diffs the new Virtual DOM against the previous one, and updates only changed parts of the real DOM.

### Question 49: ⭐ What is `useEffect()`?
**Answer:** A Hook that runs **side effects** after rendering — such as fetching API data, updating `document.title`, timers, or reading `localStorage`.

### Question 50: What is the purpose of `useEffect()`?
**Answer:** To keep React components synchronized with external systems (APIs, browser APIs, subscriptions) outside the pure render output.

### Question 51: ⭐ What is a dependency array?
**Answer:** The second argument (`[...]`) passed to `useEffect` controlling **when** the effect re-runs.

### Question 52: What happens if the dependency array is empty?
**Answer:** `useEffect(fn, [])` runs **only once** after the initial mount (perfect for initial API calls).

### Question 53: ⚠️ What happens if the dependency array is omitted?
**Answer:** `useEffect(fn)` runs after **every single render** — calling `setState` inside it causes an **infinite loop**!

### Question 54: What happens if a dependency changes?
**Answer:** `useEffect(fn, [count])` re-runs automatically whenever `count` changes value compared to the previous render.

### Question 55: What is the cleanup function in `useEffect()`?
**Answer:** An optional function **returned** from `useEffect` to clean up timers, event listeners, or subscriptions before the component unmounts or the effect re-runs.

### Question 56: What are the Rules of Hooks?
**Answer:**
1. Call Hooks **only at the top level** of a React function (never inside loops, conditions, or nested functions).
2. Call Hooks **only from React components or custom Hooks**.

### Question 57: Can Hooks be used inside loops?
**Answer:** **No.** React relies on the exact call order of Hooks on every render.

### Question 58: Can Hooks be used inside conditions?
**Answer:** **No.** Put the `if` condition *inside* the Hook callback instead.

### Question 59: Can we use multiple `useState()` calls?
**Answer:** **Yes.** You can call `useState()` as many times as needed to track separate pieces of state cleanly.

### Question 60: What is `useRef()`?
**Answer:** A Hook returning `{ current: value }` that persists across renders **without triggering a re-render** — commonly used to access DOM elements (like focusing an input).

### Question 61: What is `useContext()`?
**Answer:** A Hook that reads shared data directly from the nearest matching Context `Provider` without prop drilling.

## D. Events and Conditional Rendering

### Question 62: How are events handled in React?
**Answer:** Pass a function reference to a camelCase event prop like `onClick={handleClick}` or `onChange={handleChange}`.

### Question 63: What is `onClick`?
**Answer:** React's click event prop on buttons or elements (note: pass `onClick={fn}`, **not** `onClick={fn()}`).

### Question 64: Why is React event naming camelCase?
**Answer:** Because JSX compiles to JavaScript properties/objects, which follow JS camelCase naming conventions (`onClick`, `onChange`, `onSubmit`).

### Question 65: What is the difference between `onclick` and `onClick`?
**Answer:** HTML uses lowercase `onclick="fn()"` (string). React uses camelCase `onClick={fn}` (function reference wrapped in `{ }`).

### Question 66: What is an event handler?
**Answer:** The function executed when a user interacts with an element (clicking, typing, submitting).

### Question 67: ⭐ What is conditional rendering?
**Answer:** Showing or hiding different JSX based on a condition or state value, using `if`, ternary `? :`, or `&&`.

### Question 68: How do you use the ternary operator in JSX?
**Answer:**
```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```

### Question 69: What is the `&&` operator used for in JSX?
**Answer:** Short-circuit rendering when you only want to show something if a condition is true:
```jsx
{show && <p>Visible!</p>}
```

### Question 70: What is list rendering?
**Answer:** Displaying an array of data as repeated JSX elements using `.map()`.

### Question 71: Why do we use `map()` in React?
**Answer:** Because `map()` returns a **new array of JSX elements**, which React renders directly.

### Question 72: ⭐ Why is a `key` required when rendering lists?
**Answer:** `key` gives each item a **stable unique identity** so React knows which items were added, changed, or removed during re-rendering.

### Question 73: What happens if we do not provide a key?
**Answer:** React prints a console warning and may update/reuse DOM elements inaccurately when the list changes.

### Question 74: ⚠️ Why should array indexes generally be avoided as keys for changing lists?
**Answer:** If items are reordered, inserted, or deleted, array indexes shift — causing React to match wrong states/inputs to the wrong rows. Prefer stable IDs (`item._id` or `item.id`).

### Question 75: What is the difference between `map()` and `filter()` in React?
**Answer:** `filter()` removes unwanted items (e.g., search results). `map()` converts each remaining item into JSX to display.

## E. Practical and Tricky Questions

### Question 76: How do you create a React component?
**Answer:** Write a function starting with an **uppercase letter** that returns JSX, and export it.

### Question 77: How do you display a list of students?
**Answer:**
```jsx
<ul>
  {students.map((s) => <li key={s.id}>{s.name}</li>)}
</ul>
```

### Question 78: How do you create a counter using `useState`?
**Answer:**
```jsx
const [count, setCount] = useState(0);
return (
  <>
    <h2>{count}</h2>
    <button onClick={() => setCount(count + 1)}>+</button>
  </>
);
```

### Question 79: How do you increment a counter?
**Answer:** `setCount((prev) => prev + 1)` (functional update is safest for batched updates).

### Question 80: How do you decrement a counter?
**Answer:** `setCount((prev) => prev - 1)`.

### Question 81: How do you reset a counter?
**Answer:** `setCount(0)`.

### Question 82: How do you conditionally show a message?
**Answer:** `{error && <p>{error}</p>}`.

### Question 83: How do you hide an element using state?
**Answer:** Store `const [show, setShow] = useState(true);` and toggle with `setShow(!show)` alongside `{show && <p>Content</p>}`.

### Question 84: How do you pass a student name using props?
**Answer:** `<Student name="Aryan" />` and read it in the child as `function Student({ name }) { return <p>{name}</p>; }`.

### Question 85: ⚠️ What happens if you call a component as a normal function?
**Answer:** Calling `MyComp()` instead of `<MyComp />` merges its Hooks into the parent component instead of giving it its own isolated component tree and state.

### Question 86: What happens if you directly modify state?
**Answer:** React does **not detect** the change and **does not re-render** the UI.

### Question 87: ⭐ Why should component names start with uppercase letters?
**Answer:** React treats lowercase tags (`<div>`, `<card>`) as built-in HTML elements, and **uppercase tags** (`<Card />`) as custom React components.

### Question 88: Why do we use `className` instead of `class`?
**Answer:** Because `class` is a **reserved keyword** in JavaScript.

### Question 89: Why do we use `key` in lists?
**Answer:** So React's Virtual DOM diffing can accurately track each list item across updates.

### Question 90: ⚠️ What happens if a component returns multiple sibling elements without a wrapper?
**Answer:** Syntax error! A component must return **one single root element** — wrap siblings in a `<div>` or a **Fragment (`<>...</>`)**.

### Question 91: What is React StrictMode?
**Answer:** A development-only wrapper (`<StrictMode>`) that flags potential bugs, deprecated APIs, and impure effects. It has zero effect in production builds.

### Question 92: ⚠️ Why might `useEffect` appear to execute twice during development?
**Answer:** In **development**, `<StrictMode>` intentionally mounts → unmounts → remounts components once to help you catch missing cleanup logic.

> **One-line Summary (Practical 5):** React builds UIs with uppercase functional components; pass data down with read-only `props`, update UI with `useState`, run side effects with `useEffect`, and give every mapped list item a unique `key`.

---
# Practical 6: React Forms, Validation, Router and Context API

## A. React Forms

### Question 1: What is a React form?
**Answer:** An HTML `<form>` inside a React component whose inputs and submission are managed using React state and event handlers (`onChange`, `onSubmit`).

### Question 2: ⭐ What is a controlled component?
**Answer:** A form input whose displayed value is **controlled by React state** via `value={state}` and updated on every keystroke using `onChange`.

```jsx
<input value={name} onChange={(e) => setName(e.target.value)} />
```

### Question 3: What is an uncontrolled component?
**Answer:** A form input whose value is stored inside the **DOM itself** and read on demand (usually with `useRef`) instead of React state.

### Question 4: ⭐ What is the difference between controlled and uncontrolled inputs?
**Answer:** Controlled inputs keep React state as the **single source of truth** (easy live validation & clearing). Uncontrolled inputs let the DOM hold the value (less re-rendering, read via `ref`).

### Question 5: Why do we use `useState()` in forms?
**Answer:** To store each field's live value, validation error messages, and dynamically update the UI on submit.

### Question 6: What is the `value` attribute?
**Answer:** In a controlled input, `value={state}` forces the input box to always display whatever is inside React state.

### Question 7: What is the `onChange` event?
**Answer:** Fires every time the user types or picks a new option, allowing you to update state immediately.

### Question 8: What is `e.target.value`?
**Answer:** The exact text/value currently inside the input element that fired the event.

### Question 9: What is `handleSubmit()`?
**Answer:** The callback passed to `<form onSubmit={handleSubmit}>` that prevents page reload, validates data, saves/sends it, and resets the form.

### Question 10: ⭐ What is `e.preventDefault()`?
**Answer:** Stops the browser's default form submit behavior (which would reload the entire page and wipe React state).

### Question 11: Why do we use `preventDefault` in form submission?
**Answer:** Because React is a **Single Page Application** — reloading loses state and interrupts `fetch()` API calls.

### Question 12: How do you handle multiple input fields?
**Answer:** Either separate `useState` calls for small forms, or **one object state** with computed property names:
```jsx
setForm({ ...form, [e.target.name]: e.target.value });
```

### Question 13: How do you validate a form?
**Answer:** Inside `handleSubmit`, check conditions (empty fields, length, `@` in email) and store error messages in an `error` state object/string before submitting.

### Question 14: How do you display validation errors?
**Answer:** Conditionally render the error state in JSX: `{error && <p style={{ color: "red" }}>{error}</p>}`.

### Question 15: How do you clear a form after submission?
**Answer:** Reset the state back to empty strings: `setName(""); setEmail("");`.

### Question 16: What is client-side form validation?
**Answer:** Checking user inputs in the browser (HTML5/React) before sending an API request for instant feedback.

### Question 17: Why is server-side validation still necessary?
**Answer:** Because users can bypass browser checks using DevTools or Postman. Only backend validation protects the database.

### Question 18: ⚠️ What happens if a controlled input does not have an `onChange` handler?
**Answer:** The input becomes **read-only** (typing does nothing) and React logs a warning. Use `onChange` or `readOnly`.

### Question 19: What is the difference between `value` and `defaultValue`?
**Answer:** `value` creates a **controlled** input tied to state. `defaultValue` sets only the initial text for an **uncontrolled** input.

## B. React Router

### Question 20: ⭐ What is React Router?
**Answer:** The standard routing library (`react-router-dom`) for navigating between multiple views/pages inside a React SPA **without reloading the browser**.

### Question 21: Why do we use React Router?
**Answer:** To map URL paths (like `/`, `/login`, `/dashboard`, `/product/101`) to specific React components and support browser back/forward buttons.

### Question 22: What is routing?
**Answer:** Deciding which page/component to show based on the current URL.

### Question 23: What is client-side routing?
**Answer:** JavaScript intercepts link clicks, updates the URL with the History API, and swaps components in memory — **no server HTML reload**.

### Question 24: What is `BrowserRouter`?
**Answer:** The top-level wrapper component that connects React Router to the browser's URL history.

### Question 25: What is `Routes`?
**Answer:** A container holding all `<Route>` definitions; it picks and renders the **single best matching** route.

### Question 26: What is `Route`?
**Answer:** Maps a URL `path` to an `element` (component): `<Route path="/about" element={<About />} />`.

### Question 27: What is `Link`?
**Answer:** React Router's replacement for `<a>` that navigates between routes **without reloading the page**: `<Link to="/about">About</Link>`.

### Question 28: What is `NavLink`?
**Answer:** Like `<Link>`, but automatically knows if it matches the active URL so you can highlight the current menu item.

### Question 29: What is `Navigate`?
**Answer:** A component that **redirects** immediately when rendered — often used in protected routes: `<Navigate to="/login" replace />`.

### Question 30: What is `useNavigate`?
**Answer:** A Hook returning a function (`navigate("/dashboard")`) to redirect **programmatically** inside JS code (e.g., right after login succeeds).

### Question 31: ⭐ What is the difference between `Link` and anchor tag?
**Answer:** An `<a>` tag triggers a **full browser page reload** (losing React state). `<Link>` updates the URL and swaps components cleanly inside the SPA.

### Question 32: What is a dynamic route?
**Answer:** A route containing a variable segment like `/student/:id` so one component can render details for any student ID.

### Question 33: What is a route parameter?
**Answer:** The variable part inside a URL path (for example, `101` in `/student/101`).

### Question 34: What does `:id` mean in a route?
**Answer:** The colon `:` marks `id` as a **dynamic placeholder** matching any value in that URL segment.

### Question 35: ⭐ What is `useParams()`?
**Answer:** A React Router Hook that returns an object containing all dynamic route parameters from the current URL.

### Question 36: How do you read an ID from a URL?
**Answer:**
```jsx
import { useParams } from "react-router-dom";
function Student() {
  const { id } = useParams();
  return <h2>Student ID: {id}</h2>;
}
```

### Question 37: ⭐ What is a protected route?
**Answer:** A wrapper route that checks if a user is logged in before rendering a private page (like `/dashboard`); otherwise it redirects to `/login`.

### Question 38: Why do we need protected routes?
**Answer:** To stop unauthenticated users from viewing private UI screens and guide them to the login page cleanly.

### Question 39: What happens if an unauthenticated user visits a protected route?
**Answer:** `ProtectedRoute` sees `user` is `null` and returns `<Navigate to="/login" />`.

### Question 40: What is a fallback or not-found route?
**Answer:** A catch-all route using `path="*"` that shows a `404 Page Not Found` component for unknown URLs.

## C. Context API

### Question 41: ⭐ What is Context API?
**Answer:** React's built-in way to **share global data** (like logged-in user, theme, or language) across the entire component tree without passing props through every level.

### Question 42: Why do we use Context API?
**Answer:** To avoid **prop drilling** when many components need the same state (such as `user`, `login`, and `logout`).

### Question 43: What is `createContext()`?
**Answer:** Creates a Context object (`const AuthContext = createContext();`) that provides a `Provider` component.

### Question 44: What is `useContext()`?
**Answer:** A Hook used inside any child component to read the value from the nearest matching `Provider`.

### Question 45: What is a Provider?
**Answer:** `<AuthContext.Provider value={...}>` wraps the part of the app that should have access to that shared data.

### Question 46: What is the `value` prop of a Provider?
**Answer:** The object/data shared to all consuming components below it (e.g., `value={{ user, setUser }}`).

### Question 47: What is the `children` prop?
**Answer:** The nested JSX components rendered inside `<AuthProvider>{children}</AuthProvider>` or `<ProtectedRoute>{children}</ProtectedRoute>`.

### Question 48: What is prop drilling?
**Answer:** Passing props through multiple intermediate components that don't actually use them just to deliver data to a deep child.

### Question 49: How does Context API solve prop drilling?
**Answer:** Wrap the top ancestor in a `Provider`; any deeply nested child reads the value directly using `useContext(AuthContext)`.

### Question 50: What is the difference between Context API and props?
**Answer:** **Props** pass data step-by-step from direct parent to child. **Context API** broadcasts shared data across the whole subtree directly.

### Question 51: Can Context API store authentication information?
**Answer:** **Yes.** Storing `user`, `token`, `login()`, and `logout()` in an `AuthContext` is one of its most common uses.

### Question 52: What are the limitations of Context API?
**Answer:** Whenever the `value` changes, **every** component consuming that context re-renders, so it is less ideal for very high-frequency global state updates compared to specialized tools like Redux or Zustand.

## D. Authentication and Protected Routes

### Question 53: What is frontend authentication?
**Answer:** Tracking login state (`user`/`token`) in React to show Login vs Dashboard screens and attach the JWT to API requests.

### Question 54: What is a protected route?
**Answer:** A React Router guard component restricting a page to logged-in users only.

### Question 55: How do you check whether a user is logged in?
**Answer:** Check whether `user` (from Context) or a valid `token` exists in state / `localStorage`.

### Question 56: How do you redirect an unauthenticated user?
**Answer:** Return `<Navigate to="/login" replace />` from `ProtectedRoute`.

### Question 57: What is the purpose of `Navigate`?
**Answer:** Declaratively redirects to another route during rendering.

### Question 58: ⚠️ Why is frontend route protection alone insufficient?
**Answer:** Anyone can edit client-side JS or call the backend API directly using Postman or `curl` without touching React.

### Question 59: ⭐ Why must the backend also verify authentication?
**Answer:** Because the backend protects the actual database and API data — verifying the JWT and user role on every private route is real security.

### Question 60: ⭐ What is the difference between authentication and authorization?
**Answer:** **Authentication** verifies *who you are* (login/JWT → `401`). **Authorization** verifies *what you are allowed to do* (role check → `403`).

## E. Practical and Tricky Questions

### Question 61: How do you create a registration form in React?
**Answer:** Use controlled `useState` inputs (`name`, `email`, `password`), handle `onSubmit` with `e.preventDefault()`, validate fields, and send data via `fetch()` or update state.

### Question 62: How do you validate an email?
**Answer:** Simple check: `if (!email.includes("@")) return setError("Invalid email");` (or regex `/^\S+@\S+\.\S+$/`).

### Question 63: How do you validate password length?
**Answer:** `if (password.length < 6) return setError("Password must be at least 6 characters");`.

### Question 64: How do you prevent empty form submission?
**Answer:** `if (!name.trim()) return setError("Name is required");` (plus HTML `required`).

### Question 65: How do you create a route for About?
**Answer:** `<Route path="/about" element={<About />} />`.

### Question 66: How do you create a dynamic student route?
**Answer:** `<Route path="/student/:id" element={<Student />} />`.

### Question 67: How do you read the student ID from the URL?
**Answer:** `const { id } = useParams();` inside `<Student />`.

### Question 68: How do you create a protected dashboard?
**Answer:**
```jsx
<Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
```

### Question 69: How do you redirect users after login?
**Answer:** Use `const navigate = useNavigate();` and call `navigate("/dashboard")` right after setting the logged-in user.

### Question 70: How do you implement logout using Context API?
**Answer:** Clear user/token state (`setUser(null)` and `localStorage.removeItem("token")`), which automatically triggers `ProtectedRoute` to redirect to `/login`.

### Question 71: ⚠️ What happens if `BrowserRouter` is missing?
**Answer:** React Router throws a runtime error because `<Routes>`, `<Link>`, and `useParams` require a Router ancestor context.

### Question 72: What happens if a route does not match?
**Answer:** Nothing renders for that area unless you define a catch-all fallback route: `<Route path="*" element={<NotFound />} />`.

### Question 73: What is the difference between `Link` and `Navigate`?
**Answer:** `<Link>` renders a clickable anchor for users to click. `<Navigate>` **immediately redirects** automatically when rendered.

### Question 74: Can Context API replace Redux?
**Answer:** For small/medium apps and auth/theme state, **yes**. For large apps with complex, frequent state updates, Redux Toolkit is better suited.

### Question 75: ⚠️ What happens if a component uses a context outside its Provider?
**Answer:** `useContext()` returns the default value passed to `createContext(defaultValue)` — which is `undefined` if none was passed, causing destructuring errors.

> **One-line Summary (Practical 6):** Control inputs with `value` + `onChange`, stop reloads with `e.preventDefault()`, route pages with `BrowserRouter`/`Routes`/`Link`/`useParams`, and share auth state via Context API + `ProtectedRoute`.

---
# Practical 7: React REST API Integration, Search, Loading and Pagination

## A. API Integration in React

### Question 1: What is API integration?
**Answer:** Connecting a React frontend to a backend or public API to fetch, display, create, update, or delete live data over HTTP.

### Question 2: Why do React applications use APIs?
**Answer:** React runs in the browser and cannot talk directly to databases. APIs supply dynamic, persistent data across users and devices.

### Question 3: What is REST?
**Answer:** **Representational State Transfer** — an architectural style for web APIs using stateless HTTP requests and resource URLs.

### Question 4: What is a RESTful API?
**Answer:** An API following REST conventions: resource-based URLs (`/api/users`), HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), JSON payloads, and standard status codes.

### Question 5: What is an endpoint?
**Answer:** A specific API URL representing a resource or action (e.g., `https://jsonplaceholder.typicode.com/posts`).

### Question 6: What is Fetch API?
**Answer:** The browser's built-in function (`fetch(url, options)`) for making HTTP requests and returning Promises.

### Question 7: How do you call an API in React?
**Answer:** Call `fetch()` inside `useEffect` (for initial load) or inside an event handler (for button clicks/form submits), and save the parsed JSON into `useState`.

### Question 8: ⭐ Why do we use `useEffect` for API calls?
**Answer:** Calling `fetch()` directly in the component body would re-fire the network request on **every single render**. `useEffect(..., [])` runs it cleanly once after mount.

### Question 9: What is the purpose of `useState` in API integration?
**Answer:** To store the fetched `data`, `loading` boolean, `error` message, `search` query, and current `page` number — updating the UI automatically when they change.

### Question 10: What is the purpose of `useEffect`?
**Answer:** To synchronize the component with an external API/system after rendering without blocking JSX output.

### Question 11: ⭐ Why do we use an empty dependency array?
**Answer:** `[]` ensures the API call executes **only once** when the component first mounts, preventing infinite fetch loops.

### Question 12: ⚠️ What happens if we omit the dependency array?
**Answer:** `useEffect` runs after **every render**. Because `setPosts(data)` triggers a re-render, the app enters an **infinite API request loop**.

### Question 13: What happens if we put state in the dependency array?
**Answer:** The effect re-runs whenever that state changes — useful when refetching on `page` or `userId` change, **dangerous** if the effect also updates that same state unconditionally.

### Question 14: What is the loading state?
**Answer:** A boolean state (`loading`) that is `true` while the API request is pending so the UI shows `"Loading..."` instead of an empty screen.

### Question 15: What is the error state?
**Answer:** A string state (`error`) storing a failure message if the request fails so the user sees why data didn't load.

### Question 16: What is the success state?
**Answer:** When `loading` is `false`, `error` is empty, and the fetched array/object is rendered on screen.

### Question 17: Why do we need loading indicators?
**Answer:** API calls take time over the network; a loading message reassures the user that the app is working and hasn't frozen.

### Question 18: Why do we need error handling?
**Answer:** Servers can go down, URLs can fail, or internet can drop. Error handling prevents blank screens and displays clear feedback.

### Question 19: How do you handle an unsuccessful HTTP response?
**Answer:** Check `if (!res.ok) throw new Error("Failed to fetch");` right after `await fetch(url)` so it jumps to `catch`.

### Question 20: What is `response.ok`?
**Answer:** `true` for HTTP status codes `200–299`, and `false` for errors like `400`, `401`, `404`, or `500`.

### Question 21: Why should we check `response.ok`?
**Answer:** Because `fetch()` does **not** reject on `404` or `500` — without checking `res.ok`, errors silently pass through.

### Question 22: What is JSON?
**Answer:** JavaScript Object Notation — the standard lightweight text format returned by REST APIs.

### Question 23: What does `response.json()` do?
**Answer:** Asynchronously reads and parses the response body from JSON text into a JavaScript array/object.

### Question 24: ⭐ What is the difference between `fetch` and `Axios`?
**Answer:**

| Feature | `fetch()` | `Axios` |
|---|---|---|
| Built-in | Yes (no install) | External npm package |
| JSON parsing | Manual (`await res.json()`) | Automatic (`res.data`) |
| HTTP 404/500 | Does not reject (check `res.ok`) | Automatically rejects |
| Request features | Basic (manual headers/body) | Built-in interceptors, timeouts |

### Question 25: What is a cleanup function in `useEffect`?
**Answer:** A returned function (e.g., using `AbortController` to cancel an in-flight `fetch`) that runs when the component unmounts, preventing stale updates.

## B. Search and Filtering

### Question 26: What is search functionality?
**Answer:** Letting users type a keyword to immediately narrow displayed records down to matching items.

### Question 27: How do you implement search in React?
**Answer:** Store `search` in `useState("")`, bind it to an `<input>`, and derive `filtered = items.filter(...)` before rendering.

### Question 28: What is `filter()`?
**Answer:** An array method returning a new array containing only items that match the search condition.

### Question 29: What is `toLowerCase()`?
**Answer:** Converts a string to all lowercase letters so comparisons ignore capitalization.

### Question 30: What is `includes()`?
**Answer:** Returns `true` if a string contains the given substring (e.g., `"aryan".includes("ry")` is `true`).

### Question 31: Why do we convert search text to lowercase?
**Answer:** To make search **case-insensitive** — typing `"react"` will still match `"React Hooks"`.

### Question 32: What is case-insensitive searching?
**Answer:** Matching text regardless of uppercase/lowercase differences by lowercasing both the item field and the search input.

### Question 33: How do you search by username?
**Answer:** `users.filter((u) => u.username.toLowerCase().includes(search.toLowerCase()))`.

### Question 34: How do you search by email?
**Answer:** `users.filter((u) => u.email.toLowerCase().includes(search.toLowerCase()))`.

### Question 35: What is the difference between filtering and searching?
**Answer:** **Searching** matches a typed keyword across text fields. **Filtering** narrows data by specific criteria/categories (like `course === "MCA"` or `age > 20`).

### Question 36: Does `filter()` modify the original array?
**Answer:** **No.** The full `posts`/`users` array remains untouched in state so clearing the search restores every record.

### Question 37: What happens if no matching results are found?
**Answer:** `filtered` is an empty array `[]`, so `.map()` renders nothing unless you show a fallback message.

### Question 38: How can we display a no-results message?
**Answer:** `{filtered.length === 0 && <p>No results found.</p>}`.

## C. Pagination

### Question 39: ⭐ What is pagination?
**Answer:** Splitting a large list of records into smaller **pages** (e.g., 5 or 10 items at a time) with Prev/Next controls.

### Question 40: Why is pagination important?
**Answer:** It keeps the UI clean, reduces scrolling, renders fewer DOM nodes, and speeds up page load (especially on mobile).

### Question 41: What is the current page?
**Answer:** A state variable (`const [page, setPage] = useState(1);`) tracking which page is currently shown.

### Question 42: What are items per page?
**Answer:** A fixed number (e.g., `const perPage = 5;`) defining how many records appear on one page.

### Question 43: What is `Math.ceil()`?
**Answer:** A JavaScript math function that **rounds a number UP** to the nearest whole integer (e.g., `Math.ceil(2.1)` = `3`).

### Question 44: ⭐ Why do we use `Math.ceil` in pagination?
**Answer:** So leftover items still get their own final page — e.g., `12` items at `5` per page = `2.4` → **`Math.ceil(2.4) = 3` pages** (not 2!).

### Question 45: What is `slice()`?
**Answer:** Extracts just the items for the current page without modifying `filtered`: `filtered.slice(start, end)`.

### Question 46: How do you calculate the starting index?
**Answer:** `const start = (page - 1) * perPage;` (for page 1, `start = 0`; for page 2 with 5/page, `start = 5`).

### Question 47: How do you calculate the ending index?
**Answer:** `const end = start + perPage;` (or `page * perPage`).

### Question 48: How do you implement the Next button?
**Answer:**
```jsx
<button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
```

### Question 49: How do you implement the Previous button?
**Answer:**
```jsx
<button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
```

### Question 50: What is the purpose of the `disabled` attribute?
**Answer:** Prevents users from clicking **Prev** below page 1 or **Next** past the last page.

### Question 51: How do you calculate the total number of pages?
**Answer:** `const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));`.

### Question 52: What happens if the current page exceeds the total pages?
**Answer:** `slice(start, end)` returns an empty array `[]`, making the screen appear blank even though matching data exists on earlier pages.

### Question 53: ⭐ What is the difference between client-side and server-side pagination?
**Answer:** **Client-side** downloads all records once and slices them in React (good for small lists). **Server-side** asks the API for only one page at a time (e.g., `?page=2&limit=10`).

### Question 54: Why is server-side pagination better for very large datasets?
**Answer:** Downloading 100,000 rows into the browser wastes memory, bandwidth, and time. Server-side pagination queries only the 10–20 rows needed using `skip()` and `limit()`.

## D. Practical and Tricky Questions

### Question 55: How do you fetch users from JSONPlaceholder?
**Answer:** Inside `useEffect(..., [])`, call `fetch("https://jsonplaceholder.typicode.com/users")`, check `res.ok`, parse `res.json()`, and call `setUsers(data)`.

### Question 56: How do you display fetched users?
**Answer:** Map over the array in JSX: `users.map((u) => <li key={u.id}>{u.name}</li>)`.

### Question 57: How do you display only the first five users?
**Answer:** `users.slice(0, 5).map((u) => <li key={u.id}>{u.name}</li>)`.

### Question 58: How do you search users by name?
**Answer:** `users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))`.

### Question 59: How do you search users by email?
**Answer:** `users.filter((u) => u.email.toLowerCase().includes(search.toLowerCase()))`.

### Question 60: How do you show a loading message?
**Answer:** `if (loading) return <p>Loading...</p>;`.

### Question 61: How do you show an error message?
**Answer:** `if (error) return <p style={{ color: "red" }}>{error}</p>;`.

### Question 62: How do you implement pagination with five records per page?
**Answer:** Set `perPage = 5`, compute `start = (page - 1) * 5`, and display `filtered.slice(start, start + 5)`.

### Question 63: What happens if the API returns an empty array?
**Answer:** Check `if (items.length === 0)` and render `"No records available."`.

### Question 64: What happens if the internet is disconnected?
**Answer:** `fetch()` rejects, `.catch()` sets the `error` state, and `finally` sets `loading` to `false`.

### Question 65: What happens if you forget to check `response.ok`?
**Answer:** A `404` or `500` response won't trigger `.catch()`, leading to broken rendering or silent errors.

### Question 66: ⭐ Why should search reset pagination to page one?
**Answer:** If you are on page 4 and type a search with only 2 results, staying on page 4 shows a blank list! Always call `setPage(1)` inside `onChange`.

### Question 67: What happens if the search results contain fewer pages than the current page?
**Answer:** Without resetting `setPage(1)`, `slice()` starts past the end of `filtered` and displays zero items.

### Question 68: Why should list elements have unique keys?
**Answer:** So React tracks each rendered post/user reliably while searching or changing pages without reusing wrong DOM nodes.

### Question 69: ⚠️ Why should API calls not be made directly during every component render?
**Answer:** Every state update triggers a re-render, which would trigger another fetch — creating an **infinite loop** and hammering the API.

### Question 70: What is the purpose of dependency arrays in `useEffect`?
**Answer:** To tell React **exactly when** to re-run the effect (`[]` once on mount, `[var]` when `var` changes).

> **One-line Summary (Practical 7):** Fetch inside `useEffect(..., [])` with `loading`/`error` states, filter case-insensitively with `toLowerCase().includes()`, reset `setPage(1)` on search, and paginate with `slice()` + `Math.ceil()`.

---
# Practical 8: Node.js, Express.js, Middleware, Routers and Controllers

## A. Node.js Fundamentals

### Question 1: ⭐ What is Node.js?
**Answer:** Node.js is an open-source, cross-platform **JavaScript runtime environment** that lets you execute JavaScript on the **server side** (outside the browser).

### Question 2: Is Node.js a programming language?
**Answer:** **No.** JavaScript is the language; Node.js is the **runtime** that runs JavaScript on servers/computers.

### Question 3: ⭐ What is the difference between JavaScript and Node.js?
**Answer:** JavaScript is the programming language (runs in browsers and manipulates DOM). Node.js is a server runtime built on V8 that has no DOM but provides file system, OS, and HTTP networking APIs.

### Question 4: Why do we use Node.js?
**Answer:** It lets developers write both frontend and backend in **one language (JavaScript)**, uses non-blocking event-driven I/O (great for APIs), and has the huge **npm** ecosystem.

### Question 5: What is the V8 engine?
**Answer:** Google's open-source JavaScript engine (written in C++) that powers both **Google Chrome** and **Node.js**, compiling JS directly to fast machine code.

### Question 6: What is npm?
**Answer:** The default package manager for Node.js used to install libraries, share code, and run scripts.

### Question 7: What is the full form of npm?
**Answer:** **Node Package Manager**.

### Question 8: What is `package.json`?
**Answer:** The configuration file describing a Node/React project — name, version, scripts (`start`, `dev`), and installed dependencies.

### Question 9: What is `package-lock.json`?
**Answer:** Auto-generated file locking the **exact installed versions** of every package and sub-dependency so everyone on the team gets identical installs.

### Question 10: What is `node_modules`?
**Answer:** The folder holding downloaded npm packages. Always exclude it from Git via `.gitignore`.

### Question 11: What is the purpose of `npm init -y`?
**Answer:** Quickly creates a default `package.json` file without asking interactive prompts.

### Question 12: What is the purpose of `npm install`?
**Answer:** Downloads packages listed in `package.json` (or installs a new package like `npm install express`) into `node_modules`.

### Question 13: What is the difference between `dependencies` and `devDependencies`?
**Answer:** **`dependencies`** are required in production to run the app (e.g., `express`, `mongoose`). **`devDependencies`** are only needed during development (e.g., `nodemon`, `vite`).

### Question 14: What is a module?
**Answer:** A reusable JavaScript file containing functions, variables, or classes that can be exported and imported elsewhere.

### Question 15: What is CommonJS?
**Answer:** Node.js's traditional module system using `require()` to import and `module.exports` to export.

### Question 16: What is `require()`?
**Answer:** Built-in CommonJS function used to import a core module, npm package, or local file: `const express = require("express");`.

### Question 17: What is `module.exports`?
**Answer:** The CommonJS object used to expose functions, routers, or models from a file so other files can `require()` them.

### Question 18: What is the difference between `require` and `import`?
**Answer:** `require()` is **CommonJS** (default in older Node.js). `import` is **ES Modules (ESM)** syntax (standard in React/Vite and Node with `"type": "module"`).

### Question 19: ⭐ What is an environment variable?
**Answer:** A key–value config setting stored **outside your source code** (like `PORT`, `MONGO_URI`, `JWT_SECRET`) so apps can run safely across dev and production.

### Question 20: Why do we use `dotenv`?
**Answer:** `dotenv` loads variables from a local `.env` file into `process.env` at server startup (`require("dotenv").config();`).

### Question 21: What is `process.env`?
**Answer:** A Node.js global object containing all current environment variables (e.g., `process.env.PORT || 5000`).

### Question 22: Why should sensitive credentials not be hardcoded?
**Answer:** If code is pushed to GitHub, hardcoded passwords, API keys, or DB strings become exposed publicly. Storing them in `.env` (ignored by `.gitignore`) keeps secrets safe.

## B. Express.js

### Question 23: ⭐ What is Express.js?
**Answer:** A minimal, fast **web framework for Node.js** that simplifies building servers, routes, middleware, and REST APIs.

### Question 24: Is Express.js a framework or a language?
**Answer:** A **framework** built on top of Node.js (using JavaScript).

### Question 25: Why do we use Express?
**Answer:** Raw Node `http` requires verbose boilerplate for routing and parsing bodies. Express provides clean methods (`app.get`, `app.post`, `res.json`) and middleware support.

### Question 26: How do you install Express?
**Answer:** Run `npm install express` inside your backend folder.

### Question 27: How do you create an Express server?
**Answer:**
```javascript
const express = require("express");
const app = express();
app.use(express.json());
app.get("/", (req, res) => res.send("Hello Express!"));
app.listen(5000, () => console.log("Server running on port 5000"));
```

### Question 28: What is `express()`?
**Answer:** A function that creates and returns an Express application instance (`app`).

### Question 29: What is `app.listen()`?
**Answer:** Starts the HTTP server and makes it listen for incoming requests on a specified port (e.g., `5000`).

### Question 30: What is a port?
**Answer:** A numbered communication endpoint on a computer allowing multiple apps to listen independently (e.g., `5000` for backend, `5173` for Vite React).

### Question 31: What is `localhost`?
**Answer:** The hostname referring to your **own local machine** (`127.0.0.1`).

### Question 32: What is the difference between Node.js and Express.js?
**Answer:** Node.js is the **runtime environment**. Express.js is a **web framework** that runs on Node.js to make building APIs and web servers much easier.

### Question 33: What is a route?
**Answer:** A combination of an **HTTP method + URL path + handler function** (e.g., `GET /api/books`).

### Question 34: What is routing?
**Answer:** Mapping incoming HTTP requests to the correct handler function based on method and URL.

### Question 35: What is `app.get()`?
**Answer:** Handles HTTP `GET` requests (reading/fetching data).

### Question 36: What is `app.post()`?
**Answer:** Handles HTTP `POST` requests (creating new records).

### Question 37: What is `app.put()`?
**Answer:** Handles HTTP `PUT` requests (updating/replacing an existing record).

### Question 38: What is `app.patch()`?
**Answer:** Handles HTTP `PATCH` requests (partially updating specific fields).

### Question 39: What is `app.delete()`?
**Answer:** Handles HTTP `DELETE` requests (removing a record).

### Question 40: What is the difference between GET and POST?
**Answer:** `GET` reads data (parameters in URL). `POST` sends data in the request body to create a new resource.

### Question 41: What is the difference between PUT and PATCH?
**Answer:** `PUT` replaces the whole object. `PATCH` modifies only the sent fields.

### Question 42: What is REST API?
**Answer:** An API architecture using standard HTTP verbs, resource URLs, stateless requests, and JSON responses.

### Question 43: What is a RESTful API?
**Answer:** An API that actually follows REST principles (clean nouns like `/api/students`, proper verbs, and accurate status codes).

### Question 44: What is an HTTP method?
**Answer:** The action verb in an HTTP request (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).

### Question 45: What is a request?
**Answer:** The incoming message sent by a client (browser, React, Postman) to the Express server.

### Question 46: What is a response?
**Answer:** The outgoing message sent back by the Express server to the client.

### Question 47: What is `req`?
**Answer:** The Express **request object** containing `req.body`, `req.params`, `req.query`, `req.headers`, and `req.method`.

### Question 48: What is `res`?
**Answer:** The Express **response object** providing methods to reply (`res.send()`, `res.json()`, `res.status()`).

### Question 49: What is `res.send()`?
**Answer:** Sends a response of various types (plain text, HTML, Buffer, or object).

### Question 50: What is `res.json()`?
**Answer:** Sends a **JSON response** and automatically sets the `Content-Type: application/json` header.

### Question 51: What is `res.status()`?
**Answer:** Sets the HTTP status code before sending the response: `res.status(201).json(newItem)`.

## C. Request Data

### Question 52: ⭐ What is `req.body`?
**Answer:** Contains JSON or form data sent inside the **HTTP request body** (used in `POST`, `PUT`, `PATCH`). Requires `app.use(express.json())`.

### Question 53: ⭐ What is `req.params`?
**Answer:** Contains dynamic **URL path parameters** defined with `:name` (e.g., `/api/books/:id` → `req.params.id`).

### Question 54: ⭐ What is `req.query`?
**Answer:** Contains **query string key–value pairs** after `?` in the URL (e.g., `/api/books?author=Aryan&page=2` → `req.query.author`).

### Question 55: What is the difference between `params` and `query`?
**Answer:** `req.params` are **required path segments** identifying a specific resource (`/users/42`). `req.query` are **optional filters/options** after `?` (`/users?role=admin`).

### Question 56: What is a URL parameter?
**Answer:** A named placeholder in the route path like `:id` captured in `req.params`.

### Question 57: What is a query parameter?
**Answer:** Optional `?key=value` pairs appended to a URL, captured in `req.query`.

### Question 58: ⭐ What is `express.json()`?
**Answer:** Built-in Express middleware that parses incoming JSON request bodies into a JavaScript object on `req.body`.

### Question 59: Why do we use `express.json()`?
**Answer:** So route handlers can directly read `req.body.title`, `req.body.email`, etc., from JSON sent by React or Postman.

### Question 60: ⚠️ What happens if `express.json()` middleware is not included?
**Answer:** **`req.body` is `undefined`**, causing errors when reading fields like `req.body.title`.

### Question 61: What is JSON?
**Answer:** JavaScript Object Notation — the text format used for API payloads.

### Question 62: What is `Content-Type`?
**Answer:** An HTTP header telling the receiver what format the body data is in.

### Question 63: What is the purpose of `application/json`?
**Answer:** Tells Express/browsers that the request or response body contains **JSON data** (required when sending JSON with `fetch()` or Postman).

## D. Middleware

### Question 64: ⭐ What is middleware?
**Answer:** A function `(req, res, next)` that executes **between receiving the request and sending the response**. It can inspect/modify `req`/`res`, end the request, or pass control to `next()`.

### Question 65: Why do we use middleware?
**Answer:** For reusable cross-cutting tasks like JSON parsing, logging, **CORS**, authentication (`verifyToken`), role checks, and error handling.

### Question 66: How does middleware work?
**Answer:** Express runs middleware functions in the **exact order** they are registered with `app.use()`. Each calls `next()` to move to the next middleware or route handler.

### Question 67: ⭐ What is `next()`?
**Answer:** A callback function inside middleware that tells Express **"I'm done — continue to the next middleware or route."**

### Question 68: ⚠️ What happens if we forget to call `next()`?
**Answer:** If the middleware also doesn't send a response (`res.send`/`res.json`), the request **hangs forever** until it times out.

### Question 69: What is application-level middleware?
**Answer:** Middleware bound to the main `app` using `app.use(fn)` so it runs for every request (or matching path prefix).

### Question 70: What is router-level middleware?
**Answer:** Middleware attached only to an `express.Router()` instance (e.g., applying auth to all `/api/admin` routes).

### Question 71: What is built-in middleware?
**Answer:** Middleware shipped inside Express itself, such as `express.json()`, `express.urlencoded()`, and `express.static()`.

### Question 72: What is third-party middleware?
**Answer:** Middleware installed via npm, such as `cors` or `morgan`.

### Question 73: What is custom middleware?
**Answer:** Middleware you write yourself, such as a logger or `verifyToken`:
```javascript
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
```

### Question 74: What is error-handling middleware?
**Answer:** Special middleware with **4 parameters** `(err, req, res, next)` placed at the bottom of `server.js` to catch thrown/passed errors cleanly.

### Question 75: What is the difference between middleware and route handler?
**Answer:** Middleware runs *before* (or around) routes and usually calls `next()`. A route handler matches a specific method/path and sends the **final response**.

### Question 76: What is the purpose of `app.use()`?
**Answer:** Mounts middleware functions or sub-routers (`app.use("/api/books", bookRouter)`) onto the Express app.

### Question 77: ⭐ What is CORS?
**Answer:** **Cross-Origin Resource Sharing** — a browser security rule blocking requests from one origin (e.g., React on `localhost:5173`) to another origin (Express on `localhost:5000`) unless the server allows it.

### Question 78: Why do we use the `cors` package?
**Answer:** Calling `app.use(cors())` adds the required HTTP headers so your React frontend is allowed to call your Express API.

## E. Routers and Controllers

### Question 79: What is Express Router?
**Answer:** A mini modular Express application (`express.Router()`) used to group related routes into separate files (e.g., `bookRoutes.js`).

### Question 80: Why do we use `express.Router()`?
**Answer:** To keep `server.js` small and organize routes cleanly by feature (`/api/auth`, `/api/tasks`, `/api/users`).

### Question 81: What is a controller?
**Answer:** A file/function holding the **actual business logic** for a route (validating input, querying MongoDB, returning JSON).

### Question 82: Why do we separate routes and controllers?
**Answer:** Routes show *which URL maps to which action*; controllers hold *how that action works*. Easier to read, test, and maintain.

### Question 83: What is modular programming?
**Answer:** Splitting a large program into small, focused, reusable files/modules instead of putting everything inside one giant file.

### Question 84: What is the difference between routes and controllers?
**Answer:** **Routes** define URL paths, HTTP methods, and middleware order. **Controllers** contain the request-handling logic and database calls.

### Question 85: What is `module.exports`?
**Answer:** Exports the controller functions or router from one file so another file can import them with `require()`.

### Question 86: How do we import a controller into a route file?
**Answer:** `const { getBooks, addBook } = require("../controllers/bookController");`

### Question 87: Why is code separation important?
**Answer:** Improves readability, makes debugging faster, avoids duplicated logic, and lets multiple team members work on different files smoothly.

## F. Status Codes and CRUD

### Question 88: What is CRUD?
**Answer:** The four basic operations on persistent data: **Create, Read, Update, Delete**.

### Question 89: What does Create mean?
**Answer:** Adding a brand-new record to the array or database.

### Question 90: What does Read mean?
**Answer:** Fetching/viewing one or all existing records.

### Question 91: What does Update mean?
**Answer:** Editing fields of an existing record.

### Question 92: What does Delete mean?
**Answer:** Removing an existing record.

### Question 93: Which HTTP method is used for Create?
**Answer:** **`POST`**.

### Question 94: Which HTTP method is used for Read?
**Answer:** **`GET`**.

### Question 95: Which HTTP method is used for Update?
**Answer:** **`PUT`** (full replace) or **`PATCH`** (partial update).

### Question 96: Which HTTP method is used for Delete?
**Answer:** **`DELETE`**.

### Question 97: What is status code `200`?
**Answer:** **OK** — general success (used for `GET`, `PUT`, `DELETE`).

### Question 98: What is status code `201`?
**Answer:** **Created** — new resource successfully created (used for `POST`).

### Question 99: What is status code `400`?
**Answer:** **Bad Request** — missing or invalid data sent by the client.

### Question 100: What is status code `401`?
**Answer:** **Unauthorized** — user is not authenticated (missing/invalid token or wrong login).

### Question 101: What is status code `403`?
**Answer:** **Forbidden** — user is authenticated but does **not** have permission/role.

### Question 102: What is status code `404`?
**Answer:** **Not Found** — requested route or resource ID does not exist.

### Question 103: What is status code `500`?
**Answer:** **Internal Server Error** — unexpected crash or unhandled error on the server.

### Question 104: ⭐ What is the difference between `401` and `403`?
**Answer:** `401` = *"I don't know who you are"* (not logged in / bad token). `403` = *"I know who you are, but you aren't allowed"* (normal user hitting admin route).

### Question 105: What is the difference between `200` and `201`?
**Answer:** `200` means a general request succeeded. `201` specifically means a **new resource was created**.

### Question 106: Why should we return appropriate status codes?
**Answer:** So frontend code (`res.ok`, `res.status`), Postman users, and API consumers immediately know whether a request succeeded or exactly why it failed.

## G. Postman

### Question 107: What is Postman?
**Answer:** A desktop/web API client tool used to send HTTP requests (`GET`, `POST`, `PUT`, `DELETE`) and inspect responses cleanly.

### Question 108: Why do we use Postman?
**Answer:** To test and debug backend REST APIs **before** building the React frontend (browsers can easily do `GET`, not custom JSON `POST`/`PUT`/`DELETE` with headers).

### Question 109: How do you test a GET API?
**Answer:** Select **`GET`**, enter the URL (e.g., `http://localhost:5000/api/books`), and click **Send**.

### Question 110: How do you test a POST API?
**Answer:** Select **`POST`**, enter URL, go to **Body → raw → JSON**, type JSON data, and click **Send**.

### Question 111: How do you send JSON data in Postman?
**Answer:** Choose **Body → raw → JSON** (this automatically sets `Content-Type: application/json`).

### Question 112: What is the Body tab?
**Answer:** The section in Postman where you attach request payloads (JSON, form-data) for `POST`, `PUT`, and `PATCH`.

### Question 113: What is raw JSON?
**Answer:** Plain JSON text typed directly with double-quoted keys, e.g., `{"title": "Clean Code", "author": "Robert"}`.

### Question 114: How do you test PUT requests?
**Answer:** Select **`PUT`**, add the resource ID in the URL (`/api/books/1`), add updated JSON in **Body → raw → JSON**, and click **Send**.

### Question 115: How do you test DELETE requests?
**Answer:** Select **`DELETE`**, enter URL with ID (`/api/books/1`), and click **Send**.

### Question 116: How do you add request headers?
**Answer:** Open the **Headers** tab and add key–value pairs (such as `Content-Type: application/json` or `Authorization: Bearer <token>`).

### Question 117: What is the Authorization tab?
**Answer:** A shortcut tab where you can pick **Bearer Token**, paste your JWT, and Postman adds the `Authorization` header automatically.

### Question 118: What is the difference between Postman and a browser?
**Answer:** A browser renders HTML/CSS/JS and normally sends `GET` from the address bar. Postman tests raw API endpoints with any HTTP method, custom headers, and JSON bodies.

### Question 119: Can Postman test APIs without a frontend?
**Answer:** **Yes.** That is its main job during backend development and practical exams.

## H. Practical and Tricky Questions

### Question 120: How do you create a basic Express server?
**Answer:** Import `express`, call `const app = express()`, add `app.use(express.json())`, define routes, and call `app.listen(5000)`.

### Question 121: How do you create a student CRUD API?
**Answer:** Define 5 routes on `/api/students`: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, and `DELETE /:id` returning proper status codes (`200`, `201`, `400`, `404`).

### Question 122: How do you add a student?
**Answer:** `POST /api/students` — validate `req.body`, push/save to array or MongoDB, return `res.status(201).json(student)`.

### Question 123: How do you retrieve all students?
**Answer:** `GET /api/students` — return `res.status(200).json(students)`.

### Question 124: How do you update a student?
**Answer:** `PUT /api/students/:id` — find by `req.params.id`, return `404` if missing, update fields from `req.body`, return `200`.

### Question 125: How do you delete a student?
**Answer:** `DELETE /api/students/:id` — find/remove by ID (`splice` or `findByIdAndDelete`), return `404` if missing, else `200`.

### Question 126: How do you retrieve a student by ID?
**Answer:** `GET /api/students/:id` — read `req.params.id`, find the record, return `404` if absent or `200` with JSON.

### Question 127: How do you validate incoming data?
**Answer:** Check required fields before saving: `if (!title || !author) return res.status(400).json({ error: "Required" });`.

### Question 128: ⚠️ What happens if the server port is already occupied?
**Answer:** Node crashes with **`Error: listen EADDRINUSE`**. Stop the old process or change `PORT` in `.env`.

### Question 129: What happens if you forget `app.listen()`?
**Answer:** The script runs once and **exits immediately** — no server stays running to accept requests.

### Question 130: What happens if you forget `express.json()`?
**Answer:** `req.body` stays **`undefined`** on `POST`/`PUT` requests.

### Question 131: What happens if you forget `next()` in middleware?
**Answer:** Every incoming request **hangs indefinitely** (spins until timeout) if no response was sent.

### Question 132: What happens if you use the wrong HTTP method?
**Answer:** Express does not match the route and responds with **`404 Cannot GET/POST ...`**.

### Question 133: Why is an in-memory array not suitable for permanent storage?
**Answer:** Arrays live in RAM — data is lost on restart, cannot be shared across multiple server instances, and has no indexing or backups.

### Question 134: ⚠️ What happens to an in-memory array when the server restarts?
**Answer:** All added/updated/deleted records **reset back** to the initial hardcoded array.

### Question 135: Why do we use controllers?
**Answer:** To keep route files clean and isolate business/database logic for readability and reuse.

### Question 136: What is the purpose of `.env`?
**Answer:** Stores environment-specific settings and secrets (`PORT`, `MONGO_URI`, `JWT_SECRET`) outside source code.

### Question 137: How do you change the server port using an environment variable?
**Answer:** Set `PORT=8000` in `.env`, load `require("dotenv").config()`, and use `const PORT = process.env.PORT || 5000; app.listen(PORT);`.

> **One-line Summary (Practical 8):** Express runs on Node.js; always include `express.json()` and `cors()`, call `next()` in middleware, separate routes/controllers, return proper status codes, and test with Postman.

---
# Practical 9: MongoDB, CRUD, Queries, Aggregation, Indexing and Mongoose

## A. MongoDB Fundamentals

### Question 1: ⭐ What is MongoDB?
**Answer:** MongoDB is an open-source, **NoSQL document database** that stores data as flexible JSON-like documents (**BSON**) inside collections instead of rigid tables and rows.

### Question 2: What type of database is MongoDB?
**Answer:** A **NoSQL, document-oriented** database.

### Question 3: What is NoSQL?
**Answer:** "Not Only SQL" — non-relational databases designed for flexible schemas, horizontal scaling, and fast handling of unstructured or JSON-like data.

### Question 4: ⭐ What is the difference between SQL and NoSQL?
**Answer:** SQL databases use **tables, rows, and fixed schemas** with foreign-key joins (MySQL, PostgreSQL). NoSQL databases like MongoDB use **collections, documents, and flexible schemas**.

### Question 5: What is the difference between MySQL and MongoDB?
**Answer:** MySQL is relational (tables, SQL language, vertical scaling). MongoDB is document-based (JSON/BSON documents, JS-like query API, easy horizontal scaling).

### Question 6: What is a database?
**Answer:** A top-level container holding one or more collections (e.g., `collegeDB`).

### Question 7: What is a collection?
**Answer:** A group of MongoDB documents — equivalent to a **table** in SQL (e.g., `students`, `courses`).

### Question 8: What is a document?
**Answer:** A single record in a collection stored as key–value pairs (JSON-like) — equivalent to a **row** in SQL.

### Question 9: What is BSON?
**Answer:** **Binary JSON** — the binary-encoded format MongoDB uses internally to store documents efficiently and support extra types like `ObjectId` and `Date`.

### Question 10: What is the difference between JSON and BSON?
**Answer:** **JSON** is human-readable text with basic types. **BSON** is compact binary data supporting extra types (`ObjectId`, `Date`, `Decimal128`) and faster machine parsing.

### Question 11: ⭐ What is `ObjectId`?
**Answer:** MongoDB's default 12-byte **globally unique identifier** automatically generated for every document's `_id` field.

### Question 12: What is the `_id` field?
**Answer:** The mandatory **primary key** field uniquely identifying every document inside a collection.

### Question 13: Is `_id` automatically generated?
**Answer:** **Yes**, MongoDB automatically creates a unique `ObjectId` for `_id` if you don't provide one yourself.

### Question 14: What is MongoDB Compass?
**Answer:** The official **GUI desktop app** for MongoDB that lets you visually browse collections, run queries, build aggregations, and manage indexes.

### Question 15: What is MongoDB Atlas?
**Answer:** MongoDB's **cloud-hosted database service** — great for deployment so your backend works online without running MongoDB locally.

### Question 16: What is the default MongoDB port?
**Answer:** **`27017`**.

### Question 17: What is the difference between MongoDB local installation and Atlas?
**Answer:** **Local** runs on your own machine (`127.0.0.1:27017`) and works offline. **Atlas** runs in the cloud (`mongodb+srv://...`) with backups and public access for deployed apps.

### Question 18: What is the MongoDB connection string?
**Answer:** The URI used by Compass or Mongoose to connect to the database (e.g., `mongodb://127.0.0.1:27017/collegeDB`).

### Question 19: What is the purpose of MongoDB Compass?
**Answer:** To visually inspect, insert, edit, delete, query, and index MongoDB documents without remembering every shell command.

### Question 20: What is the difference between a collection and a table?
**Answer:** A SQL **table** enforces a fixed column schema on every row. A MongoDB **collection** allows documents with different fields (unless validated by Mongoose).

## B. MongoDB CRUD Operations

### Question 21: What is CRUD?
**Answer:** The four core database operations: **Create, Read, Update, Delete**.

### Question 22: What is `insertOne()`?
**Answer:** Inserts a **single document** into a collection: `db.students.insertOne({ name: "Aryan", age: 21 })`.

### Question 23: What is `insertMany()`?
**Answer:** Inserts an **array of multiple documents** at once: `db.students.insertMany([{ name: "Riya" }, { name: "Kabir" }])`.

### Question 24: What is `find()`?
**Answer:** Returns **all documents** matching a query filter (empty `{}` returns everything).

### Question 25: What is `findOne()`?
**Answer:** Returns only the **first matching document** (or `null` if none found).

### Question 26: What is `updateOne()`?
**Answer:** Updates the **first document** matching the filter using update operators like `$set`.

### Question 27: What is `updateMany()`?
**Answer:** Updates **all documents** matching the filter condition.

### Question 28: What is `deleteOne()`?
**Answer:** Deletes the **first document** matching the filter.

### Question 29: What is `deleteMany()`?
**Answer:** Deletes **all documents** matching the filter (careful: `{}` deletes every document in the collection!).

### Question 30: What is the difference between `insertOne` and `insertMany`?
**Answer:** `insertOne()` takes **one object** and adds one document. `insertMany()` takes an **array of objects** and adds many documents in one call.

### Question 31: What is the difference between `find` and `findOne`?
**Answer:** `find()` returns a **cursor / array of all matches**. `findOne()` returns a **single document object** (or `null`).

### Question 32: What is the difference between `updateOne` and `updateMany`?
**Answer:** `updateOne()` modifies only the **first** match; `updateMany()` modifies **every** matching document.

### Question 33: What is the difference between `deleteOne` and `deleteMany`?
**Answer:** `deleteOne()` removes only the **first** match; `deleteMany()` removes **every** matching document.

### Question 34: What is `$set`?
**Answer:** An update operator that sets or updates specific field values **without overwriting** the rest of the document: `{ $set: { marks: 90 } }`.

### Question 35: What is `$unset`?
**Answer:** Removes a specified field completely from a document: `{ $unset: { tempField: "" } }`.

### Question 36: What is `$inc`?
**Answer:** Increments or decrements a numeric field atomically: `{ $inc: { age: 1 } }`.

### Question 37: What is `$push`?
**Answer:** Appends a new element to an **array field**: `{ $push: { skills: "Node" } }`.

### Question 38: What is `$pull`?
**Answer:** Removes matching element(s) from an **array field**: `{ $pull: { skills: "HTML" } }`.

### Question 39: What is `countDocuments()`?
**Answer:** Returns the exact number of documents matching a filter: `db.students.countDocuments({ course: "MCA" })`.

### Question 40: How do you retrieve all documents?
**Answer:** `db.students.find()` (or `db.students.find({})`).

### Question 41: How do you insert a document?
**Answer:** `db.students.insertOne({ name: "Aryan", course: "MCA", age: 21 })`.

### Question 42: How do you update a document?
**Answer:** `db.students.updateOne({ name: "Aryan" }, { $set: { age: 22 } })`.

### Question 43: How do you delete a document?
**Answer:** `db.students.deleteOne({ name: "Aryan" })`.

## C. MongoDB Queries

### Question 44: What is a query?
**Answer:** A filter object telling MongoDB **which documents** to retrieve, update, or delete.

### Question 45: How do you find a student by name?
**Answer:** `db.students.find({ name: "Aryan" })`.

### Question 46: How do you find students older than 20?
**Answer:** `db.students.find({ age: { $gt: 20 } })`.

### Question 47: What is `$gt`?
**Answer:** **Greater than** (`>`).

### Question 48: What is `$lt`?
**Answer:** **Less than** (`<`).

### Question 49: What is `$gte`?
**Answer:** **Greater than or equal to** (`>=`).

### Question 50: What is `$lte`?
**Answer:** **Less than or equal to** (`<=`).

### Question 51: What is `$eq`?
**Answer:** **Equal to** (`===`).

### Question 52: What is `$ne`?
**Answer:** **Not equal to** (`!==`).

### Question 53: What is `$in`?
**Answer:** Matches any value inside a given array: `{ course: { $in: ["BCA", "MCA"] } }`.

### Question 54: What is `$nin`?
**Answer:** Matches values **not in** the given array.

### Question 55: What is `$and`?
**Answer:** Logical AND — all conditions inside the array must be true.

### Question 56: What is `$or`?
**Answer:** Logical OR — at least one condition inside the array must be true.

### Question 57: What is `$not`?
**Answer:** Inverts a query condition (matches documents that do **not** satisfy it).

### Question 58: What is sorting?
**Answer:** Ordering returned documents ascending (`1`) or descending (`-1`) by one or more fields.

### Question 59: What is `sort()`?
**Answer:** `db.students.find().sort({ age: -1 })` sorts students from oldest to youngest.

### Question 60: What is `limit()`?
**Answer:** Restricts the maximum number of returned documents (e.g., `.limit(5)`).

### Question 61: What is `skip()`?
**Answer:** Skips the first `N` matching documents — used together with `limit()` for server-side pagination.

### Question 62: What is projection?
**Answer:** Choosing **which fields** to include (`1`) or exclude (`0`) in query results: `find({}, { name: 1, age: 1, _id: 0 })`.

### Question 63: What is the difference between inclusion and exclusion projection?
**Answer:** **Inclusion (`1`)** returns only listed fields (plus `_id` unless set to `0`). **Exclusion (`0`)** hides listed fields and returns everything else. (Do not mix `1` and `0` in one projection, except for `_id: 0`.)

### Question 64: How do you sort students by age?
**Answer:** `db.students.find().sort({ age: 1 })` (ascending) or `sort({ age: -1 })` (descending).

### Question 65: How do you retrieve only five records?
**Answer:** `db.students.find().limit(5)`.

### Question 66: How do you retrieve documents where age is greater than 18?
**Answer:** `db.students.find({ age: { $gt: 18 } })`.

## D. Aggregation

### Question 67: ⭐ What is aggregation in MongoDB?
**Answer:** A powerful framework that **processes, filters, groups, and transforms** documents through a sequence of stages to compute summaries (totals, averages, counts).

### Question 68: Why do we use aggregation?
**Answer:** For analytics and reporting — like counting students per course, computing average marks, or joining collections.

### Question 69: What is an aggregation pipeline?
**Answer:** An array of stages `[stage1, stage2, ...]` where the **output of one stage feeds into the next**.

```javascript
db.students.aggregate([
  { $match: { marks: { $gte: 75 } } },
  { $group: { _id: "$course", avgMarks: { $avg: "$marks" }, count: { $sum: 1 } } },
  { $sort: { avgMarks: -1 } }
]);
```

### Question 70: What is `$match`?
**Answer:** Filters documents early in the pipeline (works just like `find()`).

### Question 71: What is `$group`?
**Answer:** Groups documents by a specified key (`_id`) and computes summary values (`$sum`, `$avg`, `$min`, `$max`).

### Question 72: What is `$sum`?
**Answer:** Adds numeric values together; `{ $sum: 1 }` counts how many documents are in each group.

### Question 73: What is `$avg`?
**Answer:** Calculates the **average** of a numeric field within each group.

### Question 74: What is `$min`?
**Answer:** Returns the **smallest** value of a field within each group.

### Question 75: What is `$max`?
**Answer:** Returns the **largest** value of a field within each group.

### Question 76: What is `$sort`?
**Answer:** Sorts documents in the pipeline ascending (`1`) or descending (`-1`).

### Question 77: What is `$project`?
**Answer:** Reshapes each document — keeping, renaming, hiding, or computing new fields.

### Question 78: What is `$lookup`?
**Answer:** Performs a **left outer join** with another collection inside an aggregation pipeline.

### Question 79: What is `$unwind`?
**Answer:** Deconstructs an **array field** into separate output documents — one per array element.

### Question 80: ⭐ What is the difference between `find` and `aggregate`?
**Answer:** `find()` only **retrieves** matching documents as they are stored. `aggregate()` **transforms, groups, joins, and computes** new results across stages.

### Question 81: How do you count students by course?
**Answer:** `db.students.aggregate([{ $group: { _id: "$course", total: { $sum: 1 } } }])`.

### Question 82: How do you calculate average age?
**Answer:** `db.students.aggregate([{ $group: { _id: null, avgAge: { $avg: "$age" } } }])`.

### Question 83: How do you group documents by age?
**Answer:** `db.students.aggregate([{ $group: { _id: "$age", count: { $sum: 1 } } }])`.

### Question 84: ⭐ What is the purpose of `_id` inside `$group`?
**Answer:** It specifies **which field to group by** (e.g., `"$course"`). Passing `_id: null` groups all documents together into one summary.

### Question 85: Can an aggregation pipeline contain multiple stages?
**Answer:** **Yes.** You can chain as many stages as needed (`$match` → `$group` → `$sort` → `$limit`).

## E. Indexing

### Question 86: ⭐ What is indexing in MongoDB?
**Answer:** A special sorted data structure (B-tree) that lets MongoDB locate documents **fast** without scanning the entire collection.

### Question 87: Why do we use indexes?
**Answer:** To dramatically speed up read/search/sort queries on large collections (like searching by `email`).

### Question 88: How does indexing improve performance?
**Answer:** Instead of a full **collection scan** (checking every document), MongoDB jumps straight to matching records via the index.

### Question 89: What is `createIndex()`?
**Answer:** Creates an index on one or more fields: `db.students.createIndex({ email: 1 }, { unique: true })`.

### Question 90: What does `{ email: 1 }` mean?
**Answer:** Creates an **ascending** index on the `email` field.

### Question 91: What does `{ age: -1 }` mean?
**Answer:** Creates a **descending** index on the `age` field.

### Question 92: What is an ascending index?
**Answer:** Index keys sorted from smallest to largest (`1`).

### Question 93: What is a descending index?
**Answer:** Index keys sorted from largest to smallest (`-1`).

### Question 94: What is a unique index?
**Answer:** An index that **prevents duplicate values** for a field (like `{ email: 1 }, { unique: true }`).

### Question 95: What are the disadvantages of indexing?
**Answer:** Takes **extra disk/RAM space** and slightly **slows down writes** (`insert`, `update`, `delete`) because MongoDB must update the indexes too.

### Question 96: Does indexing improve every query?
**Answer:** **No.** Only queries that filter/sort on the indexed fields benefit — and tiny collections don't see meaningful speedup.

### Question 97: What is a compound index?
**Answer:** A single index spanning **multiple fields**, e.g., `{ course: 1, marks: -1 }`.

### Question 98: What is the difference between an indexed and non-indexed field?
**Answer:** Searching an **indexed** field is logarithmic/fast (`IXSCAN`). Searching a **non-indexed** field checks every document (`COLLSCAN`).

### Question 99: Why does indexing require additional storage?
**Answer:** Because MongoDB stores the sorted index keys and pointers to documents separately alongside the main collection data.

## F. Mongoose Fundamentals

### Question 100: ⭐ What is Mongoose?
**Answer:** Mongoose is an **ODM (Object Data Modeling)** library for Node.js and MongoDB that adds **schemas, validation, relationships (`populate`), and clean query methods**.

### Question 101: Is Mongoose a database?
**Answer:** **No.** MongoDB is the database; Mongoose is a **Node.js library** that connects to and models data inside MongoDB.

### Question 102: What is ODM?
**Answer:** **Object Data Modeling** — maps JavaScript objects in your Node app to documents inside MongoDB.

### Question 103: What is the difference between ODM and ORM?
**Answer:** **ODM** (like Mongoose) maps JS objects to **NoSQL documents** (MongoDB). **ORM** (like Sequelize/Prisma) maps objects to **SQL tables/rows**.

### Question 104: Why do we use Mongoose?
**Answer:** To enforce structure (schemas), validate fields automatically, reference/populate related collections, and write cleaner `async/await` CRUD code.

### Question 105: How do you install Mongoose?
**Answer:** Run `npm install mongoose`.

### Question 106: How do you connect Mongoose with MongoDB?
**Answer:**
```javascript
await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/collegeDB");
```

### Question 107: What is `mongoose.connect()`?
**Answer:** Opens the asynchronous connection from Node.js/Express to the MongoDB server or Atlas cluster.

### Question 108: ⭐ What is a Mongoose schema?
**Answer:** A blueprint (`new mongoose.Schema({...})`) defining the **fields, data types, defaults, and validation rules** for documents in a collection.

### Question 109: ⭐ What is a Mongoose model?
**Answer:** A compiled constructor created from a schema (`mongoose.model("Student", studentSchema)`) used to run CRUD queries (`find`, `create`, `update`, `delete`).

### Question 110: ⭐ What is the difference between schema and model?
**Answer:** **Schema** defines *what a document looks like* (structure/rules). **Model** is the *working class/object* used to talk to MongoDB.

### Question 111: How do you create a schema?
**Answer:** `const studentSchema = new mongoose.Schema({ name: String, age: Number });`

### Question 112: How do you create a model?
**Answer:** `const Student = mongoose.model("Student", studentSchema);`

### Question 113: What is `mongoose.model()`?
**Answer:** Compiles a schema into a Model linked to the pluralized, lowercased MongoDB collection (e.g., `"Student"` → `students`).

### Question 114: What is `module.exports`?
**Answer:** Exports the compiled model (`module.exports = Student;`) so controllers and routes can reuse it.

### Question 115: What is the purpose of `require()`?
**Answer:** Imports `mongoose` or a local model file (`const Student = require("./models/Student")`).

### Question 116: What is `async/await` in Mongoose operations?
**Answer:** All database calls (`find()`, `create()`, `save()`) are asynchronous and return Promises — `await` waits for MongoDB's result cleanly inside `try/catch`.

## G. Mongoose Validation

### Question 117: What is validation?
**Answer:** Checking that data matches required types, lengths, ranges, or formats **before** saving it into MongoDB.

### Question 118: Why do we use schema validation?
**Answer:** MongoDB itself is schemaless — Mongoose validation stops incomplete or malformed documents from polluting the database.

### Question 119: What is `required`?
**Answer:** Ensures a field **must be provided** when saving a document (`name: { type: String, required: true }`).

### Question 120: What is `min`?
**Answer:** Minimum allowed numeric value (e.g., `age: { type: Number, min: 18 }`).

### Question 121: What is `max`?
**Answer:** Maximum allowed numeric value (e.g., `marks: { type: Number, max: 100 }`).

### Question 122: What is `minlength`?
**Answer:** Minimum allowed string length (e.g., `minlength: 3`).

### Question 123: What is `maxlength`?
**Answer:** Maximum allowed string length (e.g., `maxlength: 50`).

### Question 124: What is `enum`?
**Answer:** Restricts a string field to a fixed list of allowed values: `role: { type: String, enum: ["student", "admin"] }`.

### Question 125: What is `unique`?
**Answer:** Instructs MongoDB to build a **unique index** on that field so duplicate values (like the same email) are rejected.

### Question 126: ⚠️ Is `unique` a Mongoose validator?
**Answer:** **No!** `unique` is a **MongoDB unique index helper**, not a built-in Mongoose validator. Duplicate errors come from MongoDB with error code **`11000`**.

### Question 127: What is `default`?
**Answer:** Sets an automatic value if the field is omitted (e.g., `role: { type: String, default: "student" }`).

### Question 128: What is the difference between `required` and `unique`?
**Answer:** `required` forbids **missing/empty** values. `unique` forbids **duplicate** values across documents.

### Question 129: What happens if required data is missing?
**Answer:** Mongoose throws a **`ValidationError`** and refuses to save the document.

### Question 130: ⭐ What is `runValidators: true`?
**Answer:** An option passed to update queries (`findByIdAndUpdate`) telling Mongoose to **re-run schema validation rules** on the updated fields.

### Question 131: Why do we use `runValidators` during updates?
**Answer:** Because Mongoose runs schema validation **automatically on `create()`/`save()`**, but **skips it on `findByIdAndUpdate()`** unless you pass `{ runValidators: true }`!

### Question 132: Can Mongoose validation replace backend validation?
**Answer:** **No.** You still need Express route validation (for things like password length before hashing, confirming passwords, and clean `400` error responses).

## H. References and Populate

### Question 133: What is referencing in MongoDB?
**Answer:** Storing another document's **`_id` (`ObjectId`)** inside a field (like `course: ObjectId`) instead of duplicating all its details.

### Question 134: What is embedding?
**Answer:** Nesting a sub-document **directly inside** its parent document (e.g., `address: { city: "Delhi", pin: 110001 }`).

### Question 135: ⭐ What is the difference between embedding and referencing?
**Answer:** **Embedding** keeps related data together in one document (fast single read, best for small 1-to-1 data). **Referencing** stores an `ObjectId` link (avoids duplication, best for shared or large 1-to-many / many-to-many data).

### Question 136: What is `ObjectId`?
**Answer:** The unique 12-byte ID type used by MongoDB `_id` fields and Mongoose references (`mongoose.Schema.Types.ObjectId`).

### Question 137: What is the `ref` property in Mongoose?
**Answer:** Tells Mongoose **which Model** an `ObjectId` points to so `populate()` knows which collection to query:
```javascript
author: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
```

### Question 138: ⭐ What is `populate()`?
**Answer:** A Mongoose method that replaces a stored `ObjectId` reference with the **actual referenced document's data**:
```javascript
Post.find().populate("author", "name email");
```

### Question 139: Why do we use `populate`?
**Answer:** To fetch linked data (like showing a course's title or post author's name) cleanly without writing manual second queries.

### Question 140: ⚠️ What happens if we do not use `populate`?
**Answer:** The field contains only the **raw `ObjectId` string** (e.g., `"66a1f2..."`) instead of the full user/course object.

### Question 141: How do two collections relate to each other?
**Answer:** By storing the `_id` of one collection inside a field of the other with `ref: "ModelName"`, then resolving it with `.populate()`.

### Question 142: What is a one-to-one relationship?
**Answer:** One document links to exactly one other document (e.g., Student ↔ Profile). Often embedded.

### Question 143: What is a one-to-many relationship?
**Answer:** One parent relates to many children (e.g., Course → many Students, or User → many Posts).

### Question 144: What is a many-to-many relationship?
**Answer:** Records on both sides link to many on the other (e.g., Students ↔ Courses).

### Question 145: How would you connect students with courses?
**Answer:** Add `course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" }` to `studentSchema`, save `course._id`, and query with `Student.find().populate("course")`.

### Question 146: Why might referencing be better than embedding in certain situations?
**Answer:** When shared data changes in one place (e.g., renaming a Course updates all students automatically), or when child arrays could grow very large past MongoDB's **16 MB document limit**.

## I. Mongoose CRUD

### Question 147: What is `Model.create()`?
**Answer:** Validates and inserts one or more new documents into MongoDB (shorthand for `new Model(data).save()`).

### Question 148: What is `Model.insertMany()`?
**Answer:** Inserts an array of documents in a single bulk operation.

### Question 149: What is `Model.find()`?
**Answer:** Returns an array of all documents matching the filter (`Model.find()` returns all).

### Question 150: What is `Model.findOne()`?
**Answer:** Returns the first document matching the filter (or `null`).

### Question 151: What is `Model.findById()`?
**Answer:** Finds a single document by its `_id`: `Student.findById(req.params.id)`.

### Question 152: What is `Model.findByIdAndUpdate()`?
**Answer:** Finds a document by `_id`, updates it, and returns the document:
```javascript
Student.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
```

### Question 153: What is `Model.findByIdAndDelete()`?
**Answer:** Finds a document by `_id` and deletes it from the collection.

### Question 154: ⭐ What is the purpose of `{ new: true }`?
**Answer:** By default, `findByIdAndUpdate` returns the **old** document before the update. `{ new: true }` tells Mongoose to return the **updated** document instead.

### Question 155: What is the purpose of `runValidators: true`?
**Answer:** Forces Mongoose to validate updated values against the schema during update queries.

### Question 156: What is the difference between `findById()` and `findOne()`?
**Answer:** `findById(id)` searches specifically by `_id`. `findOne(filter)` searches by any field (like `{ email }`).

### Question 157: What is the difference between `findByIdAndUpdate()` and `updateOne()`?
**Answer:** `findByIdAndUpdate()` returns the actual **document** (old or new). `updateOne()` only returns update **metadata** (like `modifiedCount`).

### Question 158: How do you sort results using Mongoose?
**Answer:** Chain `.sort()`: `Student.find().sort({ age: -1 })`.

### Question 159: How do you limit results using Mongoose?
**Answer:** Chain `.limit()`: `Student.find().limit(5)`.

### Question 160: How do you count documents using Mongoose?
**Answer:** `await Student.countDocuments({ course: "MCA" })`.

## J. Practical and Tricky Questions

### Question 161: How do you connect MongoDB to Express?
**Answer:** Call `mongoose.connect(process.env.MONGO_URI).then(() => app.listen(PORT))` so the server starts once the DB connects.

### Question 162: How do you create a Student schema?
**Answer:**
```javascript
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, min: 18 }
});
```

### Question 163: How do you create a Course schema?
**Answer:** `const courseSchema = new mongoose.Schema({ title: { type: String, required: true }, credits: Number });`

### Question 164: How do you add a student?
**Answer:** `const student = await Student.create(req.body); res.status(201).json(student);`

### Question 165: How do you retrieve all students?
**Answer:** `const students = await Student.find(); res.json(students);`

### Question 166: How do you update a student?
**Answer:** `await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });`

### Question 167: How do you delete a student?
**Answer:** `await Student.findByIdAndDelete(req.params.id);`

### Question 168: How do you add validation to a schema?
**Answer:** Add `required`, `min`, `max`, `minlength`, `enum`, or `match` inside each field definition.

### Question 169: How do you reference a Course model from Student?
**Answer:** `course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" }`.

### Question 170: How do you populate course details?
**Answer:** `await Student.find().populate("course", "title credits");`.

### Question 171: How do you count students in each course?
**Answer:** `await Student.aggregate([{ $group: { _id: "$course", count: { $sum: 1 } } }]);`.

### Question 172: How do you create an index on email?
**Answer:** In MongoDB: `db.students.createIndex({ email: 1 }, { unique: true })`. In Mongoose: `email: { type: String, unique: true }`.

### Question 173: ⚠️ What happens if you insert duplicate emails with a unique index?
**Answer:** MongoDB rejects the insert with duplicate key error **`E11000`**. Catch it and return `400`/`409`.

### Question 174: What happens if the MongoDB server is not running?
**Answer:** `mongoose.connect()` fails with a connection refused error (`ECONNREFUSED`).

### Question 175: What happens if the connection string is incorrect?
**Answer:** Mongoose fails to authenticate or resolve the host and logs a connection error.

### Question 176: ⚠️ Why does MongoDB create a database only after data is stored?
**Answer:** MongoDB is lazy about empty databases — `use myDB` only switches the context; the DB appears on disk/Compass once you insert your **first document**.

### Question 177: What happens if you delete a collection?
**Answer:** Every document and index inside that collection is **permanently removed** (other collections stay untouched).

### Question 178: Why is `ObjectId` used instead of a simple numeric ID?
**Answer:** `ObjectId` is generated independently without a central counter, preventing ID collisions across distributed servers and sharded databases.

### Question 179: Why is Mongoose called an ODM?
**Answer:** Because it maps JavaScript objects/models in Node.js to JSON-like **documents** in MongoDB.

### Question 180: What is the difference between MongoDB Compass and Mongoose?
**Answer:** **Compass** is a visual GUI app for humans to inspect/edit the DB. **Mongoose** is a Node.js code library your backend uses to talk to MongoDB.

### Question 181: ⚠️ What happens if you forget to `await` a database operation?
**Answer:** You get a Mongoose **Query/Promise object** instead of the actual documents (and JSON response may be `{}` or circular error).

### Question 182: Why should database errors be handled using `try/catch`?
**Answer:** Invalid IDs (`CastError`), validation failures, duplicates (`11000`), and disconnects all reject — `try/catch` returns clean JSON errors instead of crashing the server.

### Question 183: ⭐ What is the difference between `populate()` and `$lookup`?
**Answer:** **`populate()`** is a Mongoose helper that runs an extra query behind the scenes to replace `ObjectId` refs. **`$lookup`** is a native MongoDB aggregation stage performing a left join inside the database server.

### Question 184: ⚠️ What happens if a referenced document is deleted?
**Answer:** The referencing document still holds the old `ObjectId`, and `.populate()` returns **`null`** for that field.

### Question 185: ⚠️ Does `populate()` automatically enforce referential integrity?
**Answer:** **No.** MongoDB has no SQL-style foreign key constraints by default — your backend code must handle cascading deletes or orphan checks.

> **One-line Summary (Practical 9):** MongoDB stores BSON documents in collections; use `$match`/`$group`/`$sort` for aggregation, indexes for fast reads, and Mongoose schemas/models with `required`, `unique`, `ref`, `populate()`, `{ new: true }`, and `runValidators: true`.

---
# Practical 10: Complete MERN Stack, JWT Authentication and Role-Based Authorization

## A. MERN Architecture

### Question 1: ⭐ What is MERN?
**Answer:** MERN is a full-stack JavaScript web development stack combining **MongoDB, Express.js, React, and Node.js** to build modern web apps end-to-end.

### Question 2: What is the full form of MERN?
**Answer:** **M**ongoDB, **E**xpress.js, **R**eact, **N**ode.js.

### Question 3: What are the four technologies used in MERN?
**Answer:** MongoDB (database), Express.js (backend API framework), React (frontend UI library), and Node.js (server JavaScript runtime).

### Question 4: What is the role of MongoDB?
**Answer:** Permanently stores application data (users, students, tasks) as flexible JSON-like **BSON documents**.

### Question 5: What is the role of Express?
**Answer:** Handles HTTP routing, middleware (`cors`, `express.json`, JWT auth), validation, and REST API responses.

### Question 6: What is the role of React?
**Answer:** Builds the interactive browser UI using components, hooks, forms, routing, and `fetch()` calls.

### Question 7: What is the role of Node.js?
**Answer:** Runs the Express backend JavaScript code on the server outside the browser.

### Question 8: How do all four technologies work together?
**Answer:** **React** sends HTTP/JSON requests to **Express** running on **Node.js** → Express queries **MongoDB** (via Mongoose) → MongoDB returns data → Express replies with JSON → React updates state and re-renders the UI.

### Question 9: What is frontend development?
**Answer:** Everything the user sees and interacts with inside the browser (HTML, CSS, JS, React).

### Question 10: What is backend development?
**Answer:** Server-side logic that handles APIs, authentication, validation, business rules, and database storage (Node.js, Express, MongoDB).

### Question 11: What is full-stack development?
**Answer:** Building **both** the frontend UI and the backend server/database of a web application.

### Question 12: What is the difference between frontend and backend?
**Answer:** **Frontend** runs on the client browser (presentation & interaction). **Backend** runs on the server (security, APIs, business logic, database).

### Question 13: How does React communicate with Express?
**Answer:** By making asynchronous HTTP requests (`fetch()` or Axios) to Express endpoints like `http://localhost:5000/api/tasks` exchanging JSON.

### Question 14: What is the role of Fetch API in MERN?
**Answer:** Sends `GET`, `POST`, `PUT`, and `DELETE` requests from React to Express (with JSON body and `Authorization: Bearer <token>` header).

### Question 15: What is the role of Mongoose in MERN?
**Answer:** Connects Express/Node to MongoDB and enforces schemas, validation, refs, and `populate()`.

### Question 16: What is a client-server architecture?
**Answer:** A model where clients (browsers/apps) request services/data and a centralized server processes requests and sends back responses.

### Question 17: What is the request-response cycle?
**Answer:** Client sends HTTP request → Server runs middleware & route handler → Database query executes → Server returns HTTP status + JSON response → Client updates UI.

### Question 18: What happens when a user clicks a button to add a student?
**Answer:** React prevents default reload → sends `POST /api/students` with JSON → Express validates & calls `Student.create()` → MongoDB saves doc → Express returns `201` → React reloads list / updates state.

### Question 19: What is an API endpoint?
**Answer:** A specific method + URL path exposed by the server (e.g., `POST /api/login`, `GET /api/students`).

### Question 20: What is the role of JSON in MERN?
**Answer:** JSON is the **common data format** understood seamlessly by React (JS), Express (Node JS), and MongoDB (JSON-like documents).

## B. Authentication

### Question 21: ⭐ What is authentication?
**Answer:** The process of **verifying a user's identity** (confirming who they are), usually with email/password login and a JWT token.

### Question 22: Why is authentication necessary?
**Answer:** To protect private data so only registered, verified users can view, edit, or delete their own records.

### Question 23: What is user registration?
**Answer:** Creating a new user account: validate input, check email isn't duplicate, **hash the password** with bcrypt, and save to MongoDB.

### Question 24: What is user login?
**Answer:** Finding the user by email, comparing the typed password with the stored hash using `bcrypt.compare()`, and returning a signed **JWT token**.

### Question 25: ⭐ What is password hashing?
**Answer:** Passing a password through a **one-way cryptographic algorithm** (like bcrypt) to produce an unreadable string that cannot be reversed back into plain text.

### Question 26: Why should passwords not be stored in plain text?
**Answer:** If the database is leaked or viewed by an attacker, every user's real password (often reused on other sites) is immediately compromised.

### Question 27: What is `bcrypt`?
**Answer:** A popular password-hashing library that automatically uses salts and configurable work factors to resist brute-force attacks.

### Question 28: What is `bcryptjs`?
**Answer:** A pure-JavaScript implementation of bcrypt that installs easily everywhere without native C++ build tools.

### Question 29: What is `bcrypt.hash()`?
**Answer:** Hashes a plain-text password with salt rounds:
```javascript
const hash = await bcrypt.hash(password, 10);
```

### Question 30: What is `bcrypt.compare()`?
**Answer:** Securely checks if a typed login password matches a stored hash, returning `true` or `false`:
```javascript
const isMatch = await bcrypt.compare(password, user.password);
```

### Question 31: What are salt rounds?
**Answer:** The cost factor (commonly `10`) controlling how many times bcrypt hashes internally — higher numbers are slower and harder for attackers to crack.

### Question 32: What is the purpose of a salt?
**Answer:** A random string added to every password before hashing so **two users with the same password** still get completely different hashes.

### Question 33: ⭐ What is the difference between hashing and encryption?
**Answer:** **Hashing** is **one-way** (cannot be decrypted — used for passwords). **Encryption** is **two-way** (can be decrypted back with a key — used for secrets/transit like HTTPS).

### Question 34: Can a hashed password be directly decrypted?
**Answer:** **No.** You can only hash a candidate password and compare the result using `bcrypt.compare()`.

### Question 35: Why should passwords be hashed before saving to MongoDB?
**Answer:** So plain-text passwords **never touch disk, logs, or database backups**.

## C. JWT

### Question 36: ⭐ What is JWT?
**Answer:** A compact, URL-safe, digitally signed token sent by the server after login to prove who the user is on subsequent API requests.

### Question 37: What is the full form of JWT?
**Answer:** **JSON Web Token**.

### Question 38: Why do we use JWT?
**Answer:** For **stateless authentication** — the server doesn't need to store session records in RAM/DB because the signed token itself carries verified user info (`id`, `role`).

### Question 39: ⭐ What are the three parts of JWT?
**Answer:** Separated by dots (`xxxxx.yyyyy.zzzzz`):
1. **Header**
2. **Payload**
3. **Signature**

### Question 40: What is the JWT header?
**Answer:** Base64Url-encoded JSON specifying token type (`JWT`) and signing algorithm (e.g., `HS256`).

### Question 41: What is the JWT payload?
**Answer:** Base64Url-encoded JSON holding **claims** (non-sensitive data like user `id`, `role`, and expiry `exp`).

### Question 42: What is the JWT signature?
**Answer:** A cryptographic hash combining `header + payload + secret key` so the server can detect if anyone tampered with the token.

### Question 43: What is `jwt.sign()`?
**Answer:** Creates and signs a JWT during login:
```javascript
const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: "1h" });
```

### Question 44: What is `jwt.verify()`?
**Answer:** Checks both the **signature** (using `SECRET`) and **expiration**; returns the decoded payload if valid, or throws an error if invalid/expired.

### Question 45: What is `jwt.decode()`?
**Answer:** Only Base64-decodes the payload **without verifying** the signature or expiry. Never trust `jwt.decode()` for security!

### Question 46: ⚠️ What is the difference between `verify` and `decode`?
**Answer:** `jwt.verify()` **authenticates** the token (safe for auth middleware). `jwt.decode()` just **reads** the payload blindly (unsafe for auth).

### Question 47: What is a secret key?
**Answer:** A strong private string stored in `.env` (`JWT_SECRET`) used by the server to sign and verify JWTs.

### Question 48: Why should the JWT secret be kept private?
**Answer:** Anyone who learns `JWT_SECRET` can **forge fake tokens** for any user or admin account.

### Question 49: What is token expiry?
**Answer:** A built-in time limit after which a JWT is automatically rejected by `jwt.verify()`, reducing damage if a token is stolen.

### Question 50: What is `expiresIn`?
**Answer:** The option passed to `jwt.sign()` setting token lifetime (e.g., `"15m"`, `"1h"`, `"1d"`).

### Question 51: What happens when a token expires?
**Answer:** `jwt.verify()` throws `TokenExpiredError`, middleware returns `401`/`403`, and the user must log in again (or use a refresh token).

### Question 52: What is a Bearer token?
**Answer:** A token sent with the prefix `"Bearer "` in the `Authorization` header (`Authorization: Bearer <token>`).

### Question 53: What is the `Authorization` header?
**Answer:** The standard HTTP request header used to carry authentication credentials (like a Bearer JWT) from client to server.

### Question 54: How is a JWT sent from React to Express?
**Answer:**
```javascript
fetch("http://localhost:5000/api/tasks", {
  headers: { Authorization: `Bearer ${token}` }
});
```

### Question 55: What happens if a token is missing?
**Answer:** Auth middleware rejects the request with **`401 Unauthorized`**.

### Question 56: What happens if a token is invalid?
**Answer:** `jwt.verify()` throws an error, and middleware rejects the request (`401`/`403`).

### Question 57: What happens if a token is expired?
**Answer:** `jwt.verify()` rejects it as expired, so the user must authenticate again.

### Question 58: ⚠️ Is JWT encrypted by default?
**Answer:** **No!** Standard JWTs are **signed**, not encrypted. Their payload is only Base64Url-encoded.

### Question 59: ⚠️ Can someone read the payload of a normal signed JWT?
**Answer:** **Yes!** Anyone can paste a JWT into a Base64 decoder (like jwt.io) and read the payload — they just can't *alter* it without breaking the signature.

### Question 60: ⚠️ Should sensitive information be stored inside a JWT?
**Answer:** **No.** Never store passwords, card numbers, or private secrets inside a JWT payload — only minimal IDs and roles.

### Question 61: What is stateless authentication?
**Answer:** The server does not keep login sessions in memory/DB; every request carries a self-contained signed JWT verified on the fly.

### Question 62: ⭐ What is the difference between session-based authentication and JWT authentication?
**Answer:** **Session auth** stores user state on the server and sends a session ID cookie. **JWT auth** is stateless — user claims live inside a signed token sent by the client.

### Question 63: What is a refresh token?
**Answer:** A longer-lived token used to request a fresh short-lived access JWT silently so users don't have to keep typing their password.

## D. Authorization and Roles

### Question 64: ⭐ What is authorization?
**Answer:** Checking **what an authenticated user is allowed to access or do** (e.g., admin vs normal user).

### Question 65: What is role-based access control?
**Answer:** Granting or denying API permissions based on a user's assigned **role** (`user`, `teacher`, `admin`).

### Question 66: What is RBAC?
**Answer:** **Role-Based Access Control**.

### Question 67: ⭐ What is the difference between authentication and authorization?
**Answer:** **Authentication** = verifying identity (*Who are you?* → `401`). **Authorization** = checking permissions (*Are you allowed?* → `403`).

### Question 68: What is an admin?
**Answer:** A privileged role allowed to manage users, view all records, or perform restricted actions (delete/edit global data).

### Question 69: What is a normal user?
**Answer:** A standard account limited to regular features and its own personal records.

### Question 70: Why do we assign roles to users?
**Answer:** To follow the **principle of least privilege** — every user only gets the exact permissions they need.

### Question 71: What is the purpose of the `role` field in a user schema?
**Answer:** Stores the user's permission level in MongoDB so it can be embedded in the JWT and checked by authorization middleware.

### Question 72: What is an `enum` in Mongoose?
**Answer:** Restricts allowed role values: `role: { type: String, enum: ["user", "admin"], default: "user" }`.

### Question 73: What is default role?
**Answer:** The safest lowest-privilege role assigned automatically on signup (e.g., `"user"` or `"student"`).

### Question 74: How do you restrict an API to admins?
**Answer:** Chain `verifyToken` followed by `allowRole("admin")` on that route.

### Question 75: What is admin middleware?
**Answer:** Middleware checking `if (req.user.role !== "admin") return res.status(403).json({ error: "Forbidden" }); next();`.

### Question 76: What is the difference between auth middleware and admin middleware?
**Answer:** **Auth middleware** verifies the JWT and sets `req.user` (`401` on fail). **Admin middleware** runs *after* it and checks `req.user.role === "admin"` (`403` on fail).

### Question 77: Why should authorization be checked on the backend?
**Answer:** Frontend checks can always be bypassed. Only backend middleware stops unauthorized HTTP calls from touching the database.

### Question 78: ⚠️ Is hiding a button in React enough to secure an API?
**Answer:** **No!** Anyone can still send `DELETE /api/students/1` directly via Postman or `curl`.

### Question 79: What happens if a normal user manually sends a DELETE request?
**Answer:** If admin middleware protects the route, the backend rejects it with **`403 Forbidden`**.

### Question 80: ⭐ What is the difference between `401` and `403`?
**Answer:** `401 Unauthorized` = not logged in / invalid token. `403 Forbidden` = logged in, but wrong role/permission.

### Question 81: Can a user change their role through the browser?
**Answer:** Not safely — a JWT payload change breaks its signature! Only if the backend blindly trusts `req.body.role` during registration/update can an attacker escalate privileges.

### Question 82: ⚠️ Why should users not be allowed to assign themselves admin privileges during registration?
**Answer:** Otherwise anyone could send `{"role": "admin"}` in Postman during signup and take over the entire system. Always hardcode or restrict the default role on the server.

## E. Middleware and Protected APIs

### Question 83: What is authentication middleware?
**Answer:** Middleware that extracts the Bearer JWT from `req.headers.authorization`, verifies it with `jwt.verify()`, attaches `req.user`, and calls `next()`.

### Question 84: What is authorization middleware?
**Answer:** Middleware that runs after authentication and verifies `req.user.role` matches the required role(s) before calling `next()`.

### Question 85: How does JWT middleware work?
**Answer:**
```javascript
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(403).json({ error: "Invalid token" });
  }
}
```

### Question 86: What does `jwt.verify()` do inside middleware?
**Answer:** Validates the token's cryptographic signature and expiry, returning the decoded payload (e.g., `{ id, role }`) or throwing an error.

### Question 87: What is `req.user`?
**Answer:** A custom property attached to Express's `req` object by auth middleware to pass the logged-in user's details into downstream controllers.

### Question 88: Why do we store decoded user details in `req.user`?
**Answer:** So later middleware (`allowRole`) and route handlers can immediately know *who* made the request (`req.user.id`, `req.user.role`).

### Question 89: What is `next()`?
**Answer:** Passes control from the middleware to the next middleware or final route handler.

### Question 90: Why do we use middleware before protected routes?
**Answer:** So unauthenticated or unauthorized requests are blocked **before** any database read/write code runs.

### Question 91: What is a protected API?
**Answer:** Any backend endpoint that requires a valid JWT (and optionally a specific role) before responding.

### Question 92: How do you protect a GET route?
**Answer:** `app.get("/api/tasks", verifyToken, getTasks);`

### Question 93: How do you protect a POST route?
**Answer:** `app.post("/api/tasks", verifyToken, createTask);`

### Question 94: How do you protect DELETE operations?
**Answer:** `app.delete("/api/tasks/:id", verifyToken, allowRole("admin"), deleteTask);`

### Question 95: What happens when middleware returns a `401` response?
**Answer:** The request stops immediately — `next()` is never called and the client knows it must log in / send a valid token.

### Question 96: What happens when admin middleware returns a `403` response?
**Answer:** The request stops immediately — the user is authenticated, so login won't fix it; they lack the required role.

## F. React and Backend Integration

### Question 97: How does React connect to the backend?
**Answer:** Through HTTP calls (`fetch()` or Axios) targeting backend API URLs (e.g., `http://localhost:5000/api/...`).

### Question 98: What is Fetch API?
**Answer:** The built-in JavaScript function used in React to send HTTP requests to Express and parse JSON responses.

### Question 99: How do you send POST requests from React?
**Answer:**
```javascript
await fetch(API, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title }),
});
```

### Question 100: How do you send GET requests from React?
**Answer:** `const res = await fetch(API); const data = await res.json();`

### Question 101: How do you send PUT requests from React?
**Answer:**
```javascript
await fetch(`${API}/${id}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title }),
});
```

### Question 102: How do you send DELETE requests from React?
**Answer:** `await fetch(`${API}/${id}`, { method: "DELETE" });`

### Question 103: What is `JSON.stringify()`?
**Answer:** Converts a JS object into a JSON string so it can travel inside the `fetch()` request `body`.

### Question 104: What is `response.json()`?
**Answer:** Parses the JSON response string returned by Express back into a usable JS array/object.

### Question 105: How do you send JWT in request headers?
**Answer:** Pass `Authorization: ` `` `Bearer ${token}` `` inside the `headers` object of `fetch()`.

### Question 106: What is the purpose of the `Authorization` header?
**Answer:** Delivers the Bearer JWT on every protected API call so Express middleware can verify the user.

### Question 107: What is CORS?
**Answer:** Cross-Origin Resource Sharing — browser security restricting cross-port/cross-domain requests unless the backend explicitly allows them.

### Question 108: Why do we use the `cors` package?
**Answer:** Calling `app.use(cors())` (or `cors({ origin: process.env.CLIENT_URL })`) lets React on port `5173` call Express on port `5000`.

### Question 109: What happens if the backend does not allow the frontend origin?
**Answer:** The browser **blocks the response** and logs a CORS error in DevTools (even if the backend processed the request).

### Question 110: What is the difference between frontend validation and backend validation?
**Answer:** **Frontend** gives fast UX feedback inside the browser. **Backend** enforces true data integrity and security against raw API requests.

### Question 111: Why is backend validation necessary?
**Answer:** Because anyone can bypass React completely and send bad data directly via Postman or `curl`.

### Question 112: How does React update the UI after a successful CRUD operation?
**Answer:** Either re-call `loadItems()` to fetch the fresh list from MongoDB, or update state directly (`setItems(...)`).

### Question 113: What is conditional rendering based on a user role?
**Answer:** Showing extra UI only to matching roles: `{user.role === "admin" && <button>Delete</button>}`.

### Question 114: What is the purpose of `useState` in the MERN frontend?
**Answer:** Holds live data (`items`/`tasks`), form inputs (`title`, `email`, `password`), `token`, `loading`, and `error` messages.

### Question 115: What is the purpose of `loadStudents()`?
**Answer:** A reusable async function that fetches the latest student list from Express (`GET`) and updates state — called on mount and after Add/Edit/Delete.

### Question 116: How do you implement logout?
**Answer:** Remove the stored token (`localStorage.removeItem("token")`), reset `token`/`user` state to `""`/`null`, and redirect to `/login`.

### Question 117: ⚠️ What happens if the React page is refreshed when the token is stored only in component state?
**Answer:** React state resets on refresh, so the user gets **logged out** immediately. Storing in `localStorage` (or an `HttpOnly` cookie) keeps them logged in across reloads.

## G. GitHub and Deployment

### Question 118: What is Git?
**Answer:** A distributed **version control system** that tracks changes in your source code locally over time.

### Question 119: What is GitHub?
**Answer:** A cloud hosting platform for Git repositories — used for backup, sharing code, collaboration, and connecting deployment services.

### Question 120: What is version control?
**Answer:** Tracking history of code edits so you can see who changed what, revert mistakes, and work on separate branches safely.

### Question 121: Why do developers use GitHub?
**Answer:** Portfolio visibility, team collaboration (pull requests), backup, and automated CI/CD deployment.

### Question 122: What is a repository?
**Answer:** A project folder tracked by Git (containing `.git/` history and all project files).

### Question 123: What is `git init`?
**Answer:** Initializes a new local Git repository in the current folder.

### Question 124: What is `git add .`?
**Answer:** Stages all modified/new files in the current directory to be included in the next commit.

### Question 125: What is `git commit`?
**Answer:** Saves a snapshot of staged changes into local Git history with a message (`git commit -m "Initial commit"`).

### Question 126: What is `git push`?
**Answer:** Uploads local commits to the remote repository on GitHub (`git push origin main`).

### Question 127: What is `git pull`?
**Answer:** Downloads and merges the latest commits from GitHub into your local branch.

### Question 128: What is a branch?
**Answer:** An independent line of development letting you build features or fixes without disturbing `main`.

### Question 129: What is the `main` branch?
**Answer:** The default primary branch holding the stable, production-ready code.

### Question 130: ⭐ What is `.gitignore`?
**Answer:** A file listing folders and files Git should **ignore and never commit** (like `node_modules/`, `.env`, `dist/`).

### Question 131: Why should `node_modules` not be uploaded?
**Answer:** It is huge (thousands of files) and can be regenerated anytime with `npm install` using `package.json`.

### Question 132: ⭐ Why should `.env` not be uploaded?
**Answer:** It contains **secret credentials** (`MONGO_URI`, `JWT_SECRET`, API keys). Share an empty `.env.example` template instead.

### Question 133: What is deployment?
**Answer:** Publishing your app on live cloud servers so anyone can access it via a public URL.

### Question 134: What is production?
**Answer:** The live environment used by real end users (optimized builds, Atlas DB, secret env vars, HTTPS).

### Question 135: What is the difference between local development and production?
**Answer:** **Development** runs on `localhost` with debug logs and local DB. **Production** runs on public HTTPS domains with cloud DB (Atlas), minified builds, and strict security/env vars.

### Question 136: What is frontend hosting?
**Answer:** Platforms that build and serve static React files globally via CDN — e.g., **Vercel** or **Netlify**.

### Question 137: What is backend hosting?
**Answer:** Platforms that run a live Node.js/Express server continuously — e.g., **Render**, **Railway**, or **Fly.io**.

### Question 138: What is MongoDB Atlas?
**Answer:** Cloud-hosted MongoDB database providing a public connection URI for deployed Express backends.

### Question 139: Why do we use environment variables in deployment?
**Answer:** So each host (Render, Vercel) injects its own `PORT`, `MONGO_URI`, `JWT_SECRET`, and `VITE_API_URL` without changing code.

### Question 140: Why should `localhost` URLs be changed before deployment?
**Answer:** `localhost` points to the **user's own computer**, not your deployed server! Use `import.meta.env.VITE_API_URL` on the frontend and `process.env.CLIENT_URL` on the backend.

## H. Practical and Tricky Questions

### Question 141: Explain the complete registration process in a MERN application.
**Answer:** React collects `name`, `email`, `password` → `POST /api/register` → Express validates input & checks duplicate email → `bcrypt.hash(password, 10)` → `User.create()` saves to MongoDB → Express returns `201` (without password!).

### Question 142: Explain the complete login process.
**Answer:** React sends `POST /api/login` (`email`, `password`) → Express looks up user by email → `bcrypt.compare(password, user.password)` → if valid, signs JWT with `jwt.sign({ id, role }, SECRET)` → returns `{ token }` → React saves token in state/`localStorage`.

### Question 143: How does bcrypt work during registration?
**Answer:** Generates a random salt and computes a slow one-way hash (`await bcrypt.hash(password, 10)`) which is stored in MongoDB instead of plain text.

### Question 144: How does bcrypt work during login?
**Answer:** Extracts the salt embedded in the stored hash, hashes the incoming password the same way, and safely compares both results via `bcrypt.compare()`.

### Question 145: How is a JWT generated?
**Answer:** `jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" })`.

### Question 146: How is a JWT verified?
**Answer:** Extract the token from `Authorization: Bearer <token>` and call `jwt.verify(token, process.env.JWT_SECRET)` inside middleware.

### Question 147: How do you create a protected API?
**Answer:** Add `verifyToken` middleware before the controller: `app.get("/api/tasks", verifyToken, getTasks)`.

### Question 148: How do you create an admin-only API?
**Answer:** Chain `verifyToken` + `allowRole("admin")`: `app.delete("/api/users/:id", verifyToken, allowRole("admin"), deleteUser)`.

### Question 149: How do you implement student CRUD in MERN?
**Answer:** Build Express/Mongoose endpoints (`GET`/`POST`/`PUT`/`DELETE /api/students`) and connect React forms/buttons calling each endpoint via `fetch()`, then refresh the list.

### Question 150: How do you connect React to MongoDB through Express?
**Answer:** React calls Express (`fetch`) → Express calls Mongoose → Mongoose queries MongoDB.

### Question 151: ⭐ Why should React not connect directly to MongoDB?
**Answer:** React runs in the public browser — putting DB credentials inside frontend JS would expose your **entire database** to every visitor. Express acts as a secure gatekeeper.

### Question 152: ⚠️ What happens if the JWT secret is changed?
**Answer:** Every previously issued token fails `jwt.verify()` immediately, effectively **logging out all users** until they sign in again.

### Question 153: What happens if a user sends an invalid token?
**Answer:** `jwt.verify()` throws `JsonWebTokenError` and middleware returns `403` (or `401`).

### Question 154: What happens if a normal user accesses an admin route?
**Answer:** `verifyToken` passes, then `allowRole("admin")` blocks the request with **`403 Forbidden`**.

### Question 155: ⚠️ What happens if you remove the auth middleware?
**Answer:** The route becomes **completely public** — anyone without a login/token can call it, and `req.user` will be `undefined`.

### Question 156: What happens if you remove `adminOnly` middleware?
**Answer:** **Any logged-in user** (even a basic student/user) can perform admin-only actions!

### Question 157: Why should passwords never be returned in API responses?
**Answer:** Even hashed passwords are sensitive data — always exclude them using `.select("-password")` or returning only `{ id, name, email, role }`.

### Question 158: Why should passwords be hashed before saving?
**Answer:** So a database leak never reveals users' actual plain-text passwords.

### Question 159: What happens if a user registers with an existing email?
**Answer:** MongoDB rejects it with error `11000` (if `unique: true`) or your `User.findOne({ email })` check returns `400 Bad Request` (`"Email already exists"`).

### Question 160: What happens if the MongoDB database is disconnected?
**Answer:** Mongoose queries fail/time out and `try/catch` returns `500 Internal Server Error` until the connection is restored.

### Question 161: Why do we use `try/catch` with async API functions?
**Answer:** To gracefully catch rejected Promises (network drops, DB errors, invalid tokens) instead of crashing the Node server or freezing React.

### Question 162: Explain the complete flow from React form submission to MongoDB storage.
**Answer:** User submits form → `e.preventDefault()` → React validates & sends `fetch(POST, JSON)` → Express `express.json()` parses `req.body` → Auth middleware verifies JWT (if protected) → Controller validates & calls `Model.create()` → MongoDB stores BSON doc → Express returns `201` JSON → React updates state & re-renders.

### Question 163: Explain the complete flow from login to accessing a protected route.
**Answer:** User submits email/password → Express verifies hash with `bcrypt.compare()` → Express signs & returns JWT → React saves token → React calls protected route with `Authorization: Bearer <token>` → `verifyToken` verifies signature & sets `req.user` → Route returns protected data.

### Question 164: What is the difference between authentication in React and authentication in Express?
**Answer:** **React** only manages **UI state** (showing login/dashboard & storing the token to send). **Express** performs the **real security verification** (passwords, JWT signature, expiry, roles).

### Question 165: ⭐ Why is backend authorization more important than hiding frontend elements?
**Answer:** Hiding a button only improves UI cleanliness. Any attacker can still invoke the API endpoint directly with Postman/scripts — only **backend authorization middleware** actually enforces permissions.

> **One-line Summary (Practical 10):** Hash passwords with `bcrypt`, issue signed JWTs with `jwt.sign()`, verify tokens (`401`) and roles (`403`) on the backend, connect React to Express via `fetch()` + `cors()`, and keep `.env` and `node_modules/` in `.gitignore`.

---
# Section 11: Common JavaScript and Programming Questions

### Question 1: What is a variable?
**Answer:** A named memory location used to store data that can change during program execution (e.g., `let score = 0;`).

### Question 2: What is a constant?
**Answer:** A variable binding whose reference cannot be reassigned after initialization (`const PI = 3.14;`).

### Question 3: What is a data type?
**Answer:** Defines what kind of value a variable holds — such as `String`, `Number`, `Boolean`, `Object`, `Array`, `null`, or `undefined`.

### Question 4: What is type conversion?
**Answer:** Deliberately changing a value from one type to another using functions like `Number("42")`, `String(10)`, or `Boolean(1)`.

### Question 5: What is type coercion?
**Answer:** Automatic (implicit) type conversion performed by JavaScript — e.g., `"5" + 2` becomes `"52"`, and `5 == "5"` is `true`.

### Question 6: What is the difference between implicit and explicit conversion?
**Answer:** **Implicit** (coercion) is done automatically by JS (`"5" - 2 === 3`). **Explicit** is written by the programmer (`Number("5") - 2 === 3`).

### Question 7: What is a conditional statement?
**Answer:** Controls which block of code runs based on a true/false condition (`if`, `else if`, `else`, `switch`, ternary).

### Question 8: What is the difference between `if-else` and `switch`?
**Answer:** `if-else` handles ranges and complex boolean conditions. `switch` is cleaner when comparing **one variable** against many exact constant values.

### Question 9: What is a loop?
**Answer:** Repeats a block of code multiple times until a condition becomes false (`for`, `while`, `do-while`, `for...of`).

### Question 10: What is the difference between `for`, `while` and `do-while`?
**Answer:** `for` is best when the iteration count is known. `while` runs while a condition holds (may execute 0 times). `do-while` runs **at least once** before checking the condition.

### Question 11: What is a function?
**Answer:** A reusable named block of code that performs a specific task and optionally returns a result.

### Question 12: What are function parameters?
**Answer:** Placeholder variable names listed in the function **definition**: `function add(a, b)`.

### Question 13: What are function arguments?
**Answer:** Actual values passed into the function when **calling** it: `add(5, 3)`.

### Question 14: What is a return value?
**Answer:** The result sent back by a function using the `return` keyword (`undefined` if omitted).

### Question 15: What is recursion?
**Answer:** When a function calls itself until it hits a **base case** stopping condition (e.g., factorial or tree traversal).

### Question 16: What is an exception?
**Answer:** An unexpected runtime error event (like `TypeError` or network failure) that interrupts normal code flow.

### Question 17: What is error handling?
**Answer:** Detecting and gracefully responding to errors using `try/catch/finally` or `.catch()` so the application doesn't crash.

### Question 18: What is `try/catch/finally`?
**Answer:** `try` runs risky code; `catch (err)` handles errors if thrown; `finally` always runs afterward for cleanup.

### Question 19: What is debugging?
**Answer:** Finding and fixing errors in code using `console.log()`, browser DevTools, breakpoints, Postman, and error stack traces.

### Question 20: What is a syntax error?
**Answer:** Violating language grammar rules (e.g., missing `}` or `)`). Code fails to parse/run at all.

### Question 21: What is a runtime error?
**Answer:** Code has valid syntax but crashes *while running* (e.g., calling `.map()` on `undefined` or reading a property of `null`).

### Question 22: What is a logical error?
**Answer:** Code runs without crashing, **but produces the wrong answer** (e.g., using `<` instead of `>`).

### Question 23: What is an API?
**Answer:** **Application Programming Interface** — a defined contract allowing two programs (like React and Express) to exchange data.

### Question 24: What is a library?
**Answer:** A collection of reusable helper functions/components **you call** when needed (e.g., React, bcrypt, Lodash).

### Question 25: What is a framework?
**Answer:** A structured platform that defines the app's architecture and **calls your code** inside its lifecycle (e.g., Express, Angular, Next.js).

### Question 26: ⭐ What is the difference between a library and a framework?
**Answer:** **Inversion of Control** — with a **library**, *you* control the flow and call it. With a **framework**, *it* controls the flow and calls your handlers/routes.

### Question 27: What is a package?
**Answer:** A reusable module or library distributed via npm with its own `package.json` (e.g., `express`, `mongoose`).

### Question 28: What is a dependency?
**Answer:** An external package your project relies on to function, listed under `dependencies` in `package.json`.

### Question 29: What is asynchronous programming?
**Answer:** Starting slow operations (API calls, DB queries, timers) without blocking the rest of the program, handling results later.

### Question 30: What is event-driven programming?
**Answer:** A style where code runs in response to **events** — such as browser clicks/submits or incoming HTTP requests in Node.js.

---

# Section 12: Code Output and Debugging Questions

### Question 1: Output of `console.log(typeof "Hello")`?
**Answer:** **`"string"`** — `"Hello"` is a string literal.

### Question 2: Output of `console.log(typeof 10)`?
**Answer:** **`"number"`** — JavaScript uses one `number` type for integers and decimals.

### Question 3: Output of `console.log(5 == "5")`?
**Answer:** **`true`** — `==` coerces `"5"` to `5` before comparing.

### Question 4: Output of `console.log(5 === "5")`?
**Answer:** **`false`** — `===` compares both value and type (`number` vs `string`).

### Question 5: Output of `console.log(null == undefined)`?
**Answer:** **`true`** — JavaScript's loose equality treats `null` and `undefined` as equal.

### Question 6: Output of `console.log(null === undefined)`?
**Answer:** **`false`** — different types (`null` vs `undefined`).

### Question 7: ⚠️ What happens when a `const` variable is reassigned?
- **Problem:** `const x = 10; x = 20;`
- **Reason:** `const` prevents reassigning the variable binding.
- **Corrected code:** `let x = 10; x = 20;`
- **Explanation:** Use `let` when the variable needs to be reassigned later.

### Question 8: What happens when a `let` variable is declared twice in the same scope?
- **Problem:** `let a = 1; let a = 2;`
- **Reason:** `SyntaxError: Identifier 'a' has already been declared`.
- **Corrected code:** `let a = 1; a = 2;`
- **Explanation:** Re-assign without repeating `let`.

### Question 9: Output of `[1,2,3].map(x => x * 2)`?
**Answer:** **`[2, 4, 6]`** — `map()` transforms every element into a new array.

### Question 10: Output of `[1,2,3].filter(x => x > 1)`?
**Answer:** **`[2, 3]`** — keeps all matching elements.

### Question 11: Output of `[1,2,3].find(x => x > 1)`?
**Answer:** **`2`** — `find()` stops at the **first** matching element.

### Question 12: Output of `[1,2,3].length`?
**Answer:** **`3`** — total number of elements.

### Question 13: Output of `"hello".toUpperCase()`?
**Answer:** **`"HELLO"`** — strings are immutable, returns a new uppercase string.

### Question 14: ⚠️ Output of `[1,2,3].push(4)`?
**Answer:** **`4`** (the **new array length**, NOT the array itself!). The array becomes `[1, 2, 3, 4]`.

### Question 15: What does `slice()` return?
**Answer:** A **new shallow-copied array** of selected items (e.g., `[1, 2, 3, 4].slice(1, 3)` returns `[2, 3]`) without mutating the original.

### Question 16: What does `splice()` modify?
**Answer:** It **mutates the original array** in place (adding/removing/replacing elements) and returns an array of removed items.

### Question 17: What happens if an array index does not exist?
**Answer:** Returns **`undefined`** (e.g., `[1, 2][10]` → `undefined`). No crash unless you read a property on it.

### Question 18: What happens if you access a missing object property?
**Answer:** Returns **`undefined`** (e.g., `user.phone` → `undefined`).

### Question 19: What happens if you call a function before its declaration?
**Answer:** Works for **function declarations** (`function greet() {}`) because they are hoisted. Fails with `ReferenceError` for `const greet = () => {}`.

### Question 20: Output of a function that has no `return` statement?
**Answer:** **`undefined`**.

### Question 21: What happens if a React component does not return JSX?
- **Problem:** `function Box() { <h1>Hi</h1>; }`
- **Reason:** Without `return`, the component returns `undefined` (renders nothing / error in older React).
- **Corrected code:** `function Box() { return <h1>Hi</h1>; }`
- **Explanation:** Always `return` valid JSX (or `null` intentionally).

### Question 22: What happens if React list elements do not have keys?
- **Problem:** `items.map((x) => <li>{x.name}</li>)`
- **Reason:** React logs a missing `key` warning and may mishandle DOM reuse on updates.
- **Corrected code:** `items.map((x) => <li key={x.id}>{x.name}</li>)`
- **Explanation:** A stable unique `key` identifies each list item.

### Question 23: What happens if `useState` is called outside a component?
- **Problem:** `const [x, setX] = useState(0);` at top level of a file.
- **Reason:** Violates the Rules of Hooks (throws `Invalid hook call`).
- **Corrected code:** Move `useState(0)` **inside** the function component body.
- **Explanation:** Hooks require React's active component render context.

### Question 24: What happens if `useEffect` has no dependency array?
- **Problem:** `useEffect(() => { fetchData(); });`
- **Reason:** Runs after **every** render → causes infinite re-fetch loop when `setState` is called.
- **Corrected code:** `useEffect(() => { fetchData(); }, []);`
- **Explanation:** Empty `[]` runs the effect once on mount.

### Question 25: What happens if a `fetch` request is not awaited?
- **Problem:** `const res = fetch(url); const data = res.json();`
- **Reason:** `res` is a pending Promise, not a `Response`, so `res.json is not a function`.
- **Corrected code:** `const res = await fetch(url); const data = await res.json();`
- **Explanation:** Inside an `async` function, `await` unwraps the Promise.

### Question 26: What happens if `response.json()` is not awaited?
- **Problem:** `const data = res.json(); console.log(data.map);`
- **Reason:** `res.json()` returns a **Promise**, not parsed JSON.
- **Corrected code:** `const data = await res.json();`
- **Explanation:** Always `await` `res.json()` before accessing fields or calling `.map()`.

### Question 27: What happens if `express.json()` is removed?
- **Problem:** `app.post("/api/books", (req, res) => { const { title } = req.body; });`
- **Reason:** `req.body` is **`undefined`**, throwing `TypeError: Cannot destructure property 'title' of 'req.body'`.
- **Corrected code:** Add `app.use(express.json());` before routes.
- **Explanation:** Parses incoming JSON body into `req.body`.

### Question 28: What happens if `next()` is not called in middleware?
- **Problem:** `app.use((req, res, next) => { console.log(req.url); });`
- **Reason:** Request hangs forever because control never moves to the route handler.
- **Corrected code:** `app.use((req, res, next) => { console.log(req.url); next(); });`
- **Explanation:** `next()` passes control forward in the middleware pipeline.

### Question 29: What happens if MongoDB is disconnected?
- **Problem:** Wrong URI or MongoDB service stopped.
- **Reason:** `mongoose.connect()` fails with `ECONNREFUSED` or timeout.
- **Corrected code:** Start local MongoDB / check Atlas IP whitelist & `.env` URI, and wrap queries in `try/catch`.
- **Explanation:** Ensure DB is reachable before accepting requests.

### Question 30: What happens if a required Mongoose field is missing?
- **Problem:** `await User.create({ email: "a@b.com" })` when `name` is `required: true`.
- **Reason:** Throws `ValidationError: Path 'name' is required`.
- **Corrected code:** Validate input and return `400`: `if (!name) return res.status(400).json({ error: "Name required" });`
- **Explanation:** Catch Mongoose errors and reply with HTTP `400` instead of crashing.

### Question 31: What happens if a unique email is inserted twice?
- **Problem:** Second user registers with an email already in MongoDB.
- **Reason:** MongoDB throws duplicate key error **`E11000`**.
- **Corrected code:** Check `const exists = await User.findOne({ email }); if (exists) return res.status(400).json({ error: "Email exists" });`
- **Explanation:** Prevents duplicate accounts with a clean message.

### Question 32: What happens if `jwt.verify()` receives an invalid token?
- **Problem:** Calling `jwt.verify(token, SECRET)` without `try/catch`.
- **Reason:** Throws `JsonWebTokenError` (or `TokenExpiredError`), crashing the request with `500`.
- **Corrected code:** Wrap `jwt.verify()` in `try/catch` and return `res.status(403).json({ error: "Invalid token" });`.
- **Explanation:** Safely rejects forged or expired tokens.

### Question 33: What happens if `bcrypt.compare()` receives a wrong password?
- **Problem:** Checking `if (await bcrypt.compare(pw, hash))` without handling `false`.
- **Reason:** `bcrypt.compare()` returns **`false`** (it does not throw).
- **Corrected code:** `if (!(await bcrypt.compare(pw, user.password))) return res.status(401).json({ error: "Invalid credentials" });`
- **Explanation:** Explicitly reject invalid passwords with `401`.

### Question 34: What happens if a normal user accesses an admin route?
- **Problem:** Route only has `verifyToken`, missing `allowRole("admin")`.
- **Reason:** Any logged-in user can access admin data.
- **Corrected code:** `app.get("/api/admin", verifyToken, allowRole("admin"), handler);`
- **Explanation:** Role middleware blocks non-admins with **`403 Forbidden`**.

### Question 35: What happens if a route URL is incorrect?
- **Problem:** Calling `/api/book` when route is `/api/books`.
- **Reason:** Express cannot match the route and sends **`404 Cannot GET /api/book`**.
- **Corrected code:** Match the exact route path and HTTP method on both React `fetch()` and Express.
- **Explanation:** URLs and methods must match verbatim.

---

# Section 13: Examiner Modification Questions

Each answer shows **what to change**, the **file**, the **exact code**, and **why it works**.

1. **Add a phone number to the HTML form** (`01-html5-semantic-forms.html`) — Add an input inside `<form>`:
   ```html
   <label for="phone">Phone:</label>
   <input id="phone" name="phone" type="tel" pattern="[0-9]{10}" required />
   ```
   *Why:* `type="tel"` shows a numeric keypad and `pattern="[0-9]{10}"` enforces exactly 10 digits.

2. **Make the password field require at least 8 characters** (`01-html5-semantic-forms.html`) — Update `minlength`:
   ```html
   <input id="password" name="password" type="password" required minlength="8" />
   ```
   *Why:* Browser blocks submission if fewer than 8 characters are entered.

3. **Add a new course option to a dropdown** (`01-html5-semantic-forms.html`) — Inside `<select>`:
   ```html
   <option value="btech">B.Tech</option>
   ```
   *Why:* Each `<option>` adds a selectable menu item with the value sent on submit.

4. **Add a checkbox for hobbies** (`01-html5-semantic-forms.html`) — Inside `<form>`:
   ```html
   <label><input type="checkbox" name="hobbies" value="coding" /> Coding</label>
   <label><input type="checkbox" name="hobbies" value="music" /> Music</label>
   ```
   *Why:* Checkboxes allow selecting multiple independent values.

5. **Change the background color using CSS** (`02-css3-responsive-layout.html`) — In `<style>`:
   ```css
   body { background-color: #e0f2fe; }
   ```
   *Why:* Updates the page background via the `body` element selector.

6. **Make a 3-column Grid layout responsive** (`02-css3-responsive-layout.html`) — In `<style>`:
   ```css
   .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
   @media (max-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }
   @media (max-width: 480px) { .grid { grid-template-columns: 1fr; } }
   ```
   *Why:* Media queries drop column count as viewport shrinks.

7. **Change navbar to vertical on mobile** (`02-css3-responsive-layout.html`):
   ```css
   @media (max-width: 480px) {
     .navbar { flex-direction: column; gap: 10px; }
   }
   ```
   *Why:* Switches Flexbox main axis from horizontal row to vertical column.

8. **Center a card using Flexbox** (`02-css3-responsive-layout.html`):
   ```css
   .wrapper { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
   ```
   *Why:* Centers horizontally (`justify-content`) and vertically (`align-items`).

9. **Add a delete button to a JS student list** (`03-js-es6-async-fetch.html`):
   ```javascript
   const remove = (i) => { students.splice(i, 1); render(); };
   ```
   *Why:* Removes item at index `i` and re-renders the list.

10. **Filter students based on age** (`03-js-es6-async-fetch.html`):
    ```javascript
    const adults = students.filter((s) => s.age >= 20);
    ```
    *Why:* Keeps only students meeting the age condition without mutating original array.

11. **Sort an array of student names** (`03-js-es6-async-fetch.html`):
    ```javascript
    names.sort((a, b) => a.localeCompare(b));
    ```
    *Why:* Sorts strings alphabetically regardless of case.

12. **Display only student names using `map()`** (`03-js-es6-async-fetch.html`):
    ```javascript
    list.innerHTML = students.map((s) => `<li>${s.name}</li>`).join("");
    ```
    *Why:* Transforms each object to an `<li>` containing just its name.

13. **Fetch posts instead of users from an API** (`03-js-es6-async-fetch.html`):
    ```javascript
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    ```
    *Why:* Changes the endpoint URL to return post objects (`title`, `body`).

14. **Display only the first 5 API records** (`03-js-es6-async-fetch.html` / `07-react-api-search-pagination.jsx`):
    ```javascript
    data.slice(0, 5).map((item) => `<li>${item.title}</li>`)
    ```
    *Why:* `slice(0, 5)` takes indices `0..4`.

15. **Search users by email** (`07-react-api-search-pagination.jsx`):
    ```javascript
    const filtered = users.filter((u) => u.email.toLowerCase().includes(search.toLowerCase()));
    ```
    *Why:* Switches the matched field from `title` to `email` case-insensitively.

16. **Add a loading message to an API application** (`07-react-api-search-pagination.jsx`):
    ```jsx
    if (loading) return <p>Loading data...</p>;
    ```
    *Why:* Renders feedback immediately while `fetch()` is pending.

17. **Add a counter reset button in React** (`04-react-basics-hooks.jsx`):
    ```jsx
    <button onClick={() => setCount(0)}>Reset</button>
    ```
    *Why:* Sets state back to its initial value `0`.

18. **Add a new React component** (`04-react-basics-hooks.jsx`):
    ```jsx
    function Footer() { return <footer>&copy; 2026</footer>; }
    ```
    *Why:* Any uppercase function returning JSX works as a component.

19. **Pass an additional prop to a component** (`04-react-basics-hooks.jsx`):
    ```jsx
    <Student key={s.id} name={s.name} course="MCA" />
    // Child: function Student({ name, course }) { return <li>{name} - {course}</li>; }
    ```
    *Why:* Props pass extra read-only values from parent to child.

20. **Add a phone field to a React form** (`05-react-controlled-form.jsx`):
    ```jsx
    const [phone, setPhone] = useState("");
    <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
    ```
    *Why:* Adds a controlled state variable bound to the new input.

21. **Add validation for password confirmation** (`05-react-controlled-form.jsx`):
    ```javascript
    if (password !== confirmPassword) return setError("Passwords do not match");
    ```
    *Why:* Blocks submission unless both password fields are identical.

22. **Add a new route in React Router** (`06-react-router-context-protected.jsx`):
    ```jsx
    <Link to="/about">About</Link>
    <Route path="/about" element={<About />} />
    ```
    *Why:* Links and maps `/about` to the `<About />` component.

23. **Add a dynamic route using an ID** (`06-react-router-context-protected.jsx`):
    ```jsx
    <Route path="/student/:id" element={<Student />} />
    // Inside Student: const { id } = useParams();
    ```
    *Why:* `:id` captures any value from the URL into `useParams()`.

24. **Protect an additional route** (`06-react-router-context-protected.jsx`):
    ```jsx
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    ```
    *Why:* Wraps `<Profile />` in the existing auth guard.

25. **Add a new value to Context API** (`06-react-router-context-protected.jsx`):
    ```jsx
    <AuthContext.Provider value={{ user, setUser, role, setRole }}>
    ```
    *Why:* Any consumer calling `useContext(AuthContext)` can now read `role`.

26. **Change pagination from 5 to 10 records** (`07-react-api-search-pagination.jsx`):
    ```javascript
    const perPage = 10;
    ```
    *Why:* `slice()` and total pages automatically calculate using `perPage`.

27. **Add a search filter to a React application** (`07-react-api-search-pagination.jsx`):
    ```jsx
    const [search, setSearch] = useState("");
    const filtered = items.filter((x) => x.title.toLowerCase().includes(search.toLowerCase()));
    ```
    *Why:* Re-computes visible list cleanly whenever `search` changes.

28. **Add a new endpoint to Express** (`08-node-express-server.js`):
    ```javascript
    app.get("/api/status", (req, res) => res.json({ status: "running" }));
    ```
    *Why:* Registers a new `GET` route returning JSON.

29. **Add a GET-by-ID endpoint** (`09-express-crud-api.js`):
    ```javascript
    app.get("/api/books/:id", (req, res) => {
      const book = books.find((b) => b.id == req.params.id);
      if (!book) return res.status(404).json({ error: "Not found" });
      res.json(book);
    });
    ```
    *Why:* Reads `:id` from `req.params` and returns `404` if missing.

30. **Add a new field to the Student model** (`11-mongoose-models-populate.js`):
    ```javascript
    phone: { type: String, required: true }
    ```
    *Why:* Mongoose schema defines and stores the new field on every created document.

31. **Add validation to a Mongoose schema** (`11-mongoose-models-populate.js`):
    ```javascript
    marks: { type: Number, min: 0, max: 100, required: true }
    ```
    *Why:* Rejects missing or out-of-range marks before saving.

32. **Add a query to find students above a particular age** (`10-mongodb-operations.js`):
    ```javascript
    db.students.find({ age: { $gt: 20 } });
    ```
    *Why:* `$gt` selects documents strictly greater than `20`.

33. **Add sorting to a MongoDB query** (`10-mongodb-operations.js`):
    ```javascript
    db.students.find().sort({ marks: -1 });
    ```
    *Why:* `-1` sorts descending (highest marks first).

34. **Add a limit to a MongoDB query** (`10-mongodb-operations.js`):
    ```javascript
    db.students.find().limit(3);
    ```
    *Why:* Returns at most 3 documents.

35. **Create an index on the email field** (`10-mongodb-operations.js`):
    ```javascript
    db.students.createIndex({ email: 1 }, { unique: true });
    ```
    *Why:* Speeds up email lookup and prevents duplicates.

36. **Count students using aggregation** (`10-mongodb-operations.js`):
    ```javascript
    db.students.aggregate([{ $group: { _id: "$course", total: { $sum: 1 } } }]);
    ```
    *Why:* Groups by `course` and adds `1` per document.

37. **Add a new reference between two collections** (`11-mongoose-models-populate.js`):
    ```javascript
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" }
    ```
    *Why:* Links each Student document to a Course document's `_id`.

38. **Use `populate()` to retrieve referenced data** (`11-mongoose-models-populate.js`):
    ```javascript
    const list = await Student.find().populate("course", "title");
    ```
    *Why:* Replaces the `course` `ObjectId` with the Course's `title`.

39. **Add a new role called `teacher`** (`11-mongoose-models-populate.js` / `12-jwt-auth-rbac.js`):
    ```javascript
    role: { type: String, enum: ["student", "teacher", "admin"], default: "student" }
    ```
    *Why:* Adds `"teacher"` to the allowed enum list so validation accepts it.

40. **Make a particular API accessible only to admins** (`12-jwt-auth-rbac.js`):
    ```javascript
    app.delete("/api/students/:id", verifyToken, allowRole("admin"), deleteStudent);
    ```
    *Why:* Verifies login first, then blocks non-admin roles with `403`.

41. **Change JWT expiration time** (`12-jwt-auth-rbac.js`):
    ```javascript
    const token = jwt.sign({ email: user.email, role: user.role }, SECRET, { expiresIn: "2h" });
    ```
    *Why:* Updates `expiresIn` from `"1h"` to `"2h"` (or `"7d"`).

42. **Add an additional protected API** (`12-jwt-auth-rbac.js`):
    ```javascript
    app.get("/api/marks", verifyToken, (req, res) => res.json({ user: req.user, marks: 90 }));
    ```
    *Why:* Placing `verifyToken` before the handler blocks unauthenticated requests.

43. **Add an update feature to the React frontend** (`13-react-mern-crud.jsx`):
    ```javascript
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    ```
    *Why:* Sends the modified fields to Express `PUT /:id` and reloads the list.

44. **Add an error message to a React API call** (`13-react-mern-crud.jsx`):
    ```javascript
    const [error, setError] = useState("");
    // inside catch: setError("Something went wrong");
    // in JSX: {error && <p style={{ color: "red" }}>{error}</p>}
    ```
    *Why:* Displays clear UI feedback when the backend fails or is offline.

45. **Add a logout button** (`14-mini-mern-project/frontend/App.jsx`):
    ```jsx
    <button onClick={() => { localStorage.removeItem("token"); setToken(""); }}>Logout</button>
    ```
    *Why:* Clears the stored JWT and returns the user to the login screen.

46. **Add a new field to the MERN registration process** (`14-mini-mern-project/backend/server.js` & `frontend/App.jsx`):
    - Add `name: { type: String, required: true }` to `User` schema and pass `name: req.body.name` to `User.create(...)`.
    - Add `name` state + `<input>` in React and include `name` in `JSON.stringify({ name, email, password })`.
    *Why:* Both frontend payload, backend handler, and DB schema must include the field.

47. **Change the backend port** (`14-mini-mern-project/backend/.env.example` / `server.js`):
    ```text
    PORT=8080
    ```
    *Why:* `process.env.PORT || 5000` picks up `8080` automatically. (Update React `API` URL to match!)

48. **Change the MongoDB database name** (`14-mini-mern-project/backend/.env.example` / `server.js`):
    ```text
    MONGO_URI=mongodb://127.0.0.1:27017/studentAppDB
    ```
    *Why:* The path after the port defines the target database name.

49. **Add an environment variable** (`.env` & `server.js`):
    - Add `APP_NAME=TaskManager` in `.env`.
    - Read it in code via `process.env.APP_NAME`.
    *Why:* Keeps config separate from code.

50. **Upload the project to GitHub safely**:
    - Create `.gitignore` containing `node_modules/` and `.env`.
    - Keep `.env.example` with dummy placeholder values.
    - Run `git init && git add . && git commit -m "Initial MERN project" && git push -u origin main`.
    *Why:* Prevents leaking secrets and bloating the repo with `node_modules/`.

---
# Section 14: Important Differences for Quick Revision

All 63 key viva comparisons in compact, mobile-friendly tables.

### 1. HTML vs HTML5
| HTML (Older) | HTML5 |
|---|---|
| Long doctype | Simple `<!DOCTYPE html>` |
| Plugins needed for video/audio | Native `<video>`, `<audio>` |
| Mostly `<div>` for layout | Semantic `<header>`, `<main>`, `<article>`, `<footer>` |
| JS needed for basic validation | Built-in `required`, `email`, `pattern`, `min`, `max` |

### 2. Semantic vs Non-semantic HTML
| Semantic | Non-semantic |
|---|---|
| Describes meaning (`<nav>`, `<article>`, `<footer>`) | Generic wrapper (`<div>`, `<span>`) |
| Helps SEO & screen readers | Only for styling/grouping |

### 3. GET vs POST
| GET | POST |
|---|---|
| Data in URL query string | Data in HTTP request body |
| Used to read/fetch data | Used to create/send sensitive data |
| URL length limit | Much larger payload |

### 4. Radio Button vs Checkbox
| Radio Button | Checkbox |
|---|---|
| Only **1** option in a group | **Multiple** independent options |
| Must share same `name` | Independent values |

### 5. Client-side vs Server-side Validation
| Client-side | Server-side |
|---|---|
| Runs in browser (HTML5/JS) | Runs on backend (Express/Mongoose) |
| Fast UX feedback | Protects database & security |
| Can be bypassed | Cannot be bypassed by user |

### 6. Inline vs Internal vs External CSS
| Inline | Internal | External |
|---|---|---|
| `style="..."` on element | `<style>` in `<head>` | Separate `.css` via `<link>` |
| Hard to maintain | Single page only | Best for multi-page/large projects |

### 7. Margin vs Padding
| Margin | Padding |
|---|---|
| Space **outside** border | Space **inside** border |
| Separates neighboring elements | Pushes content away from border |

### 8. Class vs ID
| Class (`.name`) | ID (`#name`) |
|---|---|
| Reusable on many elements | Unique (1 per page) |
| Lower specificity | Higher specificity |

### 9. Flexbox vs Grid
| Flexbox | CSS Grid |
|---|---|
| **1D** (row *or* column) | **2D** (rows *and* columns) |
| Best for navbars, centering | Best for page layouts, card grids |

### 10. `min-width` vs `max-width` (Media Queries)
| `min-width` | `max-width` |
|---|---|
| Applies to screens **>=** breakpoint | Applies to screens **<=** breakpoint |
| Mobile-first design | Desktop-first design |

### 11. `var` vs `let` vs `const`
| `var` | `let` | `const` |
|---|---|---|
| Function-scoped | Block-scoped | Block-scoped |
| Redeclarable & reassignable | Reassignable only | Cannot reassign binding |

### 12. `==` vs `===`
| `==` (Loose) | `===` (Strict) |
|---|---|
| Converts types first (`5 == "5"` → `true`) | Compares value **and** type (`5 === "5"` → `false`) |

### 13. `null` vs `undefined`
| `null` | `undefined` |
|---|---|
| Intentionally assigned empty value | Declared but not yet assigned |

### 14. Array vs Object
| Array | Object |
|---|---|
| Ordered list indexed by numbers `[0, 1]` | Unordered key–value pairs `{ name: "Aryan" }` |

### 15. `map()` vs `forEach()`
| `map()` | `forEach()` |
|---|---|
| Returns a **new transformed array** | Returns **`undefined`** |
| Used to transform / render JSX | Used for side effects (logging) |

### 16. `filter()` vs `find()`
| `filter()` | `find()` |
|---|---|
| Returns **array of all matches** | Returns **first match** (or `undefined`) |

### 17. `slice()` vs `splice()`
| `slice()` | `splice()` |
|---|---|
| Does **not** mutate original array | **Mutates** original array |
| Copies a range | Adds/removes/replaces items |

### 18. `innerHTML` vs `textContent`
| `innerHTML` | `textContent` |
|---|---|
| Parses HTML markup (XSS risk) | Inserts safe plain text only |

### 19. Synchronous vs Asynchronous JavaScript
| Synchronous | Asynchronous |
|---|---|
| Executes line-by-line, blocking | Runs slow tasks without freezing UI |

### 20. Promise vs `async/await`
| Promise | `async/await` |
|---|---|
| Uses `.then()` / `.catch()` chains | Cleaner syntax built on top of Promises |

### 21. `.then()` vs `await`
| `.then()` | `await` |
|---|---|
| Callback-based chaining | Pauses inside `async` function like sync code |
| Error handled in `.catch()` | Error handled in `try/catch` |

### 22. `JSON.stringify()` vs `JSON.parse()`
| `JSON.stringify()` | `JSON.parse()` |
|---|---|
| JS object → JSON string | JSON string → JS object |

### 23. GET vs POST vs PUT vs PATCH vs DELETE
| Method | Purpose | Typical Success Code |
|---|---|---|
| `GET` | Read | `200` |
| `POST` | Create | `201` |
| `PUT` | Replace whole record | `200` |
| `PATCH` | Update partial fields | `200` |
| `DELETE` | Remove record | `200` |

### 24. JavaScript vs React
| JavaScript | React |
|---|---|
| Core programming language | UI library built with JavaScript |

### 25. Library vs Framework
| Library | Framework |
|---|---|
| Your code calls the library (React) | Framework calls your code (Express/Angular) |

### 26. Props vs State
| Props | State |
|---|---|
| Passed from parent (**read-only**) | Owned inside component (**mutable via setter**) |

### 27. Functional Components vs Class Components
| Functional | Class |
|---|---|
| Simple JS functions + Hooks | ES6 classes + `this.state` + lifecycle methods |
| Modern standard | Legacy |

### 28. Real DOM vs Virtual DOM
| Real DOM | Virtual DOM |
|---|---|
| Actual browser DOM (heavier updates) | In-memory JS copy diffed before patching Real DOM |

### 29. `useState()` vs `useEffect()`
| `useState()` | `useEffect()` |
|---|---|
| Manages component data & triggers re-render | Runs side effects (fetch, timers, `document.title`) |

### 30. Controlled vs Uncontrolled Components
| Controlled | Uncontrolled |
|---|---|
| Value stored in React state (`value` + `onChange`) | Value stored in DOM (read via `useRef`) |

### 31. `Link` vs Anchor Tag (`<a>`)
| `<Link>` | `<a>` |
|---|---|
| Client-side navigation (no reload) | Full page reload (resets React state) |

### 32. Context API vs Props
| Context API | Props |
|---|---|
| Shares data across entire subtree directly | Passes step-by-step parent → child |

### 33. Client-side vs Server-side Pagination
| Client-side | Server-side |
|---|---|
| Fetches all records, slices in React | Fetches one page at a time (`skip` + `limit`) |
| Small datasets | Large production datasets |

### 34. Node.js vs Express.js
| Node.js | Express.js |
|---|---|
| JS server runtime | Web framework built on Node.js |

### 35. Node.js vs JavaScript
| JavaScript | Node.js |
|---|---|
| Programming language | Runtime environment to run JS on servers |

### 36. Middleware vs Controller
| Middleware | Controller |
|---|---|
| Runs before/around routes, calls `next()` | Handles final route logic & sends response |

### 37. Route vs Controller
| Route | Controller |
|---|---|
| Maps HTTP method + URL to function | Executes validation, DB queries, and JSON reply |

### 38. `req.body` vs `req.params` vs `req.query`
| `req.body` | `req.params` | `req.query` |
|---|---|---|
| JSON payload (`POST`/`PUT`) | Path param (`/users/:id`) | Query string (`?page=2&sort=asc`) |

### 39. PUT vs PATCH
| `PUT` | `PATCH` |
|---|---|
| Replaces entire resource | Updates only provided fields |

### 40. `401` vs `403`
| `401 Unauthorized` | `403 Forbidden` |
|---|---|
| Not authenticated (no/bad token) | Authenticated, but insufficient role/permission |

### 41. `200` vs `201`
| `200 OK` | `201 Created` |
|---|---|
| General success (`GET`, `PUT`, `DELETE`) | New resource created (`POST`) |

### 42. SQL vs NoSQL
| SQL | NoSQL |
|---|---|
| Relational tables, fixed schema | Flexible documents/collections (MongoDB) |

### 43. MongoDB vs MySQL
| MongoDB | MySQL |
|---|---|
| NoSQL document DB (BSON) | Relational SQL DB (tables/rows) |

### 44. Database vs Collection vs Document
| Database | Collection | Document |
|---|---|---|
| Container of collections | Group of documents (SQL table) | Single JSON/BSON record (SQL row) |

### 45. JSON vs BSON
| JSON | BSON |
|---|---|
| Human-readable text | Binary format supporting `ObjectId`, `Date`, etc. |

### 46. Schema vs Model
| Schema | Model |
|---|---|
| Blueprint of fields & validation rules | Compiled class used for CRUD queries |

### 47. ODM vs ORM
| ODM | ORM |
|---|---|
| Object **Document** Mapper (Mongoose → MongoDB) | Object **Relational** Mapper (Prisma/Sequelize → SQL) |

### 48. `find()` vs `findOne()`
| `find()` | `findOne()` |
|---|---|
| Returns array/cursor of all matches | Returns first matching document (or `null`) |

### 49. `updateOne()` vs `updateMany()`
| `updateOne()` | `updateMany()` |
|---|---|
| Updates only the first match | Updates all matching documents |

### 50. `deleteOne()` vs `deleteMany()`
| `deleteOne()` | `deleteMany()` |
|---|---|
| Deletes only the first match | Deletes all matching documents |

### 51. Aggregation vs `find()`
| Aggregation | `find()` |
|---|---|
| Multi-stage transform, group, average, join | Simple document retrieval |

### 52. Indexing vs Non-indexing
| Indexed Field | Non-indexed Field |
|---|---|
| Fast sorted B-tree lookup (`IXSCAN`) | Full collection scan (`COLLSCAN`) |

### 53. Embedding vs Referencing
| Embedding | Referencing |
|---|---|
| Nested inside parent doc (1-to-1 / small) | Stores `ObjectId` link to another collection |

### 54. `populate()` vs `$lookup`
| `populate()` | `$lookup` |
|---|---|
| Mongoose helper (extra query) | Native MongoDB aggregation join stage |

### 55. Authentication vs Authorization
| Authentication | Authorization |
|---|---|
| Verifies *who you are* (`401`) | Verifies *what you can do* (`403`) |

### 56. Hashing vs Encryption
| Hashing | Encryption |
|---|---|
| One-way (cannot decrypt — passwords) | Two-way (decryptable with key) |

### 57. `bcrypt.hash()` vs `bcrypt.compare()`
| `bcrypt.hash()` | `bcrypt.compare()` |
|---|---|
| Used on **registration** to hash password | Used on **login** to verify typed password |

### 58. `jwt.sign()` vs `jwt.verify()`
| `jwt.sign()` | `jwt.verify()` |
|---|---|
| Creates signed token on **login** | Validates signature & expiry in **middleware** |

### 59. Authentication Middleware vs Authorization Middleware
| Auth Middleware | Authorization Middleware |
|---|---|
| Verifies JWT & sets `req.user` (`401`) | Checks `req.user.role` (`403`) |

### 60. Session-based Auth vs JWT Auth
| Session-based | JWT |
|---|---|
| Stateful (stored on server) | Stateless (signed claims in token) |

### 61. Frontend Validation vs Backend Validation
| Frontend Validation | Backend Validation |
|---|---|
| Instant UX check in browser | Mandatory security check before DB write |

### 62. Git vs GitHub
| Git | GitHub |
|---|---|
| Local version control tool | Cloud hosting platform for Git repos |

### 63. Development vs Production Environment
| Development | Production |
|---|---|
| `localhost`, local DB, debug logs | Live HTTPS domain, Atlas DB, secret env vars |

---

# Section 15: Complete Project Explanation Questions

Quick spoken scripts you can use directly in the viva (2–4 crisp sentences each):

1. **Explain your HTML registration form** ([`01-html5-semantic-forms.html`](./01-html5-semantic-forms.html)): Uses semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), native `<audio>`/`<video>`/`<figure>`, linked `<label for>` + `id`, and built-in validation (`required`, `minlength`, `type="email"`, `pattern="[0-9]{10}"`, `min`/`max`).
2. **Explain your responsive webpage** ([`02-css3-responsive-layout.html`](./02-css3-responsive-layout.html)): Uses a **Flexbox** navbar (`justify-content: space-between`), a 3-column **CSS Grid** (`repeat(3, 1fr)`), and `@media` queries at `768px` (2 columns) and `480px` (1 column + vertical navbar).
3. **Explain your JavaScript student management app** ([`03-js-es6-async-fetch.html`](./03-js-es6-async-fetch.html)): Stores student objects in an ES6 array, uses `filter()`, `map()`, `reduce()` for toppers and totals, tests `JSON.stringify()`/`JSON.parse()`, and updates the DOM on button clicks.
4. **Explain how your JS app manipulates the DOM:** Uses `document.getElementById()` to target elements, `addEventListener("click")` for events, and sets `textContent`/`innerHTML` dynamically without reloading.
5. **Explain your API-fetching app** ([`03-js-es6-async-fetch.html`](./03-js-es6-async-fetch.html)): Uses an `async` click handler with `try/catch`, awaits `fetch()` and `res.json()`, takes the first 5 users with `slice(0, 5)`, and renders them into a `<ul>`.
6. **Explain your React counter app** ([`04-react-basics-hooks.jsx`](./04-react-basics-hooks.jsx)): Uses `useState(0)` for `count`, increments via `setCount(count + 1)`, and syncs `document.title` whenever `count` changes using `useEffect(..., [count])`.
7. **Explain your React student list** ([`04-react-basics-hooks.jsx`](./04-react-basics-hooks.jsx)): Keeps `students` in state, toggles visibility with conditional rendering `{show && ...}`, renders each student via a reusable `<Student />` child component with `key`, and removes items with `filter()`.
8. **Explain your React registration form** ([`05-react-controlled-form.jsx`](./05-react-controlled-form.jsx)): Uses controlled inputs (`value` + `onChange`), stops reload with `e.preventDefault()`, validates name length & `@` in email, appends valid users to state, and supports delete.
9. **Explain how React Router works** ([`06-react-router-context-protected.jsx`](./06-react-router-context-protected.jsx)): Wraps the app in `<BrowserRouter>`, switches views with `<Routes>`/`<Route>`, uses `<Link>` for reload-free navigation, and reads `:id` dynamically via `useParams()`.
10. **Explain your Context API implementation** ([`06-react-router-context-protected.jsx`](./06-react-router-context-protected.jsx)): Creates `AuthContext`, shares `{ user, setUser }` via `<AuthContext.Provider>`, and reads it inside `Login`, `Dashboard`, and `ProtectedRoute` via `useContext()`.
11. **Explain your React API integration** ([`07-react-api-search-pagination.jsx`](./07-react-api-search-pagination.jsx)): Fetches posts inside `useEffect(..., [])`, tracks `loading` and `error` states, and displays clear fallback UI before showing the list.
12. **Explain how search works in React:** Stores `search` in state, filters `posts` case-insensitively with `toLowerCase().includes()`, and resets `setPage(1)` so results never land on an empty page.
13. **Explain how pagination works:** Tracks `page` and `perPage = 5`, slices `filtered.slice((page - 1) * perPage, page * perPage)`, and disables **Prev** at page 1 / **Next** when `page * perPage >= filtered.length`.
14. **Explain your Express server** ([`08-node-express-server.js`](./08-node-express-server.js)): Loads `.env` with `dotenv`, enables `express.json()`, logs requests with custom middleware calling `next()`, mounts a modular `express.Router()` with a controller, and listens on `process.env.PORT || 5000`.
15. **Explain your REST CRUD API** ([`09-express-crud-api.js`](./09-express-crud-api.js)): Implements `GET /api/books`, `GET /api/books/:id`, `POST /api/books`, `PUT /api/books/:id`, and `DELETE /api/books/:id` with validation and proper status codes (`200`, `201`, `400`, `404`).
16. **Explain how Postman tests your backend:** Send `GET` to list records, `POST`/`PUT` with **Body → raw → JSON** to create/update, `DELETE` to remove, and **Authorization → Bearer Token** for protected routes.
17. **Explain your MongoDB Student schema** ([`11-mongoose-models-populate.js`](./11-mongoose-models-populate.js)): Defines `name` (`required`, `minlength`), `email` (`required`, `unique`), `role` (`enum`), and `age` (`min: 18`) using `new mongoose.Schema(...)`.
18. **Explain how Course and Student collections connect:** Add a field with `type: mongoose.Schema.Types.ObjectId` and `ref: "Course"` inside the Student schema so each student stores the Course's `_id`.
19. **Explain how `populate()` works:** Calling `.populate("author", "name email role")` tells Mongoose to look up the referenced document by its `ObjectId` and replace the raw ID with those selected fields.
20. **Explain how aggregation works** ([`10-mongodb-operations.js`](./10-mongodb-operations.js)): Passes documents through a pipeline: `$match` filters records, `$group` aggregates by `"$course"` using `$avg`/`$sum`, and `$sort` orders the summary.
21. **Explain your MERN architecture** ([`14-mini-mern-project/`](./14-mini-mern-project/README.md)): React UI (`App.jsx`) calls Express REST endpoints (`server.js`) over HTTP/JSON; Express verifies JWT and uses Mongoose to store/retrieve documents from MongoDB.
22. **Explain your registration and login flow:** On register, Express hashes the password with `bcrypt.hash()` and saves the user. On login, Express checks `bcrypt.compare()`, signs a JWT with `jwt.sign()`, and returns `{ token }`.
23. **Explain how passwords are secured:** Never saved in plain text — hashed with salted `bcryptjs` (10 rounds) before saving, and excluded from API responses.
24. **Explain how JWT authentication works** ([`12-jwt-auth-rbac.js`](./12-jwt-auth-rbac.js)): React stores the token and sends `Authorization: Bearer <token>`. Express `verifyToken` checks the signature with `jwt.verify()`, attaches `req.user`, and calls `next()`.
25. **Explain how role-based authorization works:** After `verifyToken`, `allowRole("admin")` checks `req.user.role` and returns `403 Forbidden` if it doesn't match.
26. **Explain how React communicates with Express:** Uses `fetch()` with `Content-Type: application/json`, `JSON.stringify()` body, and `Authorization` header; Express allows cross-origin requests via `cors()`.
27. **Explain how data is stored in MongoDB:** Express passes validated request data to Mongoose (`Task.create`, `findByIdAndUpdate`, `findByIdAndDelete`), which converts it into BSON documents inside MongoDB collections.
28. **Explain how you would deploy the app:** Host DB on **MongoDB Atlas** (`MONGO_URI`), backend on **Render/Railway** (with env vars `PORT`, `MONGO_URI`, `JWT_SECRET`), and frontend on **Vercel/Netlify** (`VITE_API_URL`).
29. **Explain how you would upload to GitHub:** Add `node_modules/` and `.env` to `.gitignore`, include `.env.example`, then run `git init`, `git add .`, `git commit`, and `git push`.
30. **Explain the complete request-response cycle:** User action in React → `fetch()` HTTP request + JSON + JWT → Express middleware (`cors`, `express.json`, `verifyToken`) → Controller → Mongoose query → MongoDB → JSON + HTTP status response → React `setState()` re-renders UI.

---

# Section 16: Final Rapid-Fire Viva

1. **HTML:** HyperText Markup Language
2. **CSS:** Cascading Style Sheets
3. **DOM:** Document Object Model
4. **ES6:** ECMAScript 6 (ECMAScript 2015)
5. **JSON:** JavaScript Object Notation
6. **API:** Application Programming Interface
7. **HTTP:** HyperText Transfer Protocol
8. **REST:** Representational State Transfer
9. **JSX:** JavaScript XML
10. **SPA:** Single Page Application
11. **NPM:** Node Package Manager
12. **CRUD:** Create, Read, Update, Delete
13. **URL:** Uniform Resource Locator
14. **JWT:** JSON Web Token
15. **CORS:** Cross-Origin Resource Sharing
16. **BSON:** Binary JSON
17. **ODM:** Object Data Modeling
18. **MVC:** Model–View–Controller
19. **RBAC:** Role-Based Access Control
20. **Default HTTP port:** `80` (`443` for HTTPS)
21. **Default MongoDB port:** `27017`
22. **Default Vite dev port:** `5173`
23. **React default entry point in Vite:** `src/main.jsx` (renders `<App />` into `#root` in `index.html`)
24. **Express server starting method:** `app.listen(PORT, callback)`
25. **MongoDB connection method in Mongoose:** `mongoose.connect(MONGO_URI)`
26. **React state Hook:** `useState()`
27. **React effect Hook:** `useEffect()`
28. **Add array element at end:** `push()`
29. **Remove array element from end:** `pop()`
30. **Convert text to uppercase:** `toUpperCase()`
31. **Convert text to lowercase:** `toLowerCase()`
32. **Parse JSON string → object:** `JSON.parse()`
33. **Stringify object → JSON string:** `JSON.stringify()`
34. **MongoDB insert one document:** `insertOne()`
35. **MongoDB retrieve documents:** `find()`
36. **MongoDB update one document:** `updateOne()`
37. **MongoDB delete one document:** `deleteOne()`
38. **Mongoose create a document:** `Model.create()`
39. **Mongoose retrieve documents:** `Model.find()`
40. **Mongoose update by ID:** `Model.findByIdAndUpdate(id, data, { new: true, runValidators: true })`
41. **Mongoose delete by ID:** `Model.findByIdAndDelete(id)`
42. **Mongoose populate references:** `.populate("fieldName")`
43. **JWT sign a token:** `jwt.sign(payload, secret, { expiresIn: "1h" })`
44. **JWT verify a token:** `jwt.verify(token, secret)`
45. **bcrypt hash a password:** `bcrypt.hash(password, 10)`
46. **bcrypt compare a password:** `bcrypt.compare(password, hash)`
47. **HTTP code for success:** `200 OK`
48. **HTTP code for created:** `201 Created`
49. **HTTP code for bad request:** `400 Bad Request`
50. **HTTP code for unauthorized:** `401 Unauthorized`
51. **HTTP code for forbidden:** `403 Forbidden`
52. **HTTP code for not found:** `404 Not Found`
53. **HTTP code for server error:** `500 Internal Server Error`

---

# Final Syntax Cheat Sheet

<details>
<summary>Expand quick syntax reference (HTML, CSS, JS, React, Express, MongoDB, Mongoose, JWT)</summary>

```html
<!-- HTML5 Validation -->
<input type="tel" pattern="[0-9]{10}" required />
<input type="password" minlength="6" required />
```

```css
/* Flexbox Center & Grid Responsive */
.center { display: flex; justify-content: center; align-items: center; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
```

```javascript
// JS Fetch + Async/Await
const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

```jsx
// React State + Effect + Controlled Input
const [name, setName] = useState("");
useEffect(() => { loadData(); }, []);
<input value={name} onChange={(e) => setName(e.target.value)} />
```

```javascript
// Express + CORS + JSON + Route
const app = express();
app.use(cors());
app.use(express.json());
app.get("/api/items", (req, res) => res.status(200).json(items));
app.listen(process.env.PORT || 5000);
```

```javascript
// MongoDB Shell
db.students.insertOne({ name: "Aryan", age: 21 });
db.students.find({ age: { $gt: 18 } }).sort({ age: -1 }).limit(5);
db.students.aggregate([{ $group: { _id: "$course", count: { $sum: 1 } } }]);
db.students.createIndex({ email: 1 }, { unique: true });
```

```javascript
// Mongoose + Ref + Populate
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" }
});
const list = await Student.find().populate("course", "title");
```

```javascript
// bcrypt + JWT
const hash = await bcrypt.hash(password, 10);
const ok = await bcrypt.compare(password, user.password);
const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: "1d" });
const decoded = jwt.verify(token, SECRET);
```

</details>
