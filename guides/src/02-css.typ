#import "template.typ": *

#show: guide.with(
  title: "CSS",
  subtitle: "Selectors, text & colour, the box model, styling patterns, and Flexbox layout",
  accent: c-css,
)

// ---------- diagram helpers (flexbox + box model) ----------
#let fitem(n, h: 16pt) = box(
  width: 28pt, height: h, fill: c-css, radius: 2pt,
  align(center + horizon, text(font: sans, size: 7.5pt, fill: white, weight: "bold", str(n))),
)
#let flexrow(mode) = {
  let it = (1, 2, 3).map(n => fitem(n))
  let g = h(4pt)
  let body = if mode == "flex-start" { it.join(g) + h(1fr) }
    else if mode == "center" { h(1fr) + it.join(g) + h(1fr) }
    else if mode == "flex-end" { h(1fr) + it.join(g) }
    else if mode == "space-between" { it.join(h(1fr)) }
    else if mode == "space-around" { h(0.5fr) + it.join(h(1fr)) + h(0.5fr) }
    else if mode == "space-evenly" { h(1fr) + it.join(h(1fr)) + h(1fr) }
  block(width: 100%, stroke: (paint: pick(rgb("#9ca3af"), rgb("#6f6d61")), dash: "dashed"), inset: 5pt, radius: 3pt, above: 3pt, below: 3pt)[
    #set par(justify: false)
    #body
  ]
}
#let jc-demo(mode, note) = grid(
  columns: (150pt, 1fr), column-gutter: 10pt, align: horizon,
  [#raw("justify-content:" + mode + ";", lang: "css") \ #text(size: 8pt, fill: c-muted, note)],
  flexrow(mode),
)
#let ai-demo(where, label) = [
  #align(center, raw(label, lang: "css"))
  #block(stroke: (paint: pick(rgb("#9ca3af"), rgb("#6f6d61")), dash: "dashed"), radius: 3pt, inset: 4pt, width: 100%, above: 4pt,
    align(center, grid(columns: (28pt, 28pt, 28pt), rows: 54pt, column-gutter: 4pt, align: where, fitem(1, h: 14pt), fitem(2, h: 22pt), fitem(3, h: 14pt))))
]

= What CSS does and how to add it

CSS (*Cascading Style Sheets*) controls the *appearance* of HTML elements:

- *Text*: font, size, bold, italic, underline, alignment
- *Colours*: text colour, background colour, border colour
- *Size*: height and width
- *Whitespace*: spacing above, below, left, and right of elements
- *Layout*: the position of elements on the page (Flexbox)

== Three ways to add CSS

#table(
  columns: (auto, 1fr, 1fr),
  table.header[Method][Where the CSS lives][Example],
  [*Inline*], [On one element, in a `style` attribute], [`<p style="color:blue;">Hi</p>`],
  [*Internal*], [In a `<style>` tag inside `<head>`. Applies to this file only.], [`<style> p { color:blue; } </style>`],
  [*External* ✓], [In a separate `.css` file, linked from `<head>`. Can be *reused* across many HTML pages.], [`<link rel="stylesheet" href="css/styles.css"/>`],
)

#key[
  *This course uses external stylesheets.* Create `styles.css`, then link it in the `<head>`:
  ```html
  <head>
    <meta charset="UTF-8">
    <title>Document</title>
    <link rel="stylesheet" href="css/styles.css"/>
  </head>
  ```
]

== Google Fonts

+ Choose a font at https://fonts.google.com and click *Get font*, then *Get embed code*.
+ Paste the embed `<link>` tags into the `<head>`, *before* your own CSS file.
+ Use the font in your CSS:

```html
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/styles.css" />   <!-- YOUR css comes AFTER -->
</head>
```
```css
p {
  font-family: "Oswald", system-ui;
}
```

#selftest[
  #q[Name the three ways to add CSS. Which one does this course use, and why is it the best for a multi-page site?][Inline, internal, and external. The course uses *external*: the CSS lives in its own file, so the same styles can be reused across many HTML pages.]
  #q[Write the line that links `styles.css` to an HTML page. Which section does it go in?][`<link rel="stylesheet" href="styles.css"/>`, inside the `<head>`.]
]

= CSS syntax and selectors

== Anatomy of a rule

```css
h1 {                 /* SELECTOR: which element(s) to style */
  font-size: 36px;   /* PROPERTY: VALUE;  <- every declaration ends with ; */
  color: navy;
}
```

+ *Selector*: describes which element(s) to style. The browser searches the HTML for matches, a bit like a search keyword.
+ *Property*: what to change (`color`, `font-size`, …).
+ *Value*: what to set it to.

Comments in CSS are written `/* like this */`.

== The three main selector types

#table(
  columns: (auto, auto, auto, 1fr),
  table.header[Selector][CSS syntax][HTML it matches][Use when…],
  [*Tag*], [`p { }`], [every `<p>`], [*all* elements of that type should look the same],
  [*Class*], [`.sale { }`], [`<p class="sale">`], [a *group* of elements should share a style. They can be different tags.],
  [*Id*], [`#logo { }`], [`<img id="logo">`], [ONE *unique* element needs its own style],
)

```css
p      { font-size: 16px; }       /* ALL paragraphs */
.group1 { color: magenta; }       /* any element with class="group1" */
#hero  { background-color: black; }  /* the ONE element with id="hero" */
```
```html
<h1 class="group1">Magenta heading</h1>
<h1>Normal heading</h1>
<p class="group1">Magenta paragraph (class works on any tag!)</p>
<section id="hero">...</section>
```

#remember[
  In CSS *and* in JavaScript's `querySelector`: *no symbol = tag*, *`.` = class*, *`#` = id*. \
  In the HTML attribute you write the name *without* the symbol: `class="sale"`, `id="logo"`.
]

== Other selectors you'll see

```css
a:hover { text-decoration: underline; }   /* :hover = when the mouse is over it */
nav a   { color: white; }                  /* relationship: every <a> INSIDE a <nav> */
```

#tip[
  *Good to know (the "cascade"):* if two rules set the same property on the same element, the more specific selector wins: *id beats class, and class beats tag*. If they're equally specific, the rule written *later* in the file wins.
]

#trap[
  - `.sale` in CSS but `class=".sale"` in HTML is wrong. The HTML attribute has no dot.
  - A missing `;` or `}` silently breaks the *following* declarations too.
]

#selftest[
  #q[Write CSS that makes (a) every `<h2>` red, (b) every element with class `price` bold, (c) the element with id `banner` have a black background.][
    ```css
    h2 { color: red; }
    .price { font-weight: bold; }
    #banner { background-color: black; }
    ```
  ]
  #q[Some `<p>` elements should be green and others should be red. Which selector type should you use, and why not the tag selector?][Use *class* selectors (e.g. `.green` and `.red`). A tag selector `p { }` would style *all* paragraphs the same.]
  #q[What does `a:hover { background-color: yellow; }` do?][It gives a link a yellow background only while the mouse is over it.]
]

= Text, colour, and size

== Text properties

```css
p {
  font-family: Arial;          /* typeface */
  font-size: 12px;
  font-style: italic;
  font-weight: bold;
  text-decoration: underline;  /* or: none (removes link underlines) */
  text-align: center;          /* left | right | center */
  color: blue;                 /* TEXT colour */
}
```

== Colours

- `color` sets the *text* colour. `background-color` sets the element's *background*.
- There are three ways to write a colour. All three of these are the same blue:

#table(
  columns: (auto, auto, 1fr),
  table.header[Format][Example][How it works],
  [Colour name], [`blue`], [One of the named web colours],
  [Hex], [`#0000FF`], [`#RRGGBB`. Each pair is the amount of red, green, and blue in base 16, from `00` (none) to `FF` (max = 255).],
  [RGB], [`rgb(0, 0, 255)`], [Red, green, blue, each from 0 to 255. `rgba(...)` adds a 4th value for opacity (0 = transparent, 1 = solid).],
)

#key[
  Hex is just base-16 counting with the digits `0–9` and `A–F`. `00` = 0 and `FF` = 255. So `#FFFFFF` is full red + green + blue = *white*, and `#000000` is *black*. `#f7b731` = `rgb(247, 183, 49)`, an orange-yellow.
]

== Height, width, and units

```css
img {
  height: 200px;
  width: 100px;
}
```

#table(
  columns: (auto, 1fr),
  table.header[Unit][Meaning],
  [`px`], [Pixels: a fixed size],
  [`%`], [Percentage of the *parent* element's height or width],
  [`vw`], [Percentage of the *screen's* (viewport's) width],
  [`vh`], [Percentage of the *screen's* (viewport's) height],
)

#trap[
  `%` is relative to the *parent*, not the screen. An `<img>` with `width: 80%` inside a `<div>` that is `100px` wide is *80px* wide.
]

#selftest[
  #q[What is the difference between `color` and `background-color`?][`color` changes the text colour. `background-color` changes the colour behind the element.]
  #q[What colour is `#000000`? What colour is `rgb(255, 0, 0)`?][`#000000` is black (zero of every colour). `rgb(255, 0, 0)` is red (max red, no green, no blue).]
  #q[A `<div>` is 400px wide. An image inside it has `width: 50%`. How wide is the image? And with `width: 50vw` instead?][With `50%`, it's 200px, half the *parent*. With `50vw`, it's half the *screen* width, whatever the div's size.]
]

= The box model: spacing and borders

Every element is a box with *four layers*, from the inside out:

#align(center, block(width: 85%, fill: pick(rgb("#fef3c7"), rgb("#3a3018")), stroke: (paint: pick(rgb("#b45309"), rgb("#d9a352")), dash: "dashed"), inset: 10pt, radius: 3pt)[
  #set par(justify: false)
  #text(font: sans, size: 8pt, weight: "bold", fill: pick(rgb("#92400e"), rgb("#f0c680")))[MARGIN: space *outside* the border, between this element and its neighbours]
  #block(stroke: 4pt + pick(rgb("#374151"), rgb("#b9b5a5")), width: 100%, above: 6pt)[
    #block(fill: pick(rgb("#dcfce7"), rgb("#1f3527")), inset: 10pt, width: 100%, above: 0pt)[
      #text(font: sans, size: 8pt, weight: "bold", fill: pick(rgb("#166534"), rgb("#a9d9b6")))[PADDING: space *inside* the border, between the border and the content]
      #block(fill: pick(rgb("#dbeafe"), rgb("#1f2c3d")), inset: 12pt, width: 100%, above: 6pt, align(center, text(font: sans, size: 9pt, weight: "bold", fill: pick(rgb("#1e40af"), rgb("#b9d7e8")))[CONTENT (text, image…)]))
    ]
  ]
  #v(-4pt)
  #align(right, text(font: sans, size: 7.5pt, fill: pick(rgb("#374151"), c-muted))[▲ the #pick("dark", "light") line is the BORDER])
])

== Margin and padding shorthand

```css
margin: 20px;                  /* all 4 sides = 20px */
margin: 20px 40px;             /* top & bottom = 20px,  left & right = 40px */
margin: 8px 12px 10px 14px;    /* top, right, bottom, left  (clockwise from 12 o'clock) */

padding: 10px 20px 10px 5px;   /* same rules for padding */

margin-top: 8px;               /* or set just one side */
padding-left: 12px;
```

#remember[
  With four values, the order is *top → right → bottom → left*: clockwise, starting at 12 o'clock. Think "*TRouBLe*".
]

== Borders and rounded corners

```css
border: 5px solid blue;          /* width  style  colour : all 4 sides */
border-bottom: 1px solid grey;   /* one side only (also -top, -left, -right) */

border-radius: 10px;   /* rounded corners: bigger number = rounder */
border-radius: 50%;    /* square image -> circle,  rectangle -> oval */
```

#selftest[
  #q[Name the four parts of the box model from the inside out.][Content → padding → border → margin.]
  #q[What is the difference between margin and padding?][*Padding* is space *inside* the border (between the content and the border). *Margin* is space *outside* the border (between this element and other elements).]
  #q[What does `padding: 8px 12px;` do? What does `margin: 1px 2px 3px 4px;` do?][`padding: 8px 12px` gives 8px on top and bottom and 12px on left and right. `margin: 1px 2px 3px 4px` gives top 1px, right 2px, bottom 3px, left 4px.]
  #q[Write CSS to turn every square `<img>` into a circle with a 3px solid black border.][
    ```css
    img {
      border-radius: 50%;
      border: 3px solid black;
    }
    ```
  ]
]

= Basic styling patterns

These are the recipes from class. Learn them as ready-made solutions.

== Page defaults go on `body`

```css
body {
  background-color: lightyellow;  /* default page background */
  font-family: Arial;             /* default font for ALL text */
  color: #333333;                 /* default text colour for ALL text */
}
```

== Headings and paragraphs

Browsers add their own default sizes and margins. Override them:

```css
h1 { font-size: 36px; margin-top: 8px; margin-bottom: 8px; }
h2 { font-size: 18px; margin-top: 8px; margin-bottom: 8px; }
p  { font-size: 16px; margin-bottom: 12px; }
```

== Highlight words inside text with `span`

```html
<p>In <span>Toronto, Ontario</span> you will find <span>many</span> attractions.</p>
```
```css
span { background-color: yellow; }
```

== Links

```css
/* remove the underline, add it back when the mouse hovers */
a { text-decoration: none; }
a:hover { text-decoration: underline; background-color: yellow; }

/* make a link look like a rectangular BUTTON */
a {
  text-decoration: none;          /* 1. remove underline */
  border: 1px solid orange;       /* 2. add a border */
  display: inline-block;          /* 3. lets padding push the box out properly */
  padding: 8px 12px;              /* 4. space inside the "button" */
}
```

== Images and lists

```css
img {
  height: 200px;
  width: 100px;
  border-radius: 10px;   /* rounded corners (100% or 50% = circle/oval) */
}

ul {
  list-style-type: none; /* 1. remove bullets / numbers */
  padding-left: 0px;     /* 2. remove the left indent */
}
```

#trap[
  To remove bullets, style the *`<ul>`*, not the `<li>`.
]

== Grouping with `div` (cards, borders, spacing)

```html
<div>
  <img src="tables.png"/>
  <p>Tables</p>
</div>
<div>
  <img src="chairs.png"/>
  <p>Chairs</p>
</div>
```
```css
div {
  border: 1px solid grey;   /* border around each group */
  margin-top: 20px;
  margin-bottom: 40px;
}
```

== A horizontal divider line (the CSS alternative to `<hr/>`)

```html
<div class="divider"></div>
```
```css
.divider { border-bottom: 1px solid grey; }
```

== The guiding-questions process

Before writing CSS for a design, look at it and answer these in order:
+ *Background*: is there a default background colour? Any others?
+ *All text*: is there a default font and font colour? Put those on `body`.
+ *Headings*: font, colour, size, and the spacing above and below?
+ *Paragraphs*: font, colour, size, and spacing?
+ *Images*: size (relative to each other or to the screen), shape (rounded? circle?)
+ *Links*: colour, underline, font, hover effect, button shape?
+ *Lists*: bullets removed? Indent removed?

#selftest[
  #q[Every piece of text on a page should be Verdana and dark grey. Where do you put that CSS?][On the `body` selector: `body { font-family: Verdana; color: darkgrey; }`. Every element inherits it.]
  #q[Write CSS to remove the bullets and indent from all unordered lists.][
    ```css
    ul {
      list-style-type: none;
      padding-left: 0px;
    }
    ```
  ]
  #q[Write CSS that makes every link look like a button: no underline, a 2px solid green border, 10px padding on all sides. Which property do you need so the padding works properly?][
    ```css
    a {
      text-decoration: none;
      border: 2px solid green;
      display: inline-block;
      padding: 10px;
    }
    ```
    You need `display: inline-block`.
  ]
]

= Layout with Flexbox

*Layout* is the position of elements on the page: "next to each other", "in a column", "in the top-right corner", "centred". By default:

- `<p>`, headings, `<div>`, `<ul>` (block elements) each start on a *new line*.
- `<a>`, `<span>`, `<img>` (inline elements) sit *next to each other*.

*Flexbox ignores those defaults* and forces elements into a *row* or a *column*.

== Flex container and flex items

#key[
  - *Flex items* are the elements you want to move (into a row or column).
  - The *flex container* is the element that *surrounds* the flex items. Usually it's a `<div>`, but it can be `<nav>`, `<header>`, `<ul>`, etc.
  - *All flex properties go on the CONTAINER*, never on the items.
]

The process:
+ Find the elements that are *not* in their default position (e.g. two `<p>`s that sit side by side).
+ Wrap them in a container (if they aren't already in one).
+ Put `display: flex;` and the other flex properties on the container.

```html
<h1>Landed the Job</h1>
<div>                                        <!-- flex CONTAINER -->
  <p>See What's Possible at Seneca!</p>      <!-- flex item -->
  <a href="#">Register Now</a>               <!-- flex item -->
</div>
```
```css
div {
  display: flex;          /* turn on Flexbox for this container's children */
  flex-direction: row;    /* put the children in a row */
}
```

== `flex-direction`: row or column

```css
flex-direction: row;             /* left → right  (the default) */
flex-direction: row-reverse;     /* right → left */
flex-direction: column;          /* top → bottom */
flex-direction: column-reverse;  /* bottom → top */
```

== `justify-content`: position or spacing ALONG the direction

This sets *either* the position of the items *or* the spacing between them, along the `flex-direction`. In a row, that's *left ↔ right*. Pick one value:

#jc-demo("flex-start", [Items at the beginning (the *default*)])
#jc-demo("center", [Items in the middle])
#jc-demo("flex-end", [Items at the end (e.g. Google's top-right menu)])
#jc-demo("space-between", [First item at the start, last at the end, the rest evenly between])
#jc-demo("space-around", [Each item gets equal space around it, so the edges get half-size gaps])
#jc-demo("space-evenly", [Every gap is identical, including the edges])

== `align-items`: position ACROSS the direction

In a *row*, `align-items` moves items *up/down* (it only matters if the container is taller than the items):

#grid(
  columns: (1fr, 1fr, 1fr), column-gutter: 10pt,
  ai-demo(top, "align-items:flex-start;"),
  ai-demo(horizon, "align-items:center;"),
  ai-demo(bottom, "align-items:flex-end;"),
)

== `gap`: fixed space between items

```css
div {
  display: flex;
  flex-direction: row;
  gap: 20px;               /* 20px between every pair of items */
}
```

#remember[
  #table(
    columns: (auto, 1fr, 1fr),
    table.header[Property][`flex-direction: row`][`flex-direction: column`],
    [`justify-content`], [left ↔ right (horizontal)], [top ↕ bottom (vertical)],
    [`align-items`], [top ↕ bottom (vertical)], [left ↔ right (horizontal)],
  )
  *justify-content follows the direction. align-items goes across it.* \
  `space-between` / `space-around` / `space-evenly` are *only* `justify-content` values.
]

#trap[
  - Putting `display: flex` on the *items* instead of the *container* does nothing to their arrangement.
  - `align-items: space-between` is not valid.
  - `flex-direction: row` without `display: flex` does nothing.
]

== Worked examples

```css
/* Google: menu links pushed to the top-right */
nav {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
}

/* Google: the two search buttons centred */
div {
  display: flex;
  flex-direction: row;
  justify-content: center;
}

/* Netflix FAQ: question on the left, "+" on the far right */
.faq-row {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;      /* vertically centre them in the row */
}

/* horizontal nav menu: a ul of links in a row with spacing, no bullets */
ul {
  list-style-type: none;
  padding-left: 0px;
  display: flex;
  flex-direction: row;
  gap: 20px;
}
```

#selftest[
  #q[Netflix shows `<p>What is Netflix?</p>` and `<p>+</p>` side by side, with the question on the far left and the `+` on the far right. Write the HTML (with a container) and the CSS.][
    ```html
    <div>
      <p>What is Netflix?</p>
      <p>+</p>
    </div>
    ```
    ```css
    div {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
    }
    ```
  ]
  #q[In a `flex-direction: row` container that is 300px tall, which property centres the items *vertically*? Which centres them *horizontally*?][Vertically: `align-items: center` (across the row). Horizontally: `justify-content: center` (along the row).]
  #q[What's the difference between `space-between` and `space-evenly`?][`space-between` puts the first and last items right against the edges, with equal gaps only *between* items. `space-evenly` makes every gap equal, including the gaps at the two edges.]
  #q[Three `<h1>`s are inside a `<section>`. You want them in a row. Which element gets `display:flex`, and what is each element called?][The `<section>` is the *flex container* and gets `display: flex; flex-direction: row;`. The three `<h1>`s are the *flex items*.]
  #q[In a `flex-direction: column` container, what direction does `justify-content: center` move items?][Vertically (top ↕ bottom). `justify-content` follows the direction, and the direction is now a column.]
]

#summary[
#table(
  columns: (auto, 1fr),
  table.header[Concept][Remember],
  [Linking CSS], [`<link rel="stylesheet" href="styles.css"/>` in `<head>`. Google Font link goes before it.],
  [Rule syntax], [`selector { property: value; }`. Comments `/* */`],
  [Selectors], [`p` = tag (all). `.name` = class (group). `#name` = id (one). `a:hover` = mouse over],
  [Cascade], [id > class > tag. If equal, the later rule wins.],
  [Text], [`font-family`, `font-size`, `font-weight: bold`, `font-style: italic`, `text-decoration`, `text-align`],
  [Colour], [`color` = text. `background-color` = background. name / `#RRGGBB` / `rgb(r,g,b)` with 0–255 (00–FF)],
  [Units], [`px` fixed. `%` of the *parent*. `vw`/`vh` = % of the screen width/height],
  [Box model], [content → padding → border → margin (inside → out)],
  [Shorthand], [1 value = all sides. 2 = vertical horizontal. 4 = top right bottom left],
  [Border], [`border: 1px solid grey;`  `border-radius: 50%` = circle],
  [Defaults], [Put the page font, colour, and background on `body`],
  [No bullets], [`ul { list-style-type: none; padding-left: 0; }`],
  [Button link], [`text-decoration: none; border; display: inline-block; padding`],
  [Flexbox], [All properties go on the *container*: `display: flex; flex-direction: row|column;`],
  [justify-content], [*Along* the direction: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`],
  [align-items], [*Across* the direction: `flex-start`, `center`, `flex-end`],
  [gap], [`gap: 20px;` = fixed space between items],
)
]
