# Web Programming Principles: Study Kit

Free, student-made study material for an introductory **HTML, CSS and JavaScript** course:

- **Printable study guides**: one PDF per topic, each with self-tests and an answer key.
- **An interactive JavaScript trainer** that runs in your browser.

<p align="center">
  <a href="https://zacharyfarbman.github.io/web-programming-principles/trainer/"><b>▶&nbsp; Open the JavaScript Trainer</b></a>
  &nbsp;·&nbsp;
  <a href="#study-guides"><b>📄&nbsp; Download the study guides</b></a>
</p>

<p align="center">
  <a href="https://zacharyfarbman.github.io/web-programming-principles/trainer/"><img src="docs/images/trainer.png" alt="The JavaScript Trainer home page: six practice levels from multiple choice to a timed mock test, with progress by topic" width="820"></a>
</p>

> [!NOTE]
> This is an unofficial, student-made resource. It is not affiliated with or endorsed by any school or instructor. Always check against your own course materials and announcements.

---

## Contents

- [What's inside](#whats-inside)
- [How to study with this kit](#how-to-study-with-this-kit)
- [Study guides](#study-guides)
- [The JavaScript Trainer](#the-javascript-trainer)
- [Repository layout](#repository-layout)
- [Building the guides yourself](#building-the-guides-yourself)
- [Contributing](#contributing)
- [License](#license)

## What's inside

| | What it is | Best for |
|---|---|---|
| 📄 **[Study guides](#study-guides)** | Typst-built PDFs: concise notes, highlighted code, "common trap" boxes, a self-test after every section, and a one-page summary sheet | Learning a topic and reviewing it the night before |
| 🧪 **[JavaScript Trainer](https://zacharyfarbman.github.io/web-programming-principles/trainer/)** | A single-page web app with 97 practice items over six levels. It runs your code against real tests and includes two timed mock tests | Turning "I recognize it" into "I can write it on paper" |

## How to study with this kit

The kit is built around **retrieval practice**: recalling something from memory, rather than re-reading it, is one of the best-supported ways to make it stick. Every part of the kit makes you answer before it shows you the answer.

1. **Read a guide section**, including every code block. Say out loud what each line does.
2. **Close the guide and do its ✎ Self-test** on paper. Then check the answer key at the back of the PDF.
3. **Practise in the trainer.** Levels 1–3 are *open book*, so keep the guide open. Every trainer question names the guide section that covers it (for example `JS §5.2`).
4. **Go closed book.** Levels 4–6 make you explain and code from memory, then mark yourself against a grader's key points.
5. **Space it out.** Come back the next day and redo whatever isn't green yet. The trainer's *"Only ones not yet right"* filter is made for this.

The suggested order is **HTML → CSS → JavaScript**, because each topic builds on the one before it.

## Study guides

Click a guide to read or download the PDF.

| # | Guide | Covers | Pages | Self-test Qs |
|:-:|---|---|:-:|:-:|
| 1 | 🟧 **[HTML](guides/01-html.pdf)** | Page anatomy, tags & attributes, nesting, text, links, lists, images, tables, nav menus, hero sections, cards, semantic tags vs `div`/`span`, form inputs | 16 | 22 |
| 2 | 🟦 **[CSS](guides/02-css.pdf)** | Linking CSS, selectors, text & colour, units, the box model, everyday styling recipes, **Flexbox** (with diagrams of every `justify-content` / `align-items` value) | 15 | 20 |
| 3 | 🟨 **[JavaScript](guides/03-javascript.pdf)** | Node/npm/Vite, `const`/`let`, data types, `prompt` & `parseInt`/`parseFloat`, conditionals, loops, objects, arrays, **arrays of objects**, functions, scope, `querySelector`, events, reading input & writing output, plus test-style practice problems | 27 | 44 |

<p align="center">
  <img src="docs/images/guide-page.png" alt="A sample page from the JavaScript guide: a code block, a 'common trap' box and a self-test" width="560">
</p>

Every guide has:

- **Key idea**, **Common trap**, **Exam tip** and **Memorize this** boxes
- **✗ Wrong / ✓ Right** code comparisons, showing the mistakes that cost marks on a paper test
- A **✎ Self-test** after each section, with all the answers collected in an **answer key** at the back
- A one-page **summary sheet** for a last look before a quiz

## The JavaScript Trainer

**[Open it here →](https://zacharyfarbman.github.io/web-programming-principles/trainer/)** It needs no install and no account, and it works on a laptop or a phone.

| Level | Name | What you do | Items |
|:-:|---|---|:-:|
| 1 | **Recognize** | Multiple choice across every topic, each with an explanation | 41 |
| 2 | **Trace** | Predict *exactly* what the console prints (where the string-vs-number traps live) | 20 |
| 3 | **Complete** | Fill in the missing pieces of real code patterns | 12 |
| 4 | **Explain** | Long-answer theory, marked against a grader's key points | 13 |
| 5 | **Write** | Hand-coding problems. Your code runs against automatic tests and gets "course rule" checks (`===`, `const` vs `let`, converting input…) | 11 |
| 6 | **Mock test** | 60 minutes, 40 marks, theory and coding, with nothing to run until you hand it in | 2 |

- **Your progress saves automatically** in your own browser (`localStorage`). Nothing is uploaded anywhere.
- **Hints and peeking are allowed**, but they turn a question yellow ("right with help") instead of green, so you can see what you really know.

<details>
<summary><b>Other ways to open the trainer</b></summary>

- **Without GitHub Pages:** [open it through raw.githack](https://raw.githack.com/zacharyfarbman/web-programming-principles/main/trainer/index.html), which serves files straight from this repo.
- **Offline:** download or clone the repo and double-click `trainer/index.html`. Keep `questions.js` in the same folder.

</details>

## Repository layout

```text
web-programming-principles/
├── guides/
│   ├── 01-html.pdf            ← ready-to-read PDFs
│   ├── 02-css.pdf
│   ├── 03-javascript.pdf
│   └── src/                   ← Typst sources (edit these, then rebuild)
│       ├── template.typ       ← shared layout: callouts, code blocks, self-tests, answer key
│       ├── 01-html.typ
│       ├── 02-css.typ
│       └── 03-javascript.typ
├── trainer/
│   ├── index.html             ← the trainer app (layout, styles, logic)
│   └── questions.js           ← the question bank: plain data, easy to extend
├── scripts/
│   └── build-guides.sh        ← compiles every guide in guides/src/ to guides/*.pdf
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

# 2. Build every guide into guides/*.pdf
./scripts/build-guides.sh

# ...or just one
./scripts/build-guides.sh 02-css
```

While editing, `typst watch guides/src/02-css.typ guides/02-css.pdf --root guides/src` rebuilds the PDF every time you save.

## Contributing

Corrections, new questions and new guides are welcome. As the course goes on, new topics slot straight in:

- **New study guide:** add `guides/src/04-topic.typ`, run the build script, and add a row to the [Study guides](#study-guides) table.
- **New trainer questions:** add entries to `trainer/questions.js`, then run `__selfTest()` in the browser console to check them.

[CONTRIBUTING.md](CONTRIBUTING.md) has step-by-step instructions, a starter file for new guides, and the format for every question type.

## License

[MIT](LICENSE). You're free to use, copy, adapt and share everything here, including the guides and questions, as long as you keep the copyright notice.

<sub>Guides typeset with <a href="https://typst.app">Typst</a>. The trainer's display fonts are IBM Plex and Barlow Condensed, loaded from Google Fonts. Written with help from Claude (Anthropic).</sub>
