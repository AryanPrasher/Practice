# ATP Practical Exam — Complete Study Material (LPU, Session 2026–27)

> **Study-only guide.** All 10 runnable practical implementations live in separate executable files linked below. This `README.md` is packed with **HTML tags & attributes**, **CSS properties & selectors**, **JavaScript scripting fundamentals**, **step-by-step exam takeaways**, and **tricky viva questions teachers ask to confuse you**.

---

## 1. Runnable Practical Files

| # | Practical Topic | Executable File | How to Run |
| :-: | :--- | :--- | :--- |
| 1 | Developing webpages using HTML5 elements | [`practical1_html5_elements.html`](./practical1_html5_elements.html) | Open in browser |
| 2 | Controlling element positioning using the CSS Box Model | [`practical2_css_box_model.html`](./practical2_css_box_model.html) | Open in browser |
| 3 | Developing aesthetically appealing websites using Advanced CSS | [`practical3_advanced_css.html`](./practical3_advanced_css.html) | Open in browser |
| 4 | Adding image sprites to improve website performance | [`practical4_image_sprites.html`](./practical4_image_sprites.html) | Open in browser |
| 5 | Index page of a book titled **"Web Designing"** | [`practical5_book_index_web_designing.html`](./practical5_book_index_web_designing.html) | Open in browser |
| 6 | HTML table for product inventory | [`practical6_product_inventory_table.html`](./practical6_product_inventory_table.html) | Open in browser |
| 7 | Responsive personal portfolio website | [`practical7_responsive_portfolio.html`](./practical7_responsive_portfolio.html) | Open in browser |
| 8 | Scientific calculator with JS button events | [`practical8_scientific_calculator.html`](./practical8_scientific_calculator.html) | Open in browser |
| 9 | Circle changing colour & showing message on hover | [`practical9_hover_circle.html`](./practical9_hover_circle.html) | Open in browser |
| 10 | JS function to merge two objects (2nd overwrites 1st) | [`practical10_merge_objects.js`](./practical10_merge_objects.js) | `node practical10_merge_objects.js` |

---

## 2. Step-by-Step Practical Revision Notes

### Practical 1 — HTML5 Elements
- **Goal:** Use **semantic structure** instead of generic `<div>` tags.
- **Must-know flow:** `<!DOCTYPE html>` → `<html lang="en">` → `<head>` (`charset`, `viewport`, `title`) → `<body>` (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`).
- **Extra marks:** HTML5 form input types (`email`, `number`, `date`, `color`, `range`, `datalist`), validation (`required`, `minlength`, `min`, `max`, `step`), `<figure>`/`<figcaption>`, `<progress>`, `<meter>`, `<details>`/`<summary>`, `<dialog>`, `<svg>`, `<canvas>`.
- **Viva Trap:** Omitting `<!DOCTYPE html>` triggers **quirks mode**. `<canvas>` is **raster (JS-drawn pixels)**; `<svg>` is **vector (XML, scales infinitely)**.

### Practical 2 — CSS Box Model & Positioning
- **4 layers (inside → outside):** Content → Padding → Border → Margin.
- **Width Math (Exam Favourite!):**
  - Default `content-box`: `Total Width = width + paddingL + paddingR + borderL + borderR`.
  - Recommended `border-box`: `Total Width = width` (padding & border sit *inside*).
- **Margin Collapse:** Touching vertical margins merge into the **larger** one (e.g., `30px` + `20px` = `30px`, NOT `50px`). Horizontal margins do **not** collapse.
- **Negative values:** `margin` can be negative; `padding` **cannot**.
- **Positioning:** `static` (default), `relative` (moves from its own spot; keeps space), `absolute` (relative to nearest non-`static` ancestor; removed from flow), `fixed` (locked to viewport), `sticky` (hybrid on scroll).
- **`z-index`:** Only works on **positioned** elements (non-`static`) or flex/grid items.

### Practical 3 — Advanced CSS
- **Key features:** CSS variables (`:root { --name: value; }`, `var(--name)`), `linear-gradient()`/`radial-gradient()`, `box-shadow`, `backdrop-filter: blur()`, `border-radius`, `transform`, `transition`, `@keyframes`, Flexbox, CSS Grid, pseudo-classes (`:hover`), pseudo-elements (`::before`, `::after`).
- **Viva Trap:** `transition` requires a **state change trigger** (A → B). `@keyframes` runs **automatically**, supports multiple stops (`0%`, `50%`, `100%`), and can loop (`infinite`).

### Practical 4 — Image Sprites
- **Concept:** Combine multiple small icons/states into **one single image file** to reduce **HTTP requests** and eliminate hover flicker.
- **Required CSS:** Fixed `width` & `height`, `background-image: url(...)`, `background-repeat: no-repeat`, `background-position: -Xpx -Ypx`.
- **Offset Math:** For `64px × 64px` icons in a horizontal row: 1st = `0px 0px`, 2nd = `-64px 0px`, 3rd = `-128px 0px`, 4th = `-192px 0px`. Next row down: `y = -64px`.
- **Viva Trap:** Values are **negative** because you pull the sprite sheet **left/up** behind the element's viewing window. With HTTP/2 multiplexing, sprites matter less than in HTTP/1.1, so **SVG sprites** are often preferred today.

### Practical 5 — Book Index ("Web Designing")
- **Concepts combined:** Headings (`<h1>`–`<h3>`), nested lists (`<ol type="I|1|a" start="n">`, `<ul type="disc|square|circle">`), definition list (`<dl>`, `<dt>`, `<dd>`), internal links (`href="#id"` → `id="id"`), `<hr>`, semantic emphasis (`<strong>`, `<em>`, `<mark>`, `<abbr>`).
- **Viva Trap:** `<b>`/`<i>` are visual only; `<strong>`/`<em>` add **semantic importance** for screen readers.

### Practical 6 — Product Inventory Table
- **Required columns:** `Product Name`, `Description`, `Price`, `Quantity in Stock`.
- **Structure:** `<table>` → `<caption>` → `<colgroup>`/`<col>` → `<thead>` → `<tbody>` → `<tfoot>`.
- **Viva Trap:** `colspan` merges **columns horizontally**; `rowspan` merges **rows vertically**. `border-collapse: collapse` creates crisp single borders (default is `separate`). `<th>` is bold/centered header cell; `<td>` is data cell.

### Practical 7 — Responsive Personal Portfolio
- **Required sections:** `Qualifications`, `Certifications`, `Achievements`.
- **Must-have tag:** `<meta name="viewport" content="width=device-width, initial-scale=1.0">` — without it, mobile browsers zoom out and media queries won't behave properly.
- **Responsive tools:** CSS Grid `repeat(auto-fit, minmax(260px, 1fr))`, Flexbox `flex-wrap`, relative units (`rem`, `%`, `vw`, `vh`), and `@media (max-width: 600px) { ... }`.
- **Viva Trap:** Responsive **fluidly** adapts to any width; Adaptive switches between a few **fixed** breakpoints.

### Practical 8 — Scientific Calculator (JS Events)
- **Concepts:** CSS Grid keypad, `readonly` display input, **event delegation** (one listener on parent `#keys` checking `event.target`), `data-*` attributes (`dataset`), keyboard events (`keydown`), `Math` object (`sqrt`, `pow`, `log10`, `log`, `sin`, `cos`, `tan`, `PI`), `try / catch` error handling.
- **Viva Trap:** `Math.sin(90)` is **NOT `1`** — JS trig functions expect **radians**! Convert via `degrees * (Math.PI / 180)`. Also mention `eval()` is unsafe because it executes arbitrary JS (XSS risk).

### Practical 9 — Circle Hover Colour & Message
- **Circle geometry:** Equal `width` and `height` + `border-radius: 50%` (unequal dimensions produce an **ellipse/oval**).
- **Centering text:** `display: flex; align-items: center; justify-content: center;`.
- **Two approaches (both shown in file):**
  1. Pure CSS: `:hover` changes `background-color`, `:hover::after` swaps `content`.
  2. JavaScript: `mouseenter` / `mouseleave` updates `style.backgroundColor` and `textContent`.
- **Viva Trap:** `mouseenter` does **not** bubble; `mouseover` **does** bubble across child elements.

### Practical 10 — Merge Two JS Objects
- **Rule:** Second object overwrites duplicate keys from the first object.
- **Three methods (all tested in file):**
  1. Spread operator: `{ ...obj1, ...obj2 }` (cleanest, ES6).
  2. `Object.assign({}, obj1, obj2)` — **must pass `{}` first** or `obj1` gets mutated!
  3. Manual `for...in` loop with `Object.prototype.hasOwnProperty.call(obj, key)` (for "without built-in methods").
- **Viva Trap:** Spread and `Object.assign()` perform a **SHALLOW copy** — nested objects share the same memory reference! Use `structuredClone(obj)` for a deep copy (`JSON.parse(JSON.stringify(obj))` drops functions, `undefined`, and `Date` types).

---

## 3. Complete HTML5 Tags & Attributes Reference

### Document & Metadata Tags
| Tag | Purpose | Key Attributes |
| :--- | :--- | :--- |
| `<!DOCTYPE html>` | Enables HTML5 standards mode | — |
| `<html>` | Root element | `lang`, `dir` (`ltr`/`rtl`) |
| `<head>` | Metadata container (not rendered directly) | — |
| `<meta>` | Charset, viewport, SEO description | `charset`, `name`, `content`, `http-equiv` |
| `<title>` | Browser tab title | — |
| `<link>` | Link external CSS / favicon | `rel`, `href`, `type` |
| `<style>` | Internal CSS | `media` |
| `<script>` | Internal or external JavaScript | `src`, `defer`, `async`, `type` |

### Semantic Layout Tags
| Tag | Meaning |
| :--- | :--- |
| `<header>` | Top banner, logo, introductory heading |
| `<nav>` | Major navigation links (`aria-label`) |
| `<main>` | Unique primary content (**one** visible per page) |
| `<section>` | Thematic grouping of content |
| `<article>` | Independent, self-contained item (post, card, news) |
| `<aside>` | Sidebar or tangentially related content |
| `<footer>` | Copyright, links, author info |
| `<figure>` / `<figcaption>` | Media/diagram with caption |
| `<address>` | Contact info for document/article |
| `<details>` / `<summary>` | Native collapsible accordion (`open` attribute) |
| `<dialog>` | Native modal dialog (`showModal()`, `close()`) |
| `<div>` / `<span>` | **Non-semantic** generic block / inline wrappers |

### Text, Formatting & Linking Tags
| Tag | Purpose / Distinction |
| :--- | :--- |
| `<h1>`–`<h6>` | Headings (one `<h1>` per page for accessibility/SEO) |
| `<p>`, `<br>`, `<hr>` | Paragraph, line break (void), thematic break (void) |
| `<strong>` vs `<b>` | Semantic importance vs visual bold |
| `<em>` vs `<i>` | Semantic emphasis vs visual italic |
| `<mark>`, `<small>`, `<del>`, `<ins>` | Highlight, fine print, deleted, inserted |
| `<sub>`, `<sup>` | Subscript (`H₂O`), superscript (`x²`) |
| `<code>`, `<pre>`, `<kbd>`, `<samp>` | Inline code, preformatted text, keyboard key, output |
| `<abbr title="...">` | Abbreviation with tooltip on hover |
| `<blockquote cite="...">`, `<q>`, `<cite>` | Block quote, inline quote, title of work |
| `<time datetime="...">` | Machine-readable date/time |
| `<a href="..." target="_blank" rel="noopener">` | Hyperlink (`href="#id"` = same-page jump; `mailto:` / `tel:`) |

### Lists & Tables
- **Lists:** `<ol>` (`type="1|a|A|i|I"`, `start`, `reversed`), `<ul>`, `<li>`, `<dl>` / `<dt>` / `<dd>`.
- **Tables:** `<table>`, `<caption>`, `<colgroup>`/`<col span>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>` (`scope="col|row"`), `<td>` (`colspan`, `rowspan`).

### Media & Graphics
- `<img>`: **void tag**, attributes: `src`, `alt` (mandatory for accessibility), `width`, `height`, `loading="lazy"`.
- `<audio>` / `<video>`: `controls`, `autoplay`, `muted` (required for autoplay in modern browsers), `loop`, `preload="none|metadata|auto"`, `poster` (video), child `<source src type>`.
- `<svg>`: vector XML graphics (`width`, `height`, `viewBox`, `<rect>`, `<circle>`, `<polygon>`, `<text>`).
- `<canvas>`: raster pixel surface drawn with JS `getContext("2d")`.
- `<iframe>`: embeds another webpage (`src`, `title`, `sandbox`).

### Forms, Input Types & Validation Attributes
- **Tags:** `<form>` (`action`, `method="get|post"`, `autocomplete`, `novalidate`), `<label for>`, `<input>`, `<textarea rows cols>`, `<select>` / `<optgroup label>` / `<option value selected>`, `<datalist id>`, `<fieldset>` / `<legend>`, `<button type="submit|reset|button">`, `<output>`.
- **HTML5 Input Types:** `text`, `password`, `email`, `number`, `tel`, `url`, `search`, `date`, `time`, `datetime-local`, `month`, `week`, `color`, `range`, `file`, `checkbox`, `radio`, `hidden`, `submit`, `reset`.
- **Key Validation Attributes:** `required`, `placeholder`, `value`, `name`, `readonly`, `disabled`, `min`, `max`, `step`, `minlength`, `maxlength`, `pattern` (regex), `multiple`, `accept`, `autofocus`.
- **Viva Trap — `readonly` vs `disabled`:** `readonly` **is submitted** with the form and can be focused; `disabled` is **NOT submitted** and cannot be focused.
- **Global Attributes (work on almost any tag):** `id`, `class`, `style`, `title`, `hidden`, `tabindex`, `data-*`, `contenteditable`, `draggable`, `aria-*`, `lang`, `dir`.

---

## 4. Complete CSS3 Properties, Selectors & Values Reference

### CSS Selectors & Combinators
| Selector | Example | Matches |
| :--- | :--- | :--- |
| Universal | `*` | Every element |
| Element | `p` | All `<p>` tags |
| Class | `.card` | Elements with `class="card"` (reusable) |
| ID | `#header` | Element with `id="header"` (unique per page) |
| Grouping | `h1, h2, p` | All listed selectors |
| Descendant | `div p` | `<p>` anywhere inside `<div>` |
| Child | `div > p` | Direct `<p>` child of `<div>` |
| Adjacent sibling | `h2 + p` | First `<p>` immediately after `<h2>` |
| General sibling | `h2 ~ p` | All `<p>` siblings after `<h2>` |
| Attribute | `input[type="text"]` | Exact attribute match (`^=` starts, `$=` ends, `*=` contains) |
| Pseudo-class | `:hover`, `:focus`, `:active`, `:first-child`, `:nth-child(even)`, `:not(.x)` | Element **state** or position |
| Pseudo-element | `::before`, `::after`, `::first-line`, `::first-letter`, `::placeholder` | Specific **part** or generated content |

### Specificity Order (Highest → Lowest)
1. `!important` (avoid unless necessary)
2. Inline style (`style="..."`) — `(1,0,0,0)`
3. ID (`#id`) — `(0,1,0,0)`
4. Class / Attribute / Pseudo-class (`.cls`, `[type]`, `:hover`) — `(0,0,1,0)`
5. Element / Pseudo-element (`div`, `::before`) — `(0,0,0,1)`
6. Universal (`*`), combinators (`>`, `+`, `~`) — `(0,0,0,0)`

### Box Model, Display & Positioning
- `box-sizing`: `content-box` (default) | `border-box`
- `margin`, `padding`, `border` (shorthand: `top right bottom left` or `top/bottom left/right`)
- `border-radius` (`50%` = circle if `width === height`), `outline` (does **not** take box space!)
- `display`: `block` | `inline` | `inline-block` | `flex` | `grid` | `none`
- `position`: `static` | `relative` | `absolute` | `fixed` | `sticky` + `top`/`right`/`bottom`/`left` + `z-index`
- `overflow`: `visible` | `hidden` | `scroll` | `auto`
- `visibility`: `visible` | `hidden` (`opacity: 0` stays clickable & animatable; `visibility: hidden` & `display: none` do not)

### Flexbox (1D) vs CSS Grid (2D)
| Property | Flexbox (`display: flex`) | Grid (`display: grid`) |
| :--- | :--- | :--- |
| Axis | **1D** (row *or* column) | **2D** (rows *and* columns) |
| Direction / Tracks | `flex-direction: row \| column` | `grid-template-columns`, `grid-template-rows` |
| Wrap / Auto | `flex-wrap: wrap` | `repeat(auto-fit, minmax(250px, 1fr))` |
| Spacing | `gap`, `row-gap`, `column-gap` | `gap`, `row-gap`, `column-gap` |
| Main / Horizontal Align | `justify-content` (`center`, `space-between`, `space-around`, `space-evenly`) | `justify-items` / `justify-content` |
| Cross / Vertical Align | `align-items` (`center`, `stretch`, `flex-start`, `flex-end`) | `align-items` / `align-content` |
| Child Sizing | `flex: grow shrink basis` | `grid-column: span 2`, `grid-row: span 2` |

### Colours, Backgrounds, Typography & Units
- **Colours:** Named, HEX (`#2563eb`), `rgb()`/`rgba()`, `hsl()`/`hsla()`, `transparent`, `currentColor`.
- **Backgrounds:** `background-color`, `background-image` (`url()`, `linear-gradient()`, `radial-gradient()`), `background-repeat`, `background-position`, `background-size` (`cover` vs `contain`), `background-attachment`.
- **Typography:** `font-family`, `font-size`, `font-weight`, `font-style`, `line-height`, `letter-spacing`, `text-align`, `text-decoration`, `text-transform`, `text-shadow`.
- **Units:** `px` (absolute), `em` (relative to **parent** font-size), `rem` (relative to **root `<html>`** font-size), `%` (relative to parent), `vw`/`vh` (1% of viewport width/height), `fr` (Grid fraction), `clamp(min, preferred, max)`.

### Visual Effects, Motion & Responsiveness
- **Shadows & Filters:** `box-shadow: x y blur spread color`, `filter: blur() brightness() grayscale()`, `backdrop-filter: blur()`.
- **Transforms:** `translate(x, y)`, `scale(n)`, `rotate(deg)`, `skew(deg)`.
- **Transitions:** `transition: property duration timing-function delay` (e.g., `ease`, `linear`, `ease-in-out`).
- **Animations:** `@keyframes name { from/0% {} to/100% {} }` + `animation: name duration timing delay iteration-count direction fill-mode`.
- **Media Queries:** `@media (max-width: 600px) { ... }`, `@media (min-width: 768px) { ... }`, `@media print { ... }`.
- **Variables:** `:root { --main: #2563eb; }` → `color: var(--main);`.

---

## 5. Core JavaScript Scripting Essentials

| Topic | Key Rules & Gotchas |
| :--- | :--- |
| **`var` / `let` / `const`** | `var`: function-scoped, hoisted as `undefined`, redeclarable. `let`: block-scoped, reassignable, no redeclare. `const`: block-scoped, must initialize, no reassign (**object/array contents CAN still mutate!**). |
| **Primitive Data Types (7)** | `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`. Non-primitive (reference): `object`, `array`, `function`. |
| **`==` vs `===`** | `==` performs type coercion (`5 == "5"` → `true`, `[] == false` → `true`). `===` checks **value AND type** (`5 === "5"` → `false`). Always prefer `===`. |
| **`null` vs `undefined`** | `undefined`: declared, no value assigned. `null`: intentional empty value. Trap: `typeof null === "object"`. |
| **Hoisting & TDZ** | Function declarations and `var` hoist. `let`/`const` hoist into the **Temporal Dead Zone (TDZ)** — accessing before declaration throws `ReferenceError`. |
| **Functions vs Arrows** | Regular `function()` has its own `this` and `arguments`. Arrow `() => {}` inherits lexical `this` from surrounding scope. |
| **DOM Selection** | `getElementById("id")`, `querySelector(".cls")` (first match), `querySelectorAll(".cls")` (`NodeList` of all matches). |
| **DOM Text/HTML** | `textContent` (all text, fast), `innerText` (visible styled text), `innerHTML` (parses HTML — XSS risk with untrusted input). |
| **Events** | `el.addEventListener("click", fn)` supports multiple handlers & keeps JS separate from HTML. Prefer **event delegation** on parent container. |
| **Event Flow** | **Bubbling** (default: child → parent → document). **Capturing** (`{ capture: true }`: document → child). Stop with `e.stopPropagation()`; cancel default browser action (like form submit) with `e.preventDefault()`. |
| **Array Methods** | `map()` (new transformed array), `filter()` (new matching array), `reduce()` (single accumulated value), `forEach()` (loops, returns `undefined`), `find()`, `some()`, `every()`. |
| **Object Helpers** | `Object.keys(o)`, `Object.values(o)`, `Object.entries(o)`, `Object.assign({}, a, b)`, `{ ...a, ...b }`, `structuredClone(o)`. |
| **JSON** | `JSON.stringify(obj)` (JS object → JSON string) and `JSON.parse(str)` (JSON string → JS object). |
| **Async JS** | JS is **single-threaded**; async work runs via callbacks, **Promises** (`then/catch/finally`), and `async/await` managed by the **Event Loop**. |

---

## 6. Top 12 Viva Confusion Questions (Rapid-Fire)

1. **`"5" + 2` vs `"5" - 2`?** → `"52"` (string concatenation) vs `3` (numeric subtraction).
2. **`typeof NaN`?** → `"number"`!
3. **`typeof null`?** → `"object"` (legacy JS quirk).
4. **Can you mutate a `const` object?** → **Yes.** Only reassigning the variable itself throws `TypeError`.
5. **Difference between `<script>`, `async`, and `defer`?** → Normal pauses HTML parsing; `async` downloads in parallel & runs immediately (unordered); `defer` downloads in parallel & runs **after HTML is parsed** (ordered — best for DOM).
6. **Difference between `localStorage`, `sessionStorage`, and `cookies`?** → `localStorage` (~5MB, persists forever), `sessionStorage` (~5MB, cleared when tab closes), `cookies` (~4KB, sent on every HTTP request, supports expiry).
7. **`display: none` vs `visibility: hidden` vs `opacity: 0`?** → `none`: no space, no clicks. `hidden`: keeps space, no clicks. `opacity: 0`: keeps space, **still clickable & transitionable**.
8. **`Object.assign(a, b)` vs `Object.assign({}, a, b)`?** → First **mutates `a`**; second creates a **new** shallow-merged object leaving `a` untouched.
9. **Shallow copy vs Deep copy?** → Shallow copies only top-level properties (nested objects share reference). Deep copy clones nested levels too (`structuredClone()`).
10. **`Math.sin(90)` in JS?** → Returns `0.89399...` (radians!), NOT `1`. Use `Math.sin(90 * Math.PI / 180)`.
11. **`id` vs `class`?** → `id` is unique (1 per page, higher CSS specificity); `class` is reusable.
12. **`inline` vs `inline-block` vs `block`?** → `inline`: same line, ignores `width`/`height`/vertical margin. `inline-block`: same line **+** respects `width`/`height`/margins. `block`: new line, full width.
