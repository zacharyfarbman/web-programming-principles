// =====================================================================
// Web Programming Principles: study-guide template
// Every guide imports this file: `#import "template.typ": *`.
// See CONTRIBUTING.md for how to add a new guide.
// Built around retrieval practice: read a section, then self-test from
// memory. Answers are collected automatically into a key at the end.
// =====================================================================

// Fonts: the first one installed on your machine wins. Libertinus Serif and
// DejaVu Sans Mono ship with Typst, so the guides compile everywhere.
// "unknown font family" warnings just mean a fallback was used; they are harmless.
#let mono = ("JetBrainsMono NF", "Menlo", "DejaVu Sans Mono")
#let sans = ("Avenir Next", "Helvetica Neue", "Helvetica")
#let serif = ("Charter", "Georgia", "Libertinus Serif")

// Palette: Sanzo Wada, "A Dictionary of Color Combinations", combination 290:
//   Lincoln Green #555832 · Vistoris Lake #6d4145 · Pale Lemon Yellow #ffefae · Cobalt Green #96d1aa
// Banners and headings need white text on them, so the two dark colours carry the accents;
// Cobalt Green is deepened for text, and Pale Lemon Yellow tints boxes and code.
#let wada-lincoln = rgb("#555832")
#let wada-lake = rgb("#6d4145")
#let wada-lemon = rgb("#ffefae")
#let wada-cobalt = rgb("#96d1aa")
#let c-cobalt-deep = rgb("#3e7552")   // Cobalt Green, deepened for text and banners
#let c-ochre = rgb("#8a7424")         // Pale Lemon Yellow, deepened for text

// ---------------------------------------------------------------------
// Light or dark theme
//   typst compile --input theme=dark ...   (the build script makes both)
// Banners keep the deep Wada colours with white text in both themes. In dark
// mode, accent-coloured text, rules and tints switch to a brighter partner of
// each colour so they stay readable on the dark page.
// ---------------------------------------------------------------------
#let dark = sys.inputs.at("theme", default: "light") == "dark"
#let pick(light, dark-value) = if dark { dark-value } else { light }

#let c-page = pick(white, rgb("#1c1d18"))      // warm near-black, a shade of Lincoln Green
#let c-ink = pick(luma(0%), rgb("#e6e2d2"))   // luma(0%) is Typst's default black       // body text
#let c-heading = pick(rgb("#111827"), rgb("#f4efdc"))
#let c-muted = pick(rgb("#6b7280"), rgb("#a3a091"))
#let c-rule = pick(rgb("#d1d5db"), rgb("#46473c"))
#let c-zebra = pick(rgb("#fafafa"), rgb("#22231d"))
#let c-inline-bg = pick(rgb("#eef1f4"), rgb("#31322a"))
#let c-code-edge = pick(rgb("#e5e7eb"), rgb("#393a30"))

// the bright partner of each accent, used for text and lines on the dark page
#let bright-of = (
  (wada-lake.to-hex()): rgb("#e3a8ad"),
  (wada-lincoln.to-hex()): rgb("#c8cc8a"),
  (c-cobalt-deep.to-hex()): wada-cobalt,
  (c-ochre.to-hex()): rgb("#f0d985"),
)
#let bright(c) = bright-of.at(c.to-hex(), default: c.lighten(45%))
// accent-coloured text: darkened a little on white, the bright partner on dark
#let ink(c, amount: 0%) = if dark { bright(c) } else { c.darken(amount) }
// a pale wash of an accent (boxes, header rows): lighten() on white, a mix into the page on dark
#let tint(c, amount) = if dark {
  let share = calc.min(100%, (100% - amount) * 1.8)
  color.mix((bright(c), share), (c-page, 100% - share))
} else { c.lighten(amount) }

#let c-html = wada-lake
#let c-css = c-cobalt-deep
#let c-js = wada-lincoln
#let c-key = wada-lincoln
#let c-trap = wada-lake
#let c-tip = c-cobalt-deep
#let c-mem = c-ochre
#let c-code-bg = pick(rgb("#fcfaf0"), rgb("#25261f"))

#let lang-info = (
  html: ("HTML", c-html),
  css: ("CSS", c-css),
  js: ("JAVASCRIPT", c-js),
  javascript: ("JAVASCRIPT", c-js),
  bash: ("TERMINAL", pick(rgb("#374151"), rgb("#8c8a7c"))),
  sh: ("TERMINAL", pick(rgb("#374151"), rgb("#8c8a7c"))),
  txt: ("OUTPUT", c-muted),
)

// ---------------------------------------------------------------------
// Callouts
// ---------------------------------------------------------------------
#let callout(title, color, body) = block(
  width: 100%,
  breakable: false,
  fill: tint(color, 92%),
  stroke: (left: 3pt + ink(color)),
  inset: (x: 12pt, y: 9pt),
  radius: (right: 4pt),
  above: 12pt,
  below: 12pt,
)[
  #text(font: sans, weight: "bold", size: 8.5pt, fill: ink(color, amount: 15%), tracking: 0.5pt, upper(title))
  #v(-3pt)
  #body
]

#let key(body) = callout("Key idea", c-key, body)
#let trap(body) = callout("Common trap", c-trap, body)
#let tip(body) = callout("Exam tip", c-tip, body)
// summary sheet: always starts on a fresh page
#let summary(body) = {
  pagebreak(weak: true)
  heading(numbering: none)[Summary sheet]
  set text(size: 9.5pt)
  body
}

#let remember(body) = callout("Memorize this", c-mem, body)

// ---------------------------------------------------------------------
// Self-test questions + automatic answer key
// ---------------------------------------------------------------------
#let qn = counter("selftest-q")
#let answers = state("selftest-answers", ())

#let q(question, answer) = {
  qn.step()
  context {
    let n = qn.get().first()
    answers.update(a => a + ((n, question, answer),))
    set par(justify: false)
    block(breakable: false, below: 11pt, grid(
      columns: (24pt, 1fr),
      column-gutter: 4pt,
      text(font: sans, weight: "bold", fill: ink(c-mem))[Q#n],
      question,
    ))
  }
}

#let selftest(body) = block(
  width: 100%,
  breakable: false,   // keep the header with its questions
  stroke: 1pt + tint(c-mem, 55%),
  radius: 6pt,
  inset: (x: 13pt, y: 11pt),
  fill: pick(wada-lemon.lighten(72%), tint(c-mem, 93%)),
  above: 16pt,
  below: 16pt,
)[
  #text(font: sans, weight: "bold", size: 9.5pt, fill: ink(c-mem))[✎ SELF-TEST]
  #h(6pt)
  #text(font: sans, size: 8pt, fill: c-muted)[Cover the section above. Answer on paper, from memory, then check the answer key.]
  #v(5pt)
  #body
]

#let answer-key() = {
  pagebreak()
  heading(numbering: none)[Answer key]
  text(size: 9pt, fill: c-muted)[Mark each one ✓ or ✗. Re-read only the sections behind the ✗s, then redo those questions tomorrow.]
  v(6pt)
  set par(justify: false)
  context {
    for (n, question, answer) in answers.final() {
      block(breakable: false, below: 13pt, grid(
        columns: (26pt, 1fr),
        column-gutter: 4pt,
        text(font: sans, weight: "bold", fill: ink(c-mem))[Q#n],
        [
          #block(below: 5pt, text(size: 8.5pt, fill: c-muted, question))
          #answer
        ],
      ))
    }
  }
}

// ---------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------
// two-column "wrong vs right" comparison
#let compare(wrong, right, wrong-label: "✗ Wrong", right-label: "✓ Right") = grid(
  columns: (1fr, 1fr),
  column-gutter: 10pt,
  [#text(font: sans, weight: "bold", size: 8.5pt, fill: ink(c-trap))[#wrong-label] #wrong],
  [#text(font: sans, weight: "bold", size: 8.5pt, fill: ink(c-tip))[#right-label] #right],
)

// a horizontal chain of steps:  A → B → C
#let flow(..steps, color: c-js) = {
  let s = steps.pos().map(st => box(
    fill: tint(color, 88%),
    stroke: 0.8pt + pick(color.lighten(30%), tint(color, 50%)),
    radius: 4pt,
    inset: (x: 6pt, y: 5pt),
    text(font: sans, size: 8pt, st),
  ))
  block(width: 100%, above: 10pt, below: 10pt, align(center, s.join(text(fill: ink(color), weight: "bold")[ → ])))
}

// ---------------------------------------------------------------------
// Main document function
// ---------------------------------------------------------------------
#let guide(title: "", subtitle: "", accent: c-key, intro: none, body) = {
  set document(title: "Web Programming Principles: " + title + " Study Guide" + if dark { " (dark)" } else { "" })
  set page(
    paper: "us-letter",
    fill: if dark { c-page } else { auto },   // light: Typst's default page
    margin: (x: 2cm, top: 2.3cm, bottom: 2cm),
    header: context {
      if here().page() > 1 {
        set text(font: sans, size: 8pt, fill: c-muted)
        [#title #h(1fr) Web Programming Principles]
        v(-5pt)
        line(length: 100%, stroke: 0.5pt + tint(accent, 50%))
      }
    },
    footer: context {
      set text(font: sans, size: 8pt, fill: c-muted)
      align(center, counter(page).display())
    },
  )
  set text(font: serif, size: 10.5pt, lang: "en", fill: c-ink)
  set par(justify: true, leading: 0.64em, spacing: 0.95em)
  set list(marker: text(fill: ink(accent))[•], indent: 4pt)
  set enum(indent: 4pt)

  // ---- code ----
  show raw: set text(font: mono, ligatures: false, features: (calt: 0))
  // syntax colours: Typst's built-in theme on white, a matching dark theme on dark
  set raw(theme: "code-dark.tmTheme") if dark
  // inline code: a highlight rather than a box, so a long snippet can wrap
  // at its spaces instead of running past the edge of a table cell
  show raw.where(block: false): it => highlight(
    fill: c-inline-bg,
    top-edge: "ascender",
    bottom-edge: "descender",
    extent: 0.5pt,
    radius: 2pt,
    // narrow no-break spaces pad the code without adding a line-break point
    [\u{202F}#text(size: 0.9em, it)\u{202F}],
  )
  // Code blocks stay on one page (a block split across a page break reads as
  // text cut off at the bottom), unless they are too long to fit anyway.
  // A block whose longest line is too wide is set a little smaller instead of
  // wrapping mid-attribute; past the minimum size it wraps as usual.
  show raw.where(block: true): it => layout(region => {
    let lang = if it.lang == none { "" } else { it.lang }
    let (label, color) = lang-info.at(lang, default: ("CODE", c-muted))
    let tag = text(font: sans, size: 6.5pt, weight: "bold", fill: ink(color), tracking: 0.6pt, label)
    let (pad-l, pad-r) = (11pt, 10pt)
    let room = region.width - pad-l - pad-r
    let base = 8.6pt
    let natural(body) = measure({ set text(size: base); body }).width
    let widest = natural(it)
    let size = calc.max(7pt, calc.min(base, base * (room / calc.max(widest, 1pt))))
    // first line runs under the language tag? then give the tag its own strip
    let first = it.lines.at(0, default: none)
    let first-w = if first == none { 0pt } else { natural(first) * (size / base) }
    let clash = first-w > room - measure(tag).width - 8pt
    block(
      width: 100%,
      breakable: it.lines.len() > 45,
      fill: c-code-bg,
      stroke: (left: 3pt + ink(color), rest: 0.5pt + c-code-edge),
      radius: (right: 4pt),
      inset: (left: pad-l, right: pad-r, top: if clash { 15pt } else { 9pt }, bottom: 9pt),
      above: 10pt,
      below: 10pt,
    )[
      #place(top + right, dx: 4pt, dy: if clash { -11pt } else { -6pt }, tag)
      #set text(size: size)
      #set par(justify: false, leading: 0.55em)
      #it
    ]
  })

  // ---- headings ----
  set heading(numbering: "1.1")
  show heading: set text(font: sans)
  show heading.where(level: 1): it => {
    v(16pt, weak: true)
    block(width: 100%, below: 12pt, breakable: false)[
      #if it.numbering != none {
        box(fill: accent, radius: 3pt, inset: (x: 7pt, y: 5pt), text(fill: white, weight: "bold", size: 13pt, counter(heading).display("1")))
        h(8pt)
      }
      #text(size: 17pt, weight: "bold", fill: c-heading, it.body)
      #v(-6pt)
      #line(length: 100%, stroke: 1.2pt + tint(accent, 40%))
    ]
  }
  show heading.where(level: 2): it => block(above: 15pt, below: 8pt, breakable: false)[
    #text(size: 12.5pt, weight: "bold", fill: ink(accent, amount: 10%))[#counter(heading).display(it.numbering) #h(4pt) #it.body]
  ]
  show heading.where(level: 3): it => block(above: 12pt, below: 6pt, text(size: 10.5pt, weight: "bold", fill: c-heading, it.body))

  // ---- tables ----
  set table(
    stroke: 0.5pt + c-rule,
    inset: (x: 7pt, y: 6pt),
    fill: (_, y) => if y == 0 { tint(accent, 86%) } else if calc.even(y) { c-zebra },
  )
  show table.cell.where(y: 0): set text(font: sans, weight: "bold", size: 9pt)
  show table: set par(justify: false)

  // ---- title block ----
  block(width: 100%, fill: accent, radius: 6pt, inset: (x: 20pt, y: 20pt))[
    #text(font: sans, size: 9pt, weight: "bold", fill: white.transparentize(20%), tracking: 1pt)[WEB PROGRAMMING PRINCIPLES · STUDY GUIDE]
    #v(-2pt)
    #text(font: sans, size: 28pt, weight: "bold", fill: white, title)
    #v(-10pt)
    #text(font: sans, size: 11pt, fill: white.transparentize(10%), subtitle)
  ]

  callout("How to use this guide", c-tip)[
    + *Read one section*, including every code block. Say out loud what each line does.
    + *Close the guide and do the ✎ Self-test* on paper. Your test is paper-based, so practise _writing_ code by hand.
    + *Check the answer key* at the back. Re-read only what you got wrong.
    + *Come back tomorrow* and redo the self-tests without reading first. Spacing out your practice beats re-reading.
    + Use the *Summary sheet* as a last look before the benchmark quiz.
  ]

  if intro != none { intro }

  block(above: 14pt)[
    #show outline.entry.where(level: 1): set text(font: sans, weight: "bold")
    #outline(title: text(font: sans, size: 13pt)[Contents], depth: 2, indent: 1.2em)
  ]
  pagebreak()

  body
  answer-key()
}
