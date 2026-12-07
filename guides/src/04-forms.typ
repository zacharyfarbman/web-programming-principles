#import "template.typ": *

#let c-forms = wada-lake

#show: guide.with(
  title: "HTML Forms & CSS",
  subtitle: "The form element, every input control, labels and fieldsets, and styling forms with CSS selectors",
  accent: c-forms,
  intro: callout("What the test asks for", c-key)[
    *Show correct HTML code for a form* with different controls (text, password, email, number, radio buttons, checkboxes, a dropdown, a text area, buttons), and *show correct CSS code to style a form*, including *attribute selectors* and *`box-sizing`*. Expect terms and definitions too: `action`, `method`, GET vs POST, `name`, `value`, `disabled` vs `readonly`. Sections 9 and 10 are written in that format.
  ],
)

= What forms are for

Until now our pages were *read-only*: users could read, watch or click, but they couldn't send us data. *HTML forms* collect input from the user. Every time you log in, search, or buy something online, you are using a form.

The data can be used in two ways:

#table(
  columns: (auto, 1fr),
  table.header[Where the data goes][Example],
  [*Sent to a web server*: the browser packages the fields and sends them to a URL], [Logging in, a search, adding a record to a database],
  [*Used in the browser*: JavaScript reads the fields; nothing is sent], [Changing display options, a calculator, a front-end app],
)

A form is built from:
- the `<form>` container, which says *where* and *how* to send the data;
- *form controls* (also called *fields* or *elements*): `<input>`, `<select>`, `<textarea>`, `<button>`;
- *structural elements*: `<label>`, `<fieldset>`, `<legend>`, `<datalist>`, `<optgroup>`.

#selftest[
  #q[Name the two places the data from a form can be used.][It can be *sent to a web server* (to a URL, e.g. to log in or save to a database), or *used in the browser* by JavaScript (e.g. a calculator or display options), with nothing sent.]
  #q[List four form controls and two structural form elements.][Controls: `<input>`, `<select>`, `<textarea>`, `<button>`. Structural: `<label>`, `<fieldset>`, `<legend>`, `<datalist>`, `<optgroup>` (any two).]
]

= The `<form>` element

```html
<form id="signup" action="https://httpbin.org/post" method="post">
  <!-- form controls go here -->
</form>
```

A page can have *more than one* form, but forms *cannot be nested* inside each other.

== `action`: where the data goes

#table(
  columns: (auto, 1fr),
  table.header[Value][Meaning],
  [`action="/submit"`], [A *relative URL*: send it to the *same server* the page came from, at the `/submit` route],
  [`action="https://httpbin.org/post"`], [A full URL. httpbin.org is a free testing server that sends your data back to you as JSON (`/get` for GET, `/post` for POST)],
  [`action="#"`], [Process the form *in the browser*; it isn't sent to any server URL (front-end apps)],
)

== `method`: GET vs POST

The `method` says which HTTP method the browser uses to send the data. *GET is the default.*

#table(
  columns: (auto, 1fr, 1fr),
  table.header[][`method="get"` (default)][`method="post"`],
  [Where the data goes], [Appended to the URL as a *query string*: `?name=value&name=value`], [Encoded in the *body* of the HTTP request, not the URL],
  [Visible?], [Yes: in the address bar, history and bookmarks], [Not in the URL],
  [How much?], [Limited (URLs have a maximum length)], [Large amounts, including files],
  [Use for], [Searches and filters: small, not sensitive, bookmarkable], [Logins, sign-ups, anything sensitive or large],
)

*Anatomy of a GET submission.* Searching Google for _cat pictures_ produces:

```txt
https://www.google.com/search?source=hp&q=cat+pictures&btnK=Google+Search
\____________________/\_____/\__________________________________________/
       origin        pathname              query string
```

The query string starts with `?`. Each field is a `name=value` pair, and pairs are separated by `&`. Spaces become `+`.

*A POST submission* puts the same `name=value&name=value` text in the request body, with the header `Content-Type: application/x-www-form-urlencoded`:

```txt
POST /webapps/login HTTP/1.1
Host: my.senecacollege.ca
Content-Type: application/x-www-form-urlencoded

action=login&login=Login&password=123&user_id=john
```

#trap[
  POST is "more secure" only in that the data isn't shown in the URL. *The password above is still plain text.* A password field only hides the characters on screen. Only send sensitive data to a secure origin (`https`), which encrypts the whole request.
]

== `enctype`: when the form uploads files

A form with `<input type="file">` must use `method="post"` *and* `enctype="multipart/form-data"`, because whole files are sent along with the usual values.

```html
<form action="/upload" method="post" enctype="multipart/form-data">
  <input type="file" name="assignment" multiple />
</form>
```

#selftest[
  #q[What is the default `method` of a form, and where does it put the data?][GET. It appends the data to the URL as a query string: `?name=value&name=value`.]
  #q[Give two reasons to choose POST over GET.][The data isn't shown in the URL, history or bookmarks. It can send much more data (URLs have a maximum length), including files. Use it for logins and sensitive data.]
  #q[Is a password sent with POST encrypted? What actually protects it?][No. It's sent as plain text in the request body. Only HTTPS (a secure origin) encrypts it.]
  #q[What does `action="#"` mean?][The form is processed in the browser (by JavaScript); it isn't sent to a server URL.]
  #q[A form has `action="/search"`, `method="get"`, and a textbox `name="q"`. The user types _blue shoes_. Write the end of the URL that is requested.][`/search?q=blue+shoes`]
  #q[What two attributes must a form that uploads a file have?][`method="post"` and `enctype="multipart/form-data"`.]
]

= The `<input>` element

`<input>` is the most-used control. It is an *empty* (void) element: no content and *no closing tag*. It is also *inline*. Everything about it is set with attributes:

```html
<input type="text" id="fname" name="first-name" value="" />
```

#table(
  columns: (auto, 1fr),
  table.header[Attribute][Purpose],
  [`type`], [What kind of control it is. *Default: `text`.*],
  [`name`], [The *key* the value is sent under: `first-name=Ana`. *Without a `name`, the field is not sent to the server.* (Submit and reset buttons don't need one.)],
  [`id`], [Uniquely identifies the control on the page. Used by `<label for>`, CSS `#id`, and JavaScript.],
  [`value`], [Text fields: the default (current) contents. Radio/checkbox: *the data sent when it's checked*. Buttons: *the text on the button*.],
)

#key[
  What reaches the server is a list of *`name=value` pairs*. `name` comes from the attribute; `value` is whatever the field holds when the form is submitted. *`id` is for the page; `name` is for the data.*
]

== Text-like types

```html
<input type="text" name="entry1" size="30" maxlength="10" />  <!-- single line of text -->
<input type="password" name="password" />                      <!-- typed characters hidden -->
<input type="hidden" name="source" value="hp" />               <!-- invisible, still sent -->
<input type="file" name="photo" />                             <!-- Browse... button -->
```

- *`text`*: a single-line textbox. `size` = visible width in characters (default 20); `maxlength` = the most characters the user can type (default unlimited).
- *`password`*: the characters are masked (`*` or `•`). Not encrypted (see above).
- *`hidden`*: never shown, but its `name` and `value` *are* submitted. Think of hidden inputs as variables the page sends along: Google sends `source=hp` to record that the search came from the home page.
- *`file`*: shows a _Browse..._ button that opens a file dialog. Add `multiple` to allow several files. Needs `enctype="multipart/form-data"`.

== Buttons

```html
<input type="submit" value="Sign up" />           <!-- sends the form -->
<input type="reset" value="Clear" />              <!-- puts every field back to its starting value -->
<input type="button" value="Press This Button" /> <!-- does nothing by itself: for JavaScript -->
<input type="image" src="go.gif" alt="Go" />      <!-- an image that works as a submit button -->
```

- `submit`: submits the form to the `action` URL. With no `value` the text is the browser's default (e.g. "Submit Query"). If it has a `name`, its `name=value` is sent too: that's how Google knows which of its two buttons you clicked.
- `reset`: restores every field to its *original* value (default text "Reset").
- `button`: a plain clickable button. Nothing happens unless JavaScript listens for the click.

== Radio buttons: choose exactly one

```html
<p>Payment method:</p>
<input type="radio" name="paymethod" id="pay-cash" value="cash" checked />
<label for="pay-cash">Cash</label>
<input type="radio" name="paymethod" id="pay-cheque" value="cheque" />
<label for="pay-cheque">Cheque</label>
<input type="radio" name="paymethod" id="pay-card" value="credit" />
<label for="pay-card">Credit card</label>
```

#remember[
  *Radio buttons in one group share the same `name`.* That is what makes them a group: picking one un-picks the others. Each has its *own `id`* and its *own `value`*. Only the checked one is sent: `paymethod=cheque`.
]

== Checkboxes: choose any number

```html
<p>Which operating systems do you use?</p>
<input type="checkbox" name="os" id="os-win" value="W11" /> <label for="os-win">Windows 11</label>
<input type="checkbox" name="os" id="os-mac" value="MCO" checked /> <label for="os-mac">macOS</label>
<input type="checkbox" name="os" id="os-lnx" value="LNX" checked /> <label for="os-lnx">Linux</label>
```

A checkbox is an on/off toggle. Boxes in a group usually share a `name`. *Every checked box sends its own pair* (`os=MCO&os=LNX`); *unchecked boxes send nothing at all*. `checked` makes a box (or radio button) start out checked.

#trap[
  *Radio buttons and checkboxes need a `value`.* Without one, the server receives just `on`, so you can't tell which option was picked. And a radio group with *different* names isn't a group: the user can tick all of them.
]

#compare(
  ```html
  <input type="radio" name="size1"> S
  <input type="radio" name="size2"> M
  <input type="radio" name="size3"> L
  ```,
  ```html
  <input type="radio" name="size" value="S" id="s"> <label for="s">S</label>
  <input type="radio" name="size" value="M" id="m"> <label for="m">M</label>
  <input type="radio" name="size" value="L" id="l"> <label for="l">L</label>
  ```,
)

#selftest[
  #q[A textbox has `id="email"` but no `name`. The form is submitted. What does the server receive for it?][Nothing. A field without a `name` is not sent.]
  #q[What does `value` mean on (a) a textbox, (b) a checkbox, (c) a submit button?][(a) Its default/current text. (b) The data sent when it is checked. (c) The text shown on the button.]
  #q[What makes three radio buttons act as one group?][They all have the same `name`.]
  #q[Three checkboxes named `topping` with values `ham`, `olive`, `onion`; only ham and onion are ticked. Write the query string.][`?topping=ham&topping=onion` (the unchecked box sends nothing).]
  #q[What is a hidden input for, and is its value submitted?][It stores extra data the user doesn't see or type (like a variable the page sends along). Yes, its `name=value` is submitted.]
  #q[Write a password field that shows 25 characters and accepts at most 50.][`<input type="password" name="password" size="25" maxlength="50" />`]
  #q[What is the difference between `type="submit"`, `type="reset"` and `type="button"`?][Submit sends the form to the `action` URL. Reset puts every field back to its original value. Button does nothing on its own; it's for JavaScript.]
]

= HTML5 input types

HTML5 added types that are all *single-line text fields underneath*, but tell the browser what kind of data to expect:

#table(
  columns: (auto, 1fr),
  table.header[Type][What the browser does],
  [`email`], [Checks the format `something@something`. Mobile keyboards add an `@` key. `multiple` allows a comma-separated list.],
  [`url`], [Checks for a valid URL with a scheme (`http://…`). Mobile keyboards add `.com`.],
  [`tel`], [Phone number. Shows a number keypad on mobile. *No validation* (formats differ too much around the world).],
  [`number`], [Only numbers. Spinner arrows; number pad on mobile. Use `min`, `max`, `step`.],
  [`range`], [A number between two values, shown as a *slider*.],
  [`date`, `time`, `week`, `month`, `datetime-local`], [A date/time picker instead of typing.],
  [`color`], [Opens the operating system's colour picker. Value is like `#ff0000`.],
  [`search`], [A text box styled for searching (often with a clear "×").],
)

```html
<input type="number" name="even" min="2" max="100" step="2" />  <!-- 2, 4, 6 … 100 -->
<input type="range" name="volume" min="0" max="10" value="5" />
<input type="date" name="checkin" min="2026-01-01" />
```

#key[
  *Leverage the platform: pick the most specific type.* You get the right mobile keyboard, a native picker, and free validation, with no JavaScript.
]

#trap[
  *Whatever the type, the value is always text.* In JavaScript, `.value` of a `type="number"` input is the *string* `"5"`, not the number 5. Convert it with `parseInt()` or `parseFloat()` before doing maths.
]

#selftest[
  #q[Which input type would you use for (a) an age, (b) a phone number, (c) a website address, (d) a volume slider, (e) a birthday?][(a) `number` (b) `tel` (c) `url` (d) `range` (e) `date`]
  #q[Which of `email`, `tel` and `url` does the browser *not* validate, and why?][`tel`: phone number formats vary too much around the world (country codes, short codes, different lengths).]
  #q[Write an input that only accepts odd numbers from 1 to 99.][`<input type="number" name="odd" min="1" max="99" step="2" />`]
  #q[A user types 7 into `<input type="number" id="qty">`. What does `typeof document.querySelector("#qty").value` give?][`"string"`. The value is the text `"7"`.]
]

= More `<input>` attributes

#table(
  columns: (auto, 1fr),
  table.header[Attribute][What it does],
  [`placeholder="dd-mm-yyyy"`], [Light hint text shown while the field is empty. *Not* part of the value and not sent; disappears when typing starts.],
  [`size` / `maxlength`], [Visible width in characters (default 20) / most characters allowed (default unlimited).],
  [`checked`], [Radio button or checkbox starts checked. `checked="checked"` and plain `checked` are the same (*attribute minimization*).],
  [`disabled`], [Can't be used (shown dimmed), *and its value is NOT submitted*.],
  [`readonly`], [Can't be changed, but *its value IS submitted*.],
  [`required`], [Must have a value before the form can be submitted (see the Validation guide).],
  [`autofocus`], [This control gets the focus when the page loads.],
  [`autocomplete`], [`"off"` turns autofill off. Standard values such as `"username"`, `"email"`, `"tel"` tell the browser what to autofill.],
  [`tabindex="2"`], [Order the *Tab key* visits controls, lowest first. A *global* attribute: any element can have it.],
  [`title`], [Tooltip text on hover (also global).],
  [`list="subjects"`], [Connects the input to a `<datalist id="subjects">` of suggestions.],
  [`spellcheck="false"`, `autocorrect="off"`], [Turn off spell-check and autocorrect suggestions.],
  [`multiple`], [More than one value: several files, or several emails.],
)

#remember[
  *`disabled` vs `readonly`*: neither can be edited. *A `disabled` value is not sent. A `readonly` value is sent.* Disabled controls are also skipped by the Tab key and look greyed out.
]

== `<datalist>`: suggestions as you type

```html
<input type="text" name="course" list="subjects" />
<datalist id="subjects">
  <option value="EAC150"></option>
  <option value="IPC144"></option>
  <option value="ULI101"></option>
</datalist>
```

The `list` attribute equals the datalist's `id`. Users see matching suggestions in a drop-down but can still type anything.

== Helping the browser autofill

Use *standard* `name` and `autocomplete` values so browsers can fill fields in for the user:

```html
<label for="username">Username</label>
<input type="text" name="username" id="username" autocomplete="username" />
<label for="mobile-num">Mobile Number</label>
<input type="tel" name="mobile" id="mobile-num" autocomplete="tel" />
```

#selftest[
  #q[Two fields can't be edited: one has `disabled`, the other `readonly`. The form is submitted. Which values are sent?][Only the `readonly` one. Disabled values are not submitted.]
  #q[Is placeholder text sent to the server?][No. It's only a hint; it isn't part of the value.]
  #q[How do you connect an `<input>` to a `<datalist>`?][Give the datalist an `id` and put the same text in the input's `list` attribute: `list="subjects"` with `<datalist id="subjects">`.]
  #q[What does `tabindex` control, and which elements can use it?][The order controls receive focus when the user presses Tab (lowest number first). It's a global attribute, so any element can have it.]
]

= Other controls: `<select>`, `<textarea>`, `<button>`

== `<select>` and `<option>`: a drop-down list

```html
<label for="province">Province</label>
<select name="province" id="province">
  <option value="">-- choose one --</option>
  <option value="ON" selected>Ontario</option>
  <option value="QC">Quebec</option>
  <option value="BC">British Columbia</option>
</select>
```

#remember[
  *The `name` goes on `<select>`; each `<option>` has a `value`.* The `value` is what's sent (`province=ON`); the text between the tags is what the user sees. *If an option has no `value`, its text is sent instead.* `selected` makes an option the starting choice.
]

#table(
  columns: (auto, 1fr),
  table.header[On `<select>`][Effect],
  [`multiple`], [The user can choose several options (Ctrl/Cmd+click). All chosen values are sent under the one name. Without it, the select works like radio buttons: choosing one un-chooses the other.],
  [`size="5"`], [Shows 5 lines as a scrolling list. No `size` (or `size="1"`) gives a single-line drop-down.],
)

*`<optgroup>`* groups options under a heading (the heading can't be chosen):

```html
<select name="what-to-do" multiple size="7">
  <optgroup label="Morning">
    <option value="1" selected>Drink coffee</option>
    <option value="2">Take a walk</option>
  </optgroup>
  <optgroup label="Evening">
    <option value="4">Read a book</option>
  </optgroup>
</select>
```

== `<textarea>`: many lines of text

```html
<label for="comments">Comments</label>
<textarea id="comments" name="comments" rows="5" cols="40">Type here...</textarea>
```

- `rows` = height in lines; `cols` = width in characters. Text areas scroll, so any amount of text fits.
- *There is no `value` attribute*: the default text goes *between* the tags. (In JavaScript you still read it with `.value`.)
- It needs a closing tag, unlike `<input>`.

== `<button>`: the flexible button

```html
<button type="submit">Send</button>      <!-- the default inside a form -->
<button type="reset">Start over</button>
<button type="button">Show me dogs!</button>
```

A `<button>` can contain other HTML (an icon, `<strong>`). *Inside a form, a `<button>` with no `type` is a submit button.* That surprises people: write `type="button"` for a button that should only run JavaScript. A button can even sit outside its form and still belong to it: `<button type="submit" form="form1">`.

#selftest[
  #q[Where do the `name` and the `value` attributes go in a drop-down list?][`name` on the `<select>`; `value` on each `<option>`.]
  #q[An option is written `<option>Toronto</option>` with no value. What is sent if it's chosen?][Its text: `Toronto`.]
  #q[How do you let users pick several options in a `<select>`, and show 4 lines at once?][Add `multiple` and `size="4"` to the `<select>`.]
  #q[How do you put default text in a `<textarea>`?][Between the opening and closing tags. A textarea has no `value` attribute.]
  #q[A `<button>Check</button>` inside a form is meant to run some JavaScript, but clicking it reloads the page. Why, and what's the fix?][A `<button>` with no `type` inside a form is a submit button, so it submits the form. Write `<button type="button">`.]
]

= Labels and grouping

== `<label>`: name a control, and make it clickable

```html
<!-- 1. Separate: for = the control's id -->
<label for="user_id">Username</label>
<input id="user_id" type="text" name="user_id" />

<!-- 2. Wrapping: the control is inside the label (no for/id needed) -->
<label><input type="checkbox" name="agree" value="yes" /> I agree to the terms</label>
```

#key[
  *A label's `for` must equal the control's `id`*, not its `name`. Then clicking the label text focuses the textbox, or ticks the checkbox or radio. That's a bigger target to click, and screen readers read the label aloud for the control (accessibility).
]

== `<fieldset>` and `<legend>`: group related controls

```html
<fieldset>
  <legend>Personal information</legend>
  <label for="fname">First name</label> <input type="text" name="fname" id="fname" />
  <label for="email">Email</label>      <input type="email" name="email" id="email" />
</fieldset>
```

`<fieldset>` draws a box around a group; `<legend>` is its caption. Use them for a radio group, an address block, or "Email me when…" settings.

#selftest[
  #q[Give two reasons to connect every control to a `<label>`.][Clicking the label focuses or ticks the control (a bigger click target), and screen readers announce the label for the control (accessibility). It also names the field for the user.]
  #q[A label is written `<label for="email">` and the input is `<input name="email" id="mail">`. Why doesn't clicking the label work?][`for` must match the `id` (`mail`), not the `name`.]
  #q[Which two elements group controls under a caption?][`<fieldset>` (the group/box) and `<legend>` (the caption).]
]

= Styling forms with CSS

Form controls use the box model, but each one applies it slightly differently, so "everything 150px wide" doesn't line up by default. Two tools fix most of it:

== `box-sizing: border-box`: same size for every control

```css
input,
textarea,
select,
button {
  width: 150px;
  margin: 0;
  box-sizing: border-box;   /* width now INCLUDES padding and border */
  font-family: inherit;     /* controls don't inherit the page font by default */
  font-size: 100%;
}
```

#key[
  By default (`content-box`) the `width` is only the content; padding and border are *added on top*, so a textbox and a dropdown with the same `width` end up different sizes. With *`box-sizing: border-box`*, the width *includes* content, padding and border, so every control is exactly 150px wide.
]

== `display: inline-block`: give labels a width

`<label>` and `<span>` are *inline*, and inline elements ignore `width` and `height`. Make them `inline-block` so they stay on the same line *and* accept a width, so the labels line up in a column:

```css
label {
  display: inline-block;
  width: 100px;
  text-align: right;
  margin-right: 8px;
}
```

== A complete styled form

```html
<form action="/contact" method="post">
  <div class="row"><label for="name">Name:</label> <input type="text" id="name" name="name" /></div>
  <div class="row"><label for="mail">E-mail:</label> <input type="email" id="mail" name="mail" /></div>
  <div class="row"><label for="msg">Message:</label> <textarea id="msg" name="msg"></textarea></div>
  <div class="row"><input type="submit" value="Send" /></div>
</form>
```

```css
form { width: 400px; padding: 1em; border: 1px solid #ccc; border-radius: 1em; }
.row { margin-bottom: 0.75em; }
label { display: inline-block; width: 90px; text-align: right; }
input, textarea { width: 260px; box-sizing: border-box; font: inherit; }
textarea { vertical-align: top; height: 5em; }
input[type="submit"] { margin-left: 94px; width: auto; }
```

#trap[
  Don't use an HTML `<table>` to line up a form. Tables are for tabular data. Use `display: inline-block` with widths (as above), or Flexbox.
]

#selftest[
  #q[What does `box-sizing: border-box` change, and why does it help with forms?][The `width` then includes the content, padding and border (instead of padding and border being added on). Different controls given the same width end up exactly the same size.]
  #q[Why does `label { width: 100px; }` do nothing, and how do you fix it?][`<label>` is inline, and inline elements ignore width and height. Add `display: inline-block;`.]
  #q[Write CSS so that every textbox, select and textarea is 200px wide, including padding and border.][`input, select, textarea { width: 200px; box-sizing: border-box; }`]
]

= CSS selectors for forms

== All the selector types

#table(
  columns: (auto, auto, 1fr),
  table.header[Kind][Example][Matches],
  [Type (tag)], [`input`], [every `<input>`],
  [Class], [`.error`], [elements with `class="error"`],
  [ID], [`#email`], [the element with `id="email"`],
  [Grouping], [`input, select`], [every input *and* every select],
  [Universal], [`*`], [every element],
  [Attribute], [`input[type="submit"]`], [inputs whose `type` is `submit`],
  [Descendant], [`form label`], [labels anywhere inside a form],
  [Child], [`ul > li`], [`li` that are *direct* children of a `ul`],
  [Adjacent sibling], [`label + input`], [an input *immediately after* a label (same parent)],
  [General sibling], [`h2 ~ p`], [every `p` *after* an `h2` with the same parent],
  [Pseudo-class], [`input:focus`], [an element in a *state*],
  [Pseudo-element], [`p::first-line`], [a *part* of an element],
)

== Attribute selectors

An attribute selector matches on *the presence of an attribute*, or an *exact or partial match of its value*:

#table(
  columns: (auto, 1fr),
  table.header[Selector][Matches elements…],
  [`[href]`], [that *have* an `href` attribute (any value)],
  [`a[href]`], [`<a>` elements that have an `href`],
  [`[type="submit"]`], [whose `type` is *exactly* `submit`],
  [`[class="warning"]`], [whose class attribute is *exactly* `warning`],
  [`[href^="https"]`], [whose `href` *starts with* `https` (partial match)],
  [`[href$=".pdf"]`], [whose `href` *ends with* `.pdf`],
  [`[name*="phone"]`], [whose `name` *contains* `phone` anywhere],
)

```css
input[type="submit"] { border: 2px solid #ccc; background: navy; color: white; }
input[type="text"], input[type="email"] { border: 1px solid #999; padding: 4px; }
[disabled] { opacity: 0.5; }
```

#trap[
  *No space before the bracket.* `input[type="submit"]` = "an input whose type is submit". `input [type="submit"]` (with a space) is a *descendant* selector: "something with type=submit *inside* an input". That never matches, because inputs have no children.
]

== Sibling selectors

```css
label + input { margin-left: 4px; }   /* the input right after each label */
label ~ input { border-color: teal; } /* every input after a label, same parent */
```

== Pseudo-classes and pseudo-elements

A *pseudo-class* (one colon) selects an element in a *state* that isn't written in the HTML: `:hover`, `:focus`, `:active`, `:link`, `:visited`, `:first-child`, `:checked`, `:disabled`.

A *pseudo-element* (two colons in CSS3) selects a *part* of an element: `::before`, `::after`, `::first-letter`, `::first-line`, `::selection`. (CSS2 wrote them with one colon: `:before`.)

*Form-state pseudo-classes*, which the browser applies automatically:

#table(
  columns: (auto, 1fr),
  table.header[Pseudo-class][Applies when…],
  [`:valid` / `:invalid`], [the value meets / doesn't meet all its validation rules],
  [`:required` / `:optional`], [the field has / doesn't have the `required` attribute],
  [`:in-range` / `:out-of-range`], [a number's value is inside / outside its `min`–`max`],
)

```css
input:focus { outline: 2px solid orange; }
input:required { border-left: 4px solid navy; }
input:invalid { border: 2px solid red; }
input:valid { border: 2px solid green; }
input:out-of-range { background: #fdd; }
```

#selftest[
  #q[Write a selector for every input whose type is `email`.][`input[type="email"]`]
  #q[What's the difference between `label + input` and `label ~ input`?][`+` (adjacent sibling) matches only the input *immediately after* a label. `~` (general sibling) matches *every* input after a label with the same parent.]
  #q[What does `a[href$=".pdf"]` select?][Links whose `href` ends with `.pdf`.]
  #q[Why does `input [type="submit"] { color: red; }` not work?][The space makes it a descendant selector (an element with type=submit inside an input), which never matches. Write `input[type="submit"]`.]
  #q[Write CSS that gives required inputs a yellow background, and inputs with an invalid value a red border.][`input:required { background: yellow; }` and `input:invalid { border: 2px solid red; }`]
  #q[What's the difference between a pseudo-class and a pseudo-element? Give one example of each.][A pseudo-class selects an element in a *state* (`:hover`, `:focus`, `:invalid`). A pseudo-element selects a *part* of an element (`::first-letter`, `::before`).]
]

= Test-style practice

#tip[
  When writing a form by hand, run this checklist on every control: *type?* *name?* *id* + matching *label for*? *value* (radio, checkbox, option)? Same *name* across a radio group? Then the `<form>`: *action*? *method*?
]

== Problem 1: a registration form

_Write the HTML for a form that POSTs to `https://httpbin.org/post` with: a required email; a password; an age from 16 to 99; a gender choice (female / male / other) where only one can be picked; interests (sports, music, coding) where several can be picked; a province drop-down (ON, QC, BC); a comments box of 4 rows; and Submit and Reset buttons. Every field needs a label._

```html
<form action="https://httpbin.org/post" method="post">
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required />

  <label for="pw">Password</label>
  <input type="password" id="pw" name="password" />

  <label for="age">Age</label>
  <input type="number" id="age" name="age" min="16" max="99" />

  <fieldset>
    <legend>Gender</legend>
    <input type="radio" name="gender" id="g-f" value="female" /> <label for="g-f">Female</label>
    <input type="radio" name="gender" id="g-m" value="male" />   <label for="g-m">Male</label>
    <input type="radio" name="gender" id="g-o" value="other" />  <label for="g-o">Other</label>
  </fieldset>

  <fieldset>
    <legend>Interests</legend>
    <input type="checkbox" name="interests" id="i-s" value="sports" /> <label for="i-s">Sports</label>
    <input type="checkbox" name="interests" id="i-m" value="music" />  <label for="i-m">Music</label>
    <input type="checkbox" name="interests" id="i-c" value="coding" /> <label for="i-c">Coding</label>
  </fieldset>

  <label for="prov">Province</label>
  <select id="prov" name="province">
    <option value="ON">Ontario</option>
    <option value="QC">Quebec</option>
    <option value="BC">British Columbia</option>
  </select>

  <label for="comments">Comments</label>
  <textarea id="comments" name="comments" rows="4"></textarea>

  <input type="submit" value="Register" />
  <input type="reset" value="Clear" />
</form>
```

== Problem 2: style it

_Write CSS so that: every textbox, select and textarea is 250px wide including padding and border; labels are 120px wide, right-aligned, on the same line as their control; the submit button has a green background and white text (without changing other inputs); required fields have a thick left border; invalid fields have a red border._

```css
input, select, textarea {
  width: 250px;
  box-sizing: border-box;
}
label {
  display: inline-block;
  width: 120px;
  text-align: right;
}
input[type="submit"] {
  background-color: green;
  color: white;
  width: auto;
}
input:required { border-left: 5px solid navy; }
input:invalid { border: 2px solid red; }
```

#selftest[
  #q[Write one line of HTML: a textbox for a postal code, max 7 characters, with the hint text `M5W 1E6`.][`<input type="text" name="postal" maxlength="7" placeholder="M5W 1E6" />`]
  #q[Write a drop-down named `size` with options Small, Medium (chosen by default) and Large, sending `S`, `M`, `L`.][`<select name="size"><option value="S">Small</option><option value="M" selected>Medium</option><option value="L">Large</option></select>`]
  #q[Write CSS: reset buttons get a grey background; nothing else changes.][`input[type="reset"] { background-color: grey; }`]
]

#summary[
  #table(
    columns: (auto, 1fr),
    table.header[Concept][Remember],
    [`<form action method>`], [`action` = URL to send to (`#` = handled in the browser). `method` = `get` (default: query string on the URL) or `post` (request body). Forms can't be nested.],
    [GET vs POST], [GET: visible in the URL, limited length, good for searches. POST: in the body, large or sensitive data, files (+ `enctype="multipart/form-data"`). Neither is encrypted without HTTPS.],
    [What's sent], [`name=value` pairs, joined by `&`. *No `name` = not sent.* Unchecked boxes and `disabled` fields aren't sent; `readonly` and `hidden` are.],
    [`<input>`], [Empty, inline, no closing tag. `type` defaults to `text`.],
    [Types], [text, password, hidden, file, submit, reset, button, image, radio, checkbox; HTML5: email, url, tel, number, range, date/time…, color, search.],
    [Radio vs checkbox], [Radio: same `name`, pick one. Checkbox: pick any. Both need a `value`; `checked` = starts ticked.],
    [`value`], [Text field: default text. Radio/checkbox/option: what's sent. Button: its label.],
    [Attributes], [`placeholder` (hint, not sent), `size`, `maxlength`, `required`, `autofocus`, `autocomplete`, `tabindex` (global), `list` → `<datalist id>`, `multiple`.],
    [`disabled` vs `readonly`], [Neither editable. *disabled: not sent. readonly: sent.*],
    [`<select>`], [`name` on select, `value` on each option (no value = its text is sent). `selected`, `multiple`, `size`, `<optgroup label>`.],
    [`<textarea>`], [`rows`, `cols`. Default text *between* the tags (no `value` attribute).],
    [`<button>`], [Inside a form, no `type` = *submit*. Use `type="button"` for JavaScript-only buttons.],
    [`<label for>`], [`for` = the control's *id*. Makes the text clickable and readable by screen readers.],
    [`<fieldset>` + `<legend>`], [Group related controls under a caption.],
    [CSS: sizing], [`box-sizing: border-box` (width includes padding and border). Labels: `display: inline-block; width; text-align: right`.],
    [Attribute selectors], [`[attr]`, `[attr="exact"]`, `^=` starts, `$=` ends, `*=` contains. *No space* before `[`.],
    [Combinators], [descendant (space), child `>`, adjacent `+`, general sibling `~`.],
    [Form states], [`:valid :invalid :required :optional :in-range :out-of-range` (also `:focus :checked :disabled`).],
  )
]
