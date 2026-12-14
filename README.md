# Web Programming Principles: Study Kit

Free, student-made study material for an introductory **HTML, CSS and JavaScript** course:

- **Printable study guides**: one PDF per topic, each with self-tests and an answer key.
- **An interactive trainer** that runs in your browser, with one tab per unit: **JavaScript** and **Forms & Data** (forms, validation, AJAX & JSON).

<p align="center">
  <a href="https://zacharyfarbman.github.io/web-programming-principles/trainer/"><b>▶&nbsp; Open the Trainer</b></a>
  &nbsp;·&nbsp;
  <a href="#study-guides"><b>📄&nbsp; Download the study guides</b></a>
</p>

<p align="center">
  <a href="https://zacharyfarbman.github.io/web-programming-principles/trainer/"><img src="docs/images/trainer-forms-data.png" alt="The trainer's Forms &amp; Data tab: a unit tab bar, seven practice levels from multiple choice to a timed mock test, and progress by topic" width="820"></a>
</p>

> [!NOTE]
> This is an unofficial, student-made resource. It is not affiliated with or endorsed by any school or instructor. Always check against your own course materials and announcements.

---

## Contents

- [What's inside](#whats-inside)
- [How to study with this kit](#how-to-study-with-this-kit)
- [Study guides](#study-guides)
- [The Trainer](#the-trainer)
- [Repository layout](#repository-layout)
- [Building the guides yourself](#building-the-guides-yourself)
- [Contributing](#contributing)
- [License](#license)

## What's inside

| | What it is | Best for |
|---|---|---|
| 📄 **[Study guides](#study-guides)** | Typst-built PDFs: concise notes, highlighted code, "common trap" boxes, a self-test after every section, and a one-page summary sheet | Learning a topic and reviewing it the night before |
| 🧪 **[Trainer](https://zacharyfarbman.github.io/web-programming-principles/trainer/)** | A single-page web app with one tab per unit and 217 practice items. It runs your JavaScript against real tests, renders your HTML/CSS in a real browser to check it, and each unit has two timed mock tests | Turning "I recognize it" into "I can write it on paper" |

## How to study with this kit

The kit is built around **retrieval practice**: recalling something from memory, rather than re-reading it, is one of the best-supported ways to make it stick. Every part of the kit makes you answer before it shows you the answer.

1. **Read a guide section**, including every code block. Say out loud what each line does.
2. **Close the guide and do its ✎ Self-test** on paper. Then check the answer key at the back of the PDF.
3. **Practise in the trainer.** Pick the unit's tab. Recognize and Trace are *open book*, so keep the guide open. Every trainer question names the guide section that covers it (for example `JS §5.2` or `VAL §7.1`).
4. **Go closed book.** Explain, Build and Write make you explain and code from memory, then mark yourself against a grader's key points.
5. **Space it out.** Come back the next day and redo whatever isn't green yet. The trainer's *"Only ones not yet right"* filter is made for this.

The suggested order is **HTML → CSS → JavaScript → Forms → Validation → AJAX & JSON**, because each topic builds on the one before it.

## Study guides

Click a guide to read or download the PDF. Every guide also comes in a **dark mode** version for reading on screen at night (🌙 column).

| # | Guide | 🌙 | Covers | Pages | Self-test Qs |
|:-:|---|:-:|---|:-:|:-:|
| 1 | 🟧 **[HTML](guides/01-html.pdf)** | [dark](guides/dark/01-html.pdf) | Page anatomy, tags & attributes, nesting, text, links, lists, images, tables, nav menus, hero sections, cards, semantic tags vs `div`/`span`, form inputs | 16 | 22 |
| 2 | 🟦 **[CSS](guides/02-css.pdf)** | [dark](guides/dark/02-css.pdf) | Linking CSS, selectors, text & colour, units, the box model, everyday styling recipes, **Flexbox** (with diagrams of every `justify-content` / `align-items` value) | 15 | 20 |
| 3 | 🟨 **[JavaScript](guides/03-javascript.pdf)** | [dark](guides/dark/03-javascript.pdf) | Node/npm/Vite, `const`/`let`, data types, `prompt` & `parseInt`/`parseFloat`, conditionals, loops, objects, arrays, **arrays of objects**, functions, scope, `querySelector`, events, reading input & writing output, plus test-style practice problems | 28 | 44 |
| 4 | 🟥 **[Forms & CSS](guides/04-forms.pdf)** | [dark](guides/dark/04-forms.pdf) | `<form>` `action`/`method` (GET vs POST), every `<input>` type, radio groups & checkboxes, `select`/`textarea`/`button`, `datalist`, labels & `fieldset`, styling forms with `box-sizing` and `inline-block`, **attribute selectors**, combinators and form pseudo-classes | 22 | 43 |
| 5 | 🟩 **[Client-side Validation](guides/05-validation.pdf)** | [dark](guides/dark/05-validation.pdf) | HTML5 validation by type, `required` / `min` / `max` / `step` / `pattern` (with a regex table), `:valid`/`:invalid`, reading fields in JavaScript, the **`submit` event** (`return false` vs `preventDefault()`), showing error messages, two worked examples | 18 | 31 |
| 6 | 🟫 **[AJAX & JSON](guides/06-ajax-json.pdf)** | [dark](guides/dark/06-ajax-json.pdf) | Asynchronous code, **XMLHttpRequest** step by step, `onload` / `onerror` / `window.onload`, JSON vs XML, `JSON.stringify` / `JSON.parse` with `try…catch`, building the page from data, the Dog API and JSONPlaceholder examples, same-origin & CORS, fetch / SSE / WebSockets | 21 | 40 |

<p align="center">
  <img src="docs/images/guide-page-javascript.png" alt="A sample page from the JavaScript guide: a code block, a 'common trap' box and a self-test" width="560">
</p>

Every guide has:

- **Key idea**, **Common trap**, **Exam tip** and **Memorize this** boxes
- **✗ Wrong / ✓ Right** code comparisons, showing the mistakes that cost marks on a paper test
- A **✎ Self-test** after each section, with all the answers collected in an **answer key** at the back
- A one-page **summary sheet** for a last look before a quiz

## The Trainer

**[Open it here →](https://zacharyfarbman.github.io/web-programming-principles/trainer/)** It needs no install and no account, and it works on a laptop or a phone.

The tab bar along the top has one tab per unit. Each unit climbs the same ladder of levels, has its own topics, guides and mock tests, and keeps its own progress.

| Level | Name | What you do | JavaScript | Forms & Data |
|:-:|---|---|:-:|:-:|
| 1 | **Recognize** | Multiple choice across every topic, each with an explanation | 41 | 58 |
| 2 | **Trace** | Predict *exactly* what the console prints: string-vs-number traps, JSON, and the order asynchronous code runs in | 20 | 17 |
| 3 | **Complete** | Fill in the missing pieces of real HTML, CSS and JavaScript patterns | 12 | 13 |
| 4 | **Explain** | Long-answer theory, marked against a grader's key points | 13 | 14 |
| 5 | **Build** | Write an HTML form or its CSS. It's rendered in a real browser and checked: controls, names, labels, validation rules and computed styles | – | 10 |
| 6 | **Write** | Hand-coding problems. Your code runs against automatic tests that type into forms, submit them, and answer your XMLHttpRequests from a simulated server | 11 | 8 |
| 7 | **Mock test** | 60 minutes, 40 marks, theory and coding, with nothing to run until you hand it in | 2 | 2 |

- **Your progress saves automatically** in your own browser (`localStorage`). Nothing is uploaded anywhere.
- **Hints and peeking are allowed**, but they turn a question yellow ("right with help") instead of green, so you can see what you really know.

<details>
<summary><b>Other ways to open the trainer</b></summary>

- **Without GitHub Pages:** [open it through raw.githack](https://raw.githack.com/zacharyfarbman/web-programming-principles/main/trainer/index.html), which serves files straight from this repo.
- **Offline:** download or clone the repo and double-click `trainer/index.html`. Keep the `banks/` folder next to `index.html`.

</details>

## Repository layout

```text
web-programming-principles/
├── guides/
│   ├── 01-html.pdf            ← ready-to-read PDFs
│   ├── 02-css.pdf
│   ├── 03-javascript.pdf
│   ├── 04-forms.pdf
│   ├── 05-validation.pdf
│   ├── 06-ajax-json.pdf
│   ├── dark/                  ← the same six guides in dark mode
│   └── src/                   ← Typst sources (edit these, then rebuild)
│       ├── template.typ       ← shared layout and light/dark colours: callouts, code blocks, self-tests, answer key
│       ├── code-dark.tmTheme  ← syntax colours for the dark guides
│       ├── 01-html.typ
│       ├── 02-css.typ
│       ├── 03-javascript.typ
│       ├── 04-forms.typ
│       ├── 05-validation.typ
│       └── 06-ajax-json.typ
├── trainer/
│   ├── index.html             ← the trainer app (tabs, layout, styles, code runner, grading)
│   └── banks/                 ← one question bank per unit tab: plain data, easy to extend
│       ├── javascript.js
│       └── forms-data.js
├── scripts/
│   └── build-guides.sh        ← compiles every guide in guides/src/ to guides/*.pdf and guides/dark/*.pdf
├── docs/images/               ← screenshots used in this README
├── CONTRIBUTING.md            ← how to add guides and questions
└── LICENSE
```

## Building the guides yourself

The guides are written in [Typst](https://typst.app), a modern, fast alternative to LaTeX.

```bash
# 1. Install Typst (once)
brew install typst                 # macOS
winget install --id Typst.Typst    # Windows
# Linux and other options: https://typst.app/open-source/#download

# 2. Build every guide into guides/*.pdf, plus dark copies in guides/dark/
./scripts/build-guides.sh

# ...or just one
./scripts/build-guides.sh 02-css
```

While editing, `typst watch guides/src/02-css.typ guides/02-css.pdf --root guides/src` rebuilds the PDF every time you save. Add `--input theme=dark` to preview the dark version.

## Contributing

Corrections, new questions and new guides are welcome. As the course goes on, new topics slot straight in:

- **New study guide:** add `guides/src/07-topic.typ`, run the build script (it makes the light and dark PDFs), and add a row to the [Study guides](#study-guides) table.
- **New trainer questions:** add entries to the unit's file in `trainer/banks/`, then run `__selfTest()` in the browser console to check them.
- **New unit:** add a bank file that calls `WPP.addBank(…)`, and it gets its own tab.

[CONTRIBUTING.md](CONTRIBUTING.md) has step-by-step instructions, a starter file for new guides, and the format for every question type.

The guides and the trainer share one palette: Sanzo Wada's *A Dictionary of Color Combinations* no. 290, **Lincoln Green**, **Vistoris Lake**, **Pale Lemon Yellow** and **Cobalt Green**.

## License

[MIT](LICENSE). You're free to use, copy, adapt and share everything here, including the guides and questions, as long as you keep the copyright notice.

<sub>Guides typeset with <a href="https://typst.app">Typst</a>. The trainer's display fonts are IBM Plex and Barlow Condensed, loaded from Google Fonts. Written with help from Claude (Anthropic).</sub>
