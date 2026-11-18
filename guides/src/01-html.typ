#import "template.typ": *

#show: guide.with(
  title: "HTML",
  subtitle: "Page structure, content tags, real-world patterns, and form elements",
  accent: c-html,
)

= The big picture

A front-end web project is built from three languages. Each one has a single job:

#table(
  columns: (auto, 1fr, auto),
  table.header[Language][Job][File],
  [*HTML*], [The *content* and its *meaning*: text, images, links, lists, tables, inputs.], [`index.html`],
  [*CSS*], [The *appearance*: colours, fonts, sizes, spacing, layout.], [`styles.css`],
  [*JavaScript*], [The *behaviour*: reacting to clicks, reading input, changing the page.], [`app.js`],
)

#key[
  *Every website must contain HTML.* CSS and JavaScript are optional extras that attach to an HTML page.
]

== `index.html` and the base URL

- In most web apps, *`index.html` is the default entry point*. When a user types the domain name into the browser, `index.html` is the page that loads.
- You need more pages? Add more `.html` files.
- The *base URL* (domain) is everything between `https://` and the *first* `/`:

#table(
  columns: (1fr, auto),
  table.header[Full URL][Base URL],
  [`https://www.cbc.ca/news`], [`www.cbc.ca`],
  [`https://www.google.com/search?sourceid=chrome`], [`www.google.com`],
  [`https://www.tiktok.com/@r10comps/video/767...`], [`www.tiktok.com`],
)

== Creating and running a basic project

+ Create a folder with a meaningful name (e.g. `assignment1project`).
+ Open the *folder* (not just a single file) in Visual Studio Code: _File › Open Folder_.
+ Add a file called `index.html` and type the template code into it (see the next section).
+ *Save*, then open `index.html` in a browser.
+ To debug: change the code, save, then press *refresh* in the browser.

#tip[
  Turn the AI features in VS Code *off*. The course wants you to type code yourself, because that's how syntax sticks, and the paper test gives you no autocomplete.
]

#selftest[
  #q[What is the base URL of `https://www.amazon.ca/gp/cart/view.html`?][`www.amazon.ca`. It's everything between `https://` and the first `/`.]
  #q[Which file does the browser load when a user visits only the domain name?][`index.html`, the default entry point.]
  #q[Which language handles each of these? (a) A button turns red. (b) Clicking a button adds an item to a cart. (c) A list of five products.][(a) CSS, because it's appearance. (b) JavaScript, because it's behaviour. (c) HTML, because it's content.]
]

= Anatomy of an HTML page

Every HTML file follows the same *template* (boilerplate). Your job is to fill it in.

```html
<!DOCTYPE html>                       <!-- 1. "this file contains HTML" -->
<html lang="en">                      <!-- 2. wraps the whole page -->
  <head>                              <!-- 3. technical info about the page -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="stylesheet" href="/src/styles.css" />   <!-- CSS file -->
    <title>My First Webpage</title>
  </head>
  <body>                              <!-- 4. everything the visitor SEES -->
    <h1>Welcome!</h1>
    <p>This content appears in the browser.</p>

    <!-- JavaScript file: at the END of the body -->
    <script type="text/javascript" src="src/app.js"></script>
  </body>
</html>
```

#table(
  columns: (auto, 1fr),
  table.header[Section][What goes in it],
  [`<head>`], [Technical information used by the browser and developers: character set, viewport, *CSS link*, icon, title. It produces *no visible page content*.],
  [`<body>`], [All the content shown to the visitor: text, links, images, buttons, menus. You spend most of your time here.],
)

#remember[
  Only *two* things in `<head>` produce something visible:
  + `<title>`: the text on the *browser tab*.
  + The *icon* (`<link rel="icon">`): the little picture on the tab.

  The `<link rel="stylesheet">` goes in the *head*. The `<script>` goes at the *end of the body*.
]

#selftest[
  #q[Name the two parts of the `<head>` that produce visible output, and say where each appears.][`<title>` shows on the browser tab. The icon (`<link rel="icon">`) shows as the tab's picture.]
  #q[Where does each of these go: `<link rel="stylesheet" href="styles.css"/>` and `<script src="src/app.js"></script>`?][The stylesheet `<link>` goes in the `<head>`. The `<script>` goes at the end of the `<body>`, just before `</body>`.]
  #q[Write the full HTML template from memory, with an `<h1>` that says "Hello".][
    ```html
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Hello Page</title>
      </head>
      <body>
        <h1>Hello</h1>
      </body>
    </html>
    ```
  ]
]

= Tags, attributes, and nesting

== Tags

HTML describes content with *tags*. Each tag is a different type of content.

- *Paired tags* have an opening tag and a closing tag: `<p>` … `</p>`. The closing tag has a `/`.
- *Self-closing tags* have *no closing tag*: `<img/>`, `<input/>`, `<meta/>`, `<link/>`, `<hr/>`.

#compare(
  ```html
  <img src="cat.png"></img>
  <input type="text"></input>
  ```,
  ```html
  <img src="cat.png"/>
  <input type="text"/>
  ```,
)

== Attributes

*Attributes* configure a tag. They are written inside the *opening* tag as `name="value"`.

```html
<a href="https://messi.com" target="_blank">Learn more</a>
<img src="messi.png"/>
<input type="text" id="txtName"/>
<p class="highlight">Sale today!</p>
```

#table(
  columns: (auto, auto, 1fr),
  table.header[Attribute][Used on][Purpose],
  [`href`], [`<a>`, `<link>`], [Where the link goes / which file to load],
  [`src`], [`<img>`, `<script>`], [The location (source) of the image or script file],
  [`target="_blank"`], [`<a>`], [Open the link in a *new tab*],
  [`id`], [any], [A *unique* name for ONE element (used by CSS and JavaScript)],
  [`class`], [any], [A *group* name shared by many elements (used by CSS and JavaScript)],
  [`type`], [`<input>`], [Which kind of input: `text`, `checkbox`, …],
)

#trap[
  `<img>` uses *`src`* and `<a>` uses *`href`*. Mixing them up (`<img href="...">`) means the image won't show.
]

== Nesting: parents and children

Tags can be placed inside other tags. The *outer* tag is the *parent* and the *inner* tag is the *child*.

```html
<ul>                              <!-- parent of li -->
  <li>                            <!-- child of ul, parent of a -->
    <a href="#">Home</a>          <!-- child of li, grandchild of ul -->
  </li>
  <li>About Us</li>
</ul>
```

There are two reasons to nest:
+ *Some tags MUST be nested* in a specific parent. `<li>` must be inside `<ul>`/`<ol>`. `<td>` must be inside `<tr>`, which must be inside `<table>`.
+ *To add meaning*: a link inside a paragraph, or an image inside a link (a clickable image).

#trap[
  Close tags in the *reverse* order you opened them. `<p><a href="#">Hi</p></a>` is wrong. It should be `<p><a href="#">Hi</a></p>`.
]

Comments are written `<!-- like this -->`. The browser ignores them.

#selftest[
  #q[What's wrong with `<img href="dog.jpg"></img>`? Write the corrected line.][Two errors: `<img>` uses `src`, not `href`, and `<img>` is self-closing, so there's no `</img>`. Correct version: `<img src="dog.jpg"/>`.]
  #q[In `<ul><li><a href="#">Home</a></li></ul>`, what is the parent of `<a>`? What is the `<ul>` to the `<a>`?][The `<li>` is the parent of `<a>`. The `<ul>` is its grandparent.]
  #q[What is the difference between an `id` and a `class`?][An `id` is unique: it identifies exactly ONE element. A `class` is a group name that many elements can share.]
]

= Content tags

== Headings vs paragraph text

#table(
  columns: (auto, 1fr),
  table.header[Tag][Use for],
  [`<h1>`], [The *main* heading of the page (the page's title/topic).],
  [`<h2>`], [*Major sections* of the page.],
  [`<h3>` … `<h6>`], [Smaller *sub-sections* inside an `<h2>` section, and so on down.],
  [`<p>`], [A block of normal written text.],
)

#key[
  Choose headings by *meaning, not size*. Read the whole content first and work out how the sections relate. "About Canada" is the `<h1>`. "History" and "Climate" are `<h2>`s. "Indigenous Peoples" sits under History, so it's an `<h3>`. CSS changes the size later.
]

```html
<h1>About Canada</h1>
<p>Canada is a large country in North America...</p>

<h2>History</h2>
<p>Canada's history includes...</p>

<h3>Indigenous Peoples</h3>
<p>First Nations, Inuit, and Métis peoples...</p>

<h2>Climate</h2>
<p>Canada has a varied climate...</p>
```

== Links

```html
<!-- basic link: same tab -->
<a href="https://www.tiktok.com">Watch on TikTok</a>

<!-- open in a NEW tab -->
<a href="https://www.tiktok.com" target="_blank">Watch on TikTok</a>

<!-- link inside a paragraph -->
<p>Messi is a footballer. Read more on <a href="https://messi.com">his site</a>.</p>

<!-- clickable IMAGE: the image goes INSIDE the link -->
<a href="https://messi.com">
  <img src="messi.png"/>
</a>

<!-- placeholder link that goes nowhere yet -->
<a href="#">Buy now</a>
```

== Lists

#table(
  columns: (auto, auto, 1fr),
  table.header[List][Tags][When to use],
  [Unordered], [`<ul>` + `<li>`], [*Bullets*. Order doesn't matter (a shopping list).],
  [Ordered], [`<ol>` + `<li>`], [*Numbers*. Order matters ("Top 5…", recipe steps).],
)

```html
<ul>                       <ol>
  <li>Milk</li>              <li>Toronto</li>
  <li>Bread</li>             <li>Vancouver</li>
</ul>                      </ol>
```

== Images

- `<img src="..."/>` is *self-closing*, and `src` gives the image's location.
- *Local image*: a file inside your project. Use a relative path: `src="/public/photos/baseball.jpg"`. Many companies keep images in a `public` folder.
- *Network image*: a file on the internet. Use the full URL: `src="https://www.mywebsite.com/100.gif"`.

== Tables

A table is made of *rows*, and each row is made of *cells*.

#table(
  columns: (auto, 1fr),
  table.header[Tag][Meaning],
  [`<table>`], [Start and end of the table],
  [`<tr>`], [A *table row*. Used for the header row AND for normal rows.],
  [`<th>`], [A *heading cell*, used only inside the header row (top row)],
  [`<td>`], [A *data cell*, used inside normal rows],
)

```html
<table>
  <tr>                       <!-- header row -->
    <th>Country</th>
    <th>Capital</th>
  </tr>
  <tr>                       <!-- data row -->
    <td>Canada</td>
    <td>Ottawa</td>
  </tr>
  <tr>
    <td>Japan</td>
    <td>Tokyo</td>
  </tr>
</table>
```

#remember[
  Table → Row → Cell. A `<td>` or `<th>` must *always* be inside a `<tr>`, and a `<tr>` must always be inside a `<table>`. A header row is *optional*. Without one, every cell is a `<td>`.
]

#selftest[
  #q[You're building "Top 3 Movies of 2026" with links to each movie. Write the HTML.][An *ordered* list, because the ranking order matters. Each item holds a link:
    ```html
    <ol>
      <li><a href="#">Movie One</a></li>
      <li><a href="#">Movie Two</a></li>
      <li><a href="#">Movie Three</a></li>
    </ol>
    ```
  ]
  #q[Write a link that opens `https://seneca.ca` in a new tab with the text "Seneca".][`<a href="https://seneca.ca" target="_blank">Seneca</a>`]
  #q[Write a table with a header row (Name, Grade) and two data rows (Amy, 90) and (Ben, 85).][
    ```html
    <table>
      <tr><th>Name</th><th>Grade</th></tr>
      <tr><td>Amy</td><td>90</td></tr>
      <tr><td>Ben</td><td>85</td></tr>
    </table>
    ```
  ]
  #q[Make the image `logo.png` clickable so it goes to `index.html`.][Put the image *inside* the link: `<a href="index.html"><img src="logo.png"/></a>`]
]

= Real-world patterns

These are the building blocks you'll recognize on almost every modern website.

== Navigation menu = unordered list of links

```html
<nav>
  <ul>
    <li><a href="https://discord.com">Home</a></li>
    <li><a href="https://discord.com/nitro">Nitro</a></li>
    <li><a href="https://discord.com/discover">Discover</a></li>
  </ul>
</nav>
```

CSS then removes the bullets and arranges the items in a row on large screens. On small screens they become a column behind a "hamburger" menu.

== Lists of content (images)

```html
<!-- list of images (not clickable) -->     <!-- list of image LINKS (clickable) -->
<ul>                                        <ul>
  <li><img src="image1.png"/></li>            <li><a href="#"><img src="image1.png"/></a></li>
  <li><img src="image2.png"/></li>            <li><a href="#"><img src="image2.png"/></a></li>
</ul>                                       </ul>
```

Use `<ol>` instead if the order matters (e.g. "Top 5 most downloaded photos").

== Banner / "hero" section

This is the large, prominent area at the top of the page, under the navigation. It usually contains *big text*, a *subtitle*, and an *image*.

```html
<!-- if the big text describes the MAIN purpose of this page -->
<h1>Advance your career with online learning</h1>
<p>Explore all our programs and certificates today!</p>
<img src="hero.png"/>

<!-- if the big text is NOT what this page is about (e.g. a tagline) -->
<p>Just do it!</p>
<p>Subtitle text goes here</p>
<img src="hero.png"/>
```

== Cards

A card *visually groups related content about ONE thing*: one product, one article, one person, one movie.

```html
<div>                                   <!-- the card container -->
  <img src="shoe.png"/>                 <!-- card image -->
  <p>Running Shoe</p>                   <!-- card title -->
  <p>Lightweight and breathable.</p>    <!-- card content -->
  <a href="#">Add to cart</a>           <!-- a "button" is usually a link -->
</div>
```

The tags inside a card depend on the content: use `<ul>`/`<ol>` for a list, `<p>` for text, and `<a>` for a button.

#selftest[
  #q[What HTML structure does a navigation menu use?][An unordered list of links: `<ul>` › `<li>` › `<a>`, usually inside a `<nav>`.]
  #q[A Netflix-style row of movie posters, where clicking a poster opens that movie. Write the HTML for two posters.][A list of image links:
    ```html
    <ul>
      <li><a href="#"><img src="movie1.png"/></a></li>
      <li><a href="#"><img src="movie2.png"/></a></li>
    </ul>
    ```
  ]
  #q[What three types of content does a hero/banner section usually contain?][Large prominent text, smaller subtitle text, and an image (background, regular, or both).]
]

= Semantic tags vs `div` and `span`

== Organizing the page into sections

*Semantic tags* explain the *purpose* of content to the developer. They do *not* produce visual output on their own.

```html
<header>
  <img src="logo.png"/>          <!-- logo / company name -->
  <nav> ...main menu... </nav>   <!-- main navigation -->
</header>

<main>                           <!-- the main content of THIS page -->
  <section> ...hero/banner... </section>
  <section> ...features... </section>
  <section> ...FAQ... </section>
</main>

<footer>
  <!-- copyright, legal info, privacy, terms, FAQs, careers, social media links -->
</footer>
```

#table(
  columns: (auto, 1fr),
  table.header[Tag][Contains],
  [`<header>`], [Top of the page: logo/company name, main navigation, signup/download links],
  [`<nav>`], [A navigation menu],
  [`<main>`], [The main content of the current page (between header and footer)],
  [`<section>`], [One sub-section of related content inside `<main>`],
  [`<footer>`], [Bottom of the page: copyright, legal, privacy, social links, company info],
  [`<article>`], [A self-contained article: news story, blog post],
  [`<aside>`], [Side content related to the main content],
  [`<figure>`], [A diagram or illustration],
)

== `div` and `span`

#table(
  columns: (auto, 1fr, auto),
  table.header[Tag][Purpose][Example use],
  [`<div>`], [A *container* that groups elements together *for styling* (visual appearance). It shows nothing by itself.], [A card with a border. A flex container.],
  [`<span>`], [Groups *a few words inside text* so they can be styled.], [Highlighting "Toronto" inside a sentence],
)

```html
<p>In the city of <span>Toronto, Ontario</span> you will find <span>many</span> attractions.</p>
```

#key[
  *Semantic tags* (`header`, `footer`, `nav`, …) group content by *meaning*. *`<div>`* groups content by *visual appearance*. Content and appearance are different things.
]

#selftest[
  #q[Where would you put (a) the copyright notice, (b) the logo and main menu, (c) the list of products on a shop page?][(a) `<footer>`, (b) `<header>` (the menu inside a `<nav>`), (c) `<main>`, probably inside a `<section>`.]
  #q[What's the difference between a `<div>` and a `<section>`?][A `<section>` is semantic: it marks a sub-section of related *meaning* inside `<main>`. A `<div>` is a container for *visual* grouping and styling, with no meaning.]
  #q[You want to put a yellow background on just the word "FREE" in `<h1>Get FREE shipping</h1>`. What HTML change do you make?][Wrap the word in a span: `<h1>Get <span>FREE</span> shipping</h1>`, then style the `span` with CSS.]
]

= Form elements: getting input from the user

These tags let users *type, tick, and choose*. JavaScript then reads what they entered. This connects directly to the JavaScript guide.

```html
<label>Enter a temperature in C</label>
<input type="text" id="txtTemp"/>                 <!-- textbox -->

<label>Do you want our newsletter?</label>
<input type="checkbox" id="cbNewsletter"/>        <!-- checkbox -->

<label>Choose a city</label>
<select id="selCity">                             <!-- dropdown -->
  <option>Toronto</option>
  <option>Vancouver</option>
  <option>Montreal</option>
</select>

<button id="btnSubmit">Submit</button>            <!-- button -->

<p id="result"></p>                               <!-- empty: JS will fill this -->
```

#table(
  columns: (auto, auto, auto),
  table.header[Element][JS reads it with][Data type you get],
  [`<input type="text">`], [`.value`], [string (always!)],
  [`<input type="checkbox">`], [`.checked`], [boolean (`true`/`false`)],
  [`<select>`], [`.value`], [string (the chosen option's text)],
)

== Elements for displaying output

Any element that displays text can show a result: `<p>`, `<h1>`–`<h6>`, `<li>`, `<a>`, `<td>` (inside a table), and `<span>` (when the output sits *inside* other text):

```html
<p>Hello <span id="userName"></span>, welcome to the website!</p>
```

#tip[
  When a page has *more than one* of the same tag (two inputs, four buttons), give each one a *unique `id`*. JavaScript's `document.querySelector("input")` only finds the *first* match. With `#txtTemp` you get exactly the element you want.
]

#selftest[
  #q[Write the HTML for a textbox labelled "Price", a checkbox labelled "Member?", a button "Calculate", and an empty paragraph for the result. Give everything sensible ids.][
    ```html
    <label>Price</label>
    <input type="text" id="txtPrice"/>
    <label>Member?</label>
    <input type="checkbox" id="cbMember"/>
    <button id="btnCalc">Calculate</button>
    <p id="result"></p>
    ```
  ]
  #q[Write a dropdown that lets the user choose "Add" or "Subtract".][
    ```html
    <select id="selOperation">
      <option>Add</option>
      <option>Subtract</option>
    </select>
    ```
  ]
  #q[Why should a page with two `<input>` elements give each one an `id`?][Because `querySelector("input")` only returns the FIRST input. A unique id (`#txtName`) lets JavaScript select the exact element it needs.]
]

#summary[
#table(
  columns: (auto, 1fr),
  table.header[Concept][Remember],
  [Entry point], [`index.html`. Base URL = between `https://` and the first `/`],
  [`<head>`], [Technical info, not visible. Except: `<title>` (tab text) and the icon. CSS `<link>` goes here.],
  [`<body>`], [Visible content. `<script src="src/app.js">` goes at the end.],
  [Self-closing], [`<img/>`, `<input/>`, `<meta/>`, `<link/>`. Never `</img>`.],
  [`src` vs `href`], [`<img src>`, `<script src>`. `<a href>`, `<link href>`],
  [New tab], [`target="_blank"` on the `<a>`],
  [Headings], [Choose by *meaning*: `h1` page topic › `h2` section › `h3` sub-section],
  [Lists], [`ul` = bullets (order doesn't matter). `ol` = numbers (order matters). Items = `li`],
  [Tables], [`table` › `tr` › `th` (header row) / `td` (data)],
  [Clickable image], [`<a href="..."><img src="..."/></a>`],
  [Nav menu], [`nav` › `ul` › `li` › `a`],
  [Card], [`div` with `img` + `p` title + `p` content + `a` button],
  [Semantic], [`header`, `nav`, `main`, `section`, `footer`: meaning, no visual effect],
  [`div` / `span`], [`div` = visual container for elements. `span` = a few words inside text],
  [Inputs], [text → `.value` (string). checkbox → `.checked` (boolean). select → `.value` (string)],
  [`id` vs `class`], [`id` = one unique element (`#` in CSS/JS). `class` = a group (`.` in CSS/JS)],
)
]
