# Contributing

Thanks for helping. Fixing a typo, adding a question, or writing a whole new guide all make this more useful for the next student.

- [Quick fixes](#quick-fixes)
- [Adding a study guide](#adding-a-study-guide)
- [Writing style for guides](#writing-style-for-guides)
- [Adding trainer questions](#adding-trainer-questions)
- [Question formats](#question-formats)
- [Testing your questions](#testing-your-questions)
- [Adding a unit (a new tab)](#adding-a-unit-a-new-tab)
- [Checklist before you open a pull request](#checklist-before-you-open-a-pull-request)

---

## Quick fixes

Found a mistake? Open an issue, or edit the file directly on GitHub and open a pull request.

- For a guide, edit the **`.typ` source** in `guides/src/`, not the PDF, then rebuild the PDF (see below).
- For the trainer, the questions live in `trainer/banks/`, one file per unit tab (`javascript.js`, `forms-data.js`).

---

## Adding a study guide

### 1. Create the source file

Name it `NN-topic.typ` in `guides/src/`, using the next number: `07-storage.typ`, `08-…` The number sets the reading order, and the build script picks up every file that matches this pattern.

Start from this skeleton:

````typst
#import "template.typ": *

#show: guide.with(
  title: "Topic Name",
  subtitle: "One line saying what the guide covers",
  accent: c-js,              // c-html, c-css, c-js, or any colour: rgb("#0f766e")
)

= First big section

Short explanation in plain words.

```js
// code blocks are highlighted and labelled automatically:
// use html, css, js, bash or txt after the opening backticks
const x = 5
```

#key[The one idea to remember from this section.]
#trap[The mistake people actually make.]
#tip[Advice for the test.]
#remember[Something worth memorizing word for word.]

#selftest[
  #q[A question to answer from memory.][Its answer. Answers are collected into the answer key automatically.]
]

#summary[
  #table(
    columns: (auto, 1fr),
    table.header[Concept][Remember],
    [Thing], [What to remember about it],
  )
]
````

> **Careful with `<`, `@`, `#`, `$`, `*` and `_` in normal text.** Typst treats them as markup: `<p>` becomes a *label*, `*x*` becomes **bold**. Put any code or tag in backticks, like `` `<p>` ``. For inline code that contains backticks, use `#raw("`Hi ${name}`", lang: "js")`.

### 2. What the template gives you

| Function | What it makes |
|---|---|
| `guide.with(title:, subtitle:, accent:, intro:)` | Title banner, the "How to use this guide" box, a table of contents, page headers, and the answer key at the end |
| `#key[…]` `#trap[…]` `#tip[…]` `#remember[…]` | Blue / red / green / purple callout boxes |
| `#callout("Title", colour)[…]` | A callout with your own title and colour |
| `#selftest[ #q[question][answer] … ]` | A self-test box. Every `#q` is numbered, and its answer goes to the answer key |
| `#compare(wrong, right)` | A side-by-side ✗ Wrong / ✓ Right comparison (pass two code blocks) |
| `#flow[step][step][step]` | A horizontal "A → B → C" process diagram |
| `#summary[…]` | Starts the summary sheet on a fresh page |

### 3. Build it

```bash
./scripts/build-guides.sh 04-forms       # just your guide
./scripts/build-guides.sh                # or everything
```

The script builds two PDFs: `guides/04-forms.pdf` and a dark-mode copy in `guides/dark/04-forms.pdf`. Commit both.

Use `typst watch guides/src/04-forms.typ guides/04-forms.pdf --root guides/src` to rebuild live as you type (add `--input theme=dark` to watch the dark version). "unknown font family" warnings are harmless: they only mean a fallback font was used.

**Colours in a guide:** the template's helpers (callouts, code, tables, `flow`, `compare`) handle dark mode for you. If you draw something with your own colours, wrap them in `pick(light, dark)`, e.g. `fill: pick(rgb("#dcfce7"), rgb("#1f3527"))`, and use `ink(c-key)` instead of `c-key` for accent-coloured text, so it stays readable on the dark page.

### 4. Link it

Add a row to the **Study guides** table in `README.md`, with the page count and the number of self-test questions:

```bash
pdfinfo guides/04-forms.pdf | grep Pages     # page count (or check your PDF viewer)
grep -o '#q\[' guides/src/04-forms.typ | wc -l   # self-test questions
```

Commit both the `.typ` source **and** the rebuilt PDFs (light and dark), so people can read the guide without installing anything.

---

## Writing style for guides

The guides are written for someone revising under time pressure.

- **Short sentences and plain words.** Explain a term the first time you use it.
- **Show, then tell.** A small code example beats a paragraph.
- **Every section ends with a `#selftest`.** Recalling from memory is what makes this kit work. Aim for 2–5 questions per section, mixing "what does this print?", "what's wrong with this?", and "write the code for…".
- **Name the real mistakes** in `#trap` boxes and `#compare` blocks: the ones you or your classmates actually made.
- **Stick to what the course teaches.** If you add something extra, label it ("Good to know").
- **Write code the way the course does:** `const` by default, `===` always, arrow functions, template strings.

---

## Adding trainer questions

The trainer has one tab per unit. Each tab's questions live in their own bank file:

| File | What's in it | Edit it when… |
|---|---|---|
| `trainer/banks/javascript.js` | The **JavaScript** tab's questions | You add, fix or remove JavaScript questions |
| `trainer/banks/forms-data.js` | The **Forms & Data** tab's questions (forms, validation, AJAX & JSON) | You add, fix or remove those questions |
| `trainer/index.html` | The app: tabs, layout, styles, the code runner, grading | You change how the trainer behaves |

A bank is plain data passed to `WPP.addBank(id, { … })`. To add a question, copy an existing one of the same type in the same bank, give it a **new unique `id`**, and edit the fields. Each level shows its questions in file order.

> [!IMPORTANT]
> A question's progress is saved under its `id`, and ids must be unique **across all banks** (the Forms & Data bank prefixes every id with `fd-`). Never reuse or rename an `id`: changing it resets that question for everyone who has already done it.

Text fields marked *HTML* below can contain tags such as `<code>`, `<strong>`, `<em>` and `<samp>`. Write `<` as `&lt;` when you mean a literal angle bracket (e.g. `&lt;p&gt;`). Fields marked *code* are plain source code: no escaping is needed, and it is highlighted automatically.

### Topics

```js
"topics": [["web", "JS in a web app"], ["convert", "prompt, parseInt, parseFloat"], …]
```

Each question's `topic` must be one of these keys. Add a new `[key, label]` pair to create a topic, and it appears on the trainer's "Readiness by topic" grid automatically.

### References to the guides

`ref` points students to the guide section that teaches the idea, e.g. `"JS §5.2"`, `"CSS §2.2 memorize"`, `"JS §10.1 pattern 6"`. The numbers match the headings in the PDFs.

---

## Question formats

Any question may also have `"lang": "html"` or `"lang": "css"`. It switches the highlighting of its code (and, for `build`, which checker runs). The default is JavaScript.

### `mcq` (multiple choice)

```js
{
  "id": "m42",                         // unique
  "topic": "arrays",
  "ref": "JS §9",
  "q": "What is <code>a.length</code>?",   // HTML
  "code": "const a = [1, 2, 3]",       // optional code, shown under the question
  "opts": ["<code>2</code>", "<code>3</code>", "<code>4</code>", "<code>undefined</code>"],  // HTML, 4 options
  "a": 1,                              // index of the correct option (0-based); options are shuffled on screen
  "why": "Three items, so length is 3. The last <em>index</em> is 2."  // HTML, shown after answering
}
```

### `trace` (predict the console)

```js
{
  "id": "t21",
  "topic": "convert",
  "ref": "JS §5.2",
  "prompts": ["5"],                    // what the user "types" into each prompt(), in order; [] if none
  "code": "const n = prompt(\"Number?\")\nconsole.log(n + 1)",
  "answer": ["51"],                    // one entry per console.log line, exactly as printed
  "why": "prompt() returns a string, so + joins text."
}
```

Answers are compared line by line. The comparison ignores case and extra spaces, and accepts a line wrapped in quotes.

Two optional fields give a trace a page and a server:

- `"html": "<input id=\"qty\" value=\"5\">"`: the page the code runs against. It's shown as "Given HTML".
- `"xhr": { "https://api.example.com/data": { "body": "hi" } }`: answers the code's `XMLHttpRequest`s (format under [Simulated server](#simulated-server-xhr)). Replies arrive **after** the rest of the code has run, and so does `window.onload`, just like in a browser, so the expected `answer` must list the lines in that order.

### `fill` (fill in the blanks)

```js
{
  "id": "f13",
  "topic": "aoo",
  "ref": "JS §10.1",
  "title": "Count the matches",
  "task": "Count the products that cost more than $20.",   // HTML
  "tpl": "⟦0⟧ count = 0\nfor (let p of products) {\n  if (p.price ⟦1⟧ 20) {\n    count = count + 1\n  }\n}",
  "blanks": [["let"], [">"]]           // accepted answers for ⟦0⟧, ⟦1⟧, …
}
```

Optional: `"distinct": [2, 3]` says blanks 2 and 3 must not have the same answer. Use it when two blanks accept the same set of answers but must be different, e.g. `item.price * item.qty` in either order.

Blanks are written `⟦0⟧`, `⟦1⟧`, … (copy the brackets from an existing question). When checking, whitespace is ignored, `'` counts as `"`, and a trailing `;` is dropped. So list each genuinely different correct spelling, e.g. `["++", "= i + 1", "+= 1"]`.

### `explain` (long answer)

```js
{
  "id": "e14",
  "topic": "scope",
  "ref": "JS §12",
  "q": "Explain global vs local scope…",    // HTML
  "marks": 3,                          // = number of points
  "points": [
    { "t": "Local = declared inside a function", "kw": ["inside", "local"], "min": 1 },
    { "t": "Global = declared outside all functions", "kw": ["outside|global"], "min": 1 },
    { "t": "Reload resets it to 0", "kw": ["reload|refresh", "0|zero|reset"], "min": 2 }
  ],
  "model": "<p>A model answer…</p>"    // HTML
}
```

Each point is marked "spotted" when at least `min` of its `kw` patterns appear in the student's answer. The patterns are case-insensitive **regular expressions**, so `|` means "or". Spotting is only a suggestion: students tick and untick the points themselves, like a grader would.

### `build` (HTML/CSS, checked in a real browser)

The student writes an HTML form or a stylesheet. Their markup is rendered in an isolated shadow root and checked against the live DOM, so any correct answer passes, not just one spelling.

```js
{
  "id": "fd-b-login",
  "topic": ["form", "labels"],
  "ref": "FORMS §10",
  "level": "Warm-up",
  "lang": "html",                      // "html": the student writes markup; "css": the student writes CSS for `given`
  "title": "Login form",
  "task": "<p>Write a form that…</p>", // HTML
  "given": "<form>…</form>",           // css only: the page the CSS is applied to (shown as "Given HTML")
  "starter": "",                       // optional: text pre-filled in the answer box
  "hints": ["…"], "rubric": ["…"],
  "model": "<form action=\"/login\" method=\"post\">…</form>",
  "checks": [
    { "t": "The form POSTs to /login", "q": "form[action=\"/login\"][method=\"post\" i]", "n": 1, "msg": "Expected …" },
    { "t": "Every field has a label", "labels": true },
    { "t": "An empty password is rejected", "valid": ["input[type=password i]", ""], "eq": false }
  ]
}
```

Every check has `t`, the line the student sees, and one of these keys:

| Check | Passes when |
|---|---|
| `{ "q": "sel", "n": 1 }` / `"min": 2` | Exactly `n` (or at least `min`, default 1) elements match the selector. `msg` replaces the default failure text |
| `{ "labels": true }` | Every form control has a `<label>`, either wrapping it or with `for` = its `id`. Use a selector instead of `true` to check only some controls |
| `{ "names": true }` | Every control that submits data has a `name` (or pass a selector) |
| `{ "group": "input[type=radio i]", "min": 3 }` | At least `min` matches, all sharing **one** `name`, each with its own non-empty, different `value` |
| `{ "valid": ["sel", "value"], "eq": false }` | After typing `value` into the element, the browser's `checkValidity()` equals `eq`. Add `"checked": true` to tick a box instead of typing |
| `{ "css": ["sel", "prop"], "eq": "220px" }` | Every match's **computed** `prop` equals `eq`. Use `"not"` instead of `"eq"` to forbid a value. Colours compute to `rgb(…)`, e.g. `navy` is `rgb(0, 0, 128)` |
| `{ "src": "regex", "msg": "…" }` | The student's source matches the (case-insensitive) regular expression. Use sparingly, e.g. to require an attribute selector |

> [!WARNING]
> Browsers compile `pattern` attributes with the regex `v` flag, so a `-` inside `[...]` must be escaped (`[A-Za-z\-]`), or the pattern silently matches nothing. Test patterns with a `valid` check that should pass **and** one that should fail.

The trainer also lints markup for common slips: `</input>`, a `for` with no matching `id`, radio buttons or checkboxes without a `value`, nested forms, a space before `[` in an attribute selector, and so on.

### `code` (hand-coding with automatic tests)

```js
{
  "id": "c-greet",
  "topic": ["dom", "io"],              // one key, or an array of keys
  "level": "Warm-up",                  // "Warm-up", "Core" or "Stretch"
  "title": "Greeting",
  "task": "<p>When the user clicks <strong>Greet</strong>…</p>",  // HTML
  "html": "<input type=\"text\" id=\"txtName\"/>\n<button id=\"btnGreet\">Greet</button>\n<p id=\"greeting\"></p>",
                                       // the page the student's code runs against ("" for console-only problems)
  "prompts": ["80", "15"],             // optional: default prompt() answers for console problems
  "numeric": true,                     // optional: warn if input is read but never parseInt/parseFloat-ed
  "setup": { "name": "songs", "code": "const songs = [ … ]" },
                                       // optional: data declared for the student (shown as "Already declared")
  "exports": ["songs"],                // optional: variables/functions the tests can inspect or call
  "hints": ["First hint (HTML)", "<pre>A code skeleton</pre>"],
  "rubric": ["Reads the textbox with .value", "…"],   // what a grader looks for
  "model": "const greet = () => { … }",              // the model answer (code)
  "note": "Optional extra explanation shown under the model answer (HTML)",
  "tests": [
    {
      "name": "Priya clicks Greet",
      "prompts": ["…"],                // optional: overrides the problem's prompts
      "setup": "const songs = [ … ]",  // optional: different data, to catch hard-coded answers
      "steps": [
        { "set": "#txtName", "v": "Priya" },
        { "click": "#btnGreet" },
        { "exp": [
          { "text": "#greeting", "has": ["welcome, priya!"] },
          { "value": "#txtName", "eq": "" }
        ] }
      ]
    }
  ]
}
```

**Steps**, which run in order:

| Step | Does |
|---|---|
| `{ "set": "#id", "v": "text" }` | Types into a textbox |
| `{ "choose": "#id", "v": "value" }` | Picks the dropdown option with that `value` |
| `{ "tick": "#id", "v": true }` | Ticks or unticks a checkbox |
| `{ "click": "#id" }` | Clicks an element, then delivers any server replies it caused |
| `{ "type": "#id", "v": "text" }` | Types into a field **and** fires its `input` and `change` events (use it for "as you type" handlers) |
| `{ "submit": "#form" }` | Submits the form the way the browser would: the built-in HTML5 validation runs first (unless the form has `novalidate`) and can block it; then the `submit` event fires. The form never actually leaves the page |
| `{ "wait": true }` | Lets pending `setTimeout` / `setInterval` timers fire, then delivers server replies |
| `{ "call": "fnName", "args": [1, 2], "ret": 3 }` | Calls an exported function. `ret` (optional) checks the returned number |
| `{ "exp": [ …checks… ] }` | Checks the results (see below) |

**Checks**, used inside `exp`. All text comparisons are lowercase with whitespace collapsed, so write expected text in lowercase. Numbers match within ±0.01.

| Check | Passes when |
|---|---|
| `{ "text": "#id", "has": ["a", "b"] }` | The element's text contains every string |
| `{ "num": "#id", "eq": 36 }` | Some number shown in the element equals `eq` |
| `{ "value": "#id", "eq": "" }` | The input's value equals `eq` (`""` = cleared) |
| `{ "li": "#id", "n": 3 }` | The list contains exactly `n` `<li>` |
| `{ "liNum": ["#id", 0, 13] }` | List item 0 shows the number 13 |
| `{ "logHas": [["tip", "12"], ["total"]] }` | For each group, some console line contains all of its words |
| `{ "logNum": ["total", 92] }` | Some console line contains "total" and the number 92 |
| `{ "logNot": ["adult", "senior"] }` | No console line contains any of these |
| `{ "logCount": ["7 x ", 10] }` | Exactly 10 console lines start with "7 x " |
| `{ "path": "orders.2.shipped", "eq": true }` | An exported value equals `eq` (needs `exports`) |
| `{ "none": ["employees", "name", "Tim"] }` | No object in the exported array has `name === "Tim"` |
| `{ "submitted": "#form", "eq": true }` | The last `submit` step was (`true`) or wasn't (`false`) sent: not blocked by HTML5 validation, `return false` or `preventDefault()` |
| `{ "valid": "#id", "eq": false }` | The element's `checkValidity()` equals `eq` |
| `{ "cls": "#id", "name": "hidden", "eq": true }` | The element does (`true`) or doesn't (`false`) have the class |
| `{ "attr": "#id", "name": "src", "eq": "…" }` | The attribute equals `eq`. Use `"has": "text"` (lowercase) for "contains" |
| `{ "count": ["#list option", 4] }` | Exactly 4 elements match the selector |
| `{ "req": "breeds/list/all", "n": 1 }` | An `XMLHttpRequest` was sent to a URL containing that text (exactly `n` times, if `n` is given) |

> [!TIP]
> Add at least one test with **different data** (a test-level `setup` or `xhr`), so a solution that hard-codes the expected output fails.

#### Simulated server (`xhr`)

AJAX problems get a fake server. Put an `xhr` map on the problem (or on a single test, to override it):

```js
"xhr": {
  "https://dog.ceo/api/breeds/list/all": { "body": { "status": "success", "message": { "beagle": [] } } },
  "https://api.example.com/users/*":     { "status": 404, "body": "Not Found" },   // * matches anything
  "https://api.example.com/down":        { "error": true }                          // network failure → onerror
}
```

| Field | Meaning |
|---|---|
| `body` | The reply. An object or array is sent as JSON text (so the student must `JSON.parse(this.responseText)`); a string is sent as is |
| `status` | HTTP status, default `200`. A 404 or 500 still fires `onload`, as in a real browser |
| `error` | `true` (or a message) fires `onerror` instead, as when offline or blocked by CORS |
| `type` | The `Content-Type`, if the default (`application/json` or `text/plain`) is wrong |
| `preview` | Optional text shown to the student in place of the full body (traces) |

A URL with no route gets a 404. Replies are asynchronous: they arrive after the page's script and `window.onload` have run, and after each `click` / `submit` / `wait` step. `fetch()` isn't simulated, because the course teaches XHR; it fails with a note telling the student so.

### `mock` (timed mock tests)

```js
{
  "id": "C",
  "title": "Mock Test C",
  "theory": [ /* explain-style questions, each with "marks", "points", "model", optional "code" */ ],
  "coding": [ /* code-style problems, where "rubric" is a list of { "t": "criterion", "m": marks } */ ]
}
```

The total marks are added up automatically. Keep a mock at about 60 minutes of work, in the existing tests' proportions: roughly 16 theory marks and 24 coding marks. A coding item can be HTML or CSS (`"lang"`, plus `checks` and `given` as in `build`) instead of JavaScript `tests`. The mock ids (`"A"`, `"FD-A"`, …) must be unique across banks too.

---

## Testing your questions

The trainer has a built-in checker that covers every bank. After editing one:

1. Open `trainer/index.html` in your browser. Double-clicking it works.
2. Open the developer console: right-click › **Inspect** › **Console**.
3. Run:

   ```js
   __selfTest()
   ```

   It runs every **trace** question and compares the output with `answer`. It runs every **model answer** (build, write and mock coding) against its own tests or checks and the course-rule lint. It also checks the structure: unique ids, valid topics, 4 options per mcq, blank counts, marks that add up. A clean result looks like this:

   ```js
   { runner: "fn", trace: [], code: [], lint: [], structure: [] }
   ```

   Anything listed needs fixing.

4. To test a wrong answer and see the feedback a student would get:

   ```js
   __runTestsFor("c-greet", 'const greet = () => {}')
   ```

Then click through your new questions once in the trainer itself.

To run the same check without opening a browser window, open `index.html?selftest`. The report is appended to the page as `<pre id="selftest">`, so a headless browser can dump it:

```bash
chromium --headless=new --virtual-time-budget=5000 --dump-dom "file://$PWD/trainer/index.html?selftest" | sed -n '/<pre id="selftest">/,/<\/pre>/p'
```

---

## Adding a unit (a new tab)

Each unit is one bank file, and each bank becomes one tab with its own levels, topics, guides, mock tests and progress.

1. Create `trainer/banks/your-unit.js`:

   ```js
   WPP.addBank("storage", {
     tab: "Storage",                         // the tab's label
     short: "localStorage · sessions",       // the small line under the label
     title: "Web storage & sessions",        // the tab's home-page heading
     blurb: "What this unit covers…",
     format: [["Time", "60 minutes"], ["Questions", "Theory + code"]],   // the "Test format" box
     guides: [["07-storage", "Storage"]],    // PDFs in guides/, shown as links
     levels: { trace: { desc: "Override a level's description for this unit" } },  // optional
     recipes: { code: [{ title: "…", steps: ["…"] }] },                             // optional step-by-step boxes per level
     topics: [["ls", "localStorage"], …],
     mcq: [], trace: [], fill: [], explain: [], build: [], code: [], mock: []
   });
   ```

   A level with no questions is left out of that tab's path.

2. In `trainer/index.html`, load it after the others and add its id to the tab order:

   ```html
   <script src="banks/your-unit.js"></script>
   ```

   ```js
   window.WPP = { banks: {}, order: ["js", "forms", "storage"], … }
   ```

3. Prefix every id in the new bank (e.g. `st-`), so it can't clash with another bank.
4. Run `__selfTest()`, then add the unit to the README's trainer table.

---

## Checklist before you open a pull request

- [ ] Guide edits are in the `.typ` source **and** the rebuilt PDF is committed
- [ ] New guide: named `NN-topic.typ`, with a self-test after every section, and added to the README table
- [ ] New questions: unique `id`s, valid `topic` keys, `ref` points at the right guide section
- [ ] `__selfTest()` returns empty `trace`, `code`, `lint` and `structure` lists
- [ ] Spelling and code style match the course (`const`/`let`, `===`, template strings)
