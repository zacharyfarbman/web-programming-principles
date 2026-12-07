#import "template.typ": *

#let c-val = c-cobalt-deep
#let tl(s) = raw(s, lang: "js")

#show: guide.with(
  title: "Client-side Validation",
  subtitle: "HTML5 built-in validation, validation attributes and CSS states, then custom rules, error messages and stopping bad submissions with JavaScript",
  accent: c-val,
  intro: callout("What the test asks for", c-key)[
    *Show correct code for client-side validation using HTML5 features and JavaScript*: the HTML5 built-in features, *validation rules with matching error messages*, and *stopping invalid form data from being sent to the server*. Section 8 is that kind of question, worked through from start to finish. This guide builds on the *HTML Forms & CSS* guide (`<form>`, input types, `name`, `value`).
  ],
)

= Why validate in the browser?

Before we can use form data, it has to follow some rules: the right fields filled in, in the right format. Users make typos, type the right thing in the wrong box, or use a format we don't expect. *Validation* checks the data and guides the user to fix it.

There are two chances to validate:

#table(
  columns: (auto, 1fr),
  table.header[Where][When],
  [*Client-side*], [In the browser, *before* the form is sent, using HTML5 and JavaScript. (This course.)],
  [*Server-side*], [On the server, *after* the data arrives. *The server must always re-validate*, because client-side checks can be switched off or bypassed.],
)

#remember[
  *Three advantages of client-side validation:*
  + *Saves bandwidth and server load*: incomplete or badly formatted data is never sent over the network.
  + *Immediate feedback*: no waiting for a round trip to the server and a page reload to learn about a simple mistake.
  + *Contextual feedback*: users are prompted to fix a mistake while they're entering it, not at the end after they've moved on.
]

#selftest[
  #q[If the server re-validates everything anyway, why validate in the browser too? Give three reasons.][It saves bandwidth and server load (bad data isn't sent). It gives immediate feedback (no round trip or page reload). It gives contextual feedback while the user is still on that field.]
  #q[Why can't a site rely on client-side validation alone?][The user controls the browser: JavaScript can be turned off and requests can be sent directly, so the server must re-validate everything.]
]

= Built-in validation from input types

Choosing the right HTML5 `type` gives you validation for free. The browser *blocks the submit* and shows a message next to the first problem field.

#table(
  columns: (auto, 1fr),
  table.header[Type][What the browser checks],
  [`email`], [Not empty (if `required`) and *in email format* (`name@domain`). It checks the *format*, not that the address exists. With `multiple`, each address in a comma-separated list is checked.],
  [`url`], [A valid URL, which must start with a scheme such as `http://` or `https://`.],
  [`tel`], [*Nothing.* Phone formats vary too much worldwide. Add a `pattern` to check one.],
  [`number`, `range`], [Must be a valid number. `min` / `max` set the range; `step` sets allowed steps (`step="2"` from `min="0"` = even numbers only).],
  [`date`, `time`, `week`, `month`, `datetime-local`], [The user picks from a date/time control instead of typing. `min` / `max` limit the range.],
  [`color`], [Must convert to a 7-character lowercase hex value like `#000000`.],
)

```html
<input type="email" name="email" />                         <!-- "abc" is rejected -->
<input type="url" name="site" />                            <!-- "www.x.com" is rejected: no http:// -->
<input type="number" name="qty" min="1" max="10" />         <!-- 0 and 11 are rejected -->
<input type="number" name="even" min="0" max="100" step="2" /> <!-- 7 is rejected -->
<input type="date" name="checkin" min="2026-12-01" max="2026-12-31" />
```

#trap[
  An *empty* optional field is valid. `type="email"` only checks the format *if something is typed*. To make a field compulsory, add `required`.
]

#selftest[
  #q[A user types `hello` into `<input type="email">` and clicks Submit. What happens?][The browser blocks the submission and shows a message asking for a valid email address (with an `@`).]
  #q[Which input type gets no built-in validation, and why?][`tel`: phone number formats differ too much around the world.]
  #q[Does `type="email"` check that the address really exists?][No, only that it's in a valid email *format*.]
  #q[Write an input that accepts only multiples of 5 from 0 to 50.][`<input type="number" name="n" min="0" max="50" step="5" />`]
]

= Validation attributes

Beyond the `type`, attributes tell both the *user* and the *browser* what's expected.

== `required`

```html
<form action="/login" method="post">
  <input type="text" name="username" required />
  <input type="password" name="password" required />
  <input type="submit" value="Login" />   <!-- no required on the button -->
</form>
```

`required` is a *boolean attribute*: present or absent. The browser blocks the submit until the field has a value. Works on text-like inputs, `<select>`, `<textarea>`, checkboxes (must be ticked), and radio groups (one must be chosen: put `required` on at least one radio in the group).

For a `<select>`, make the first option a placeholder with an *empty value*, so "nothing chosen yet" fails `required`:

```html
<select name="province" required>
  <option value="">-- choose --</option>
  <option value="ON">Ontario</option>
</select>
```

== `min`, `max`, `step`, `maxlength`, `minlength`

#table(
  columns: (auto, 1fr),
  table.header[Attribute][Rule],
  [`min` / `max`], [Smallest / largest allowed value (numbers, ranges, dates, times)],
  [`step`], [Allowed increments, counted from `min`],
  [`maxlength`], [The user *can't type* more characters than this],
  [`minlength`], [At least this many characters (good to know)],
)

== `pattern`: your own rule, as a regular expression

```html
<input type="text" name="file-extension" placeholder=".exe" pattern="\.?[a-zA-Z]{3}" />
```

The value must match the *regular expression* (regex) in `pattern`. *The pattern must match the whole value*: the browser adds `^(?:` … `)$` for you, so `[0-9]{3}` means "exactly three digits", not "contains three digits".

#table(
  columns: (auto, 1fr, auto),
  table.header[Regex piece][Means][Example],
  [`[abc]` / `[a-z]`], [one character from the set / range], [`[A-Za-z]` one letter],
  [`\d`], [one digit (same as `[0-9]`)], [`\d\d` two digits],
  [`{3}` / `{8,16}`], [exactly 3 / between 8 and 16 of the previous item], [`\d{3}`],
  [`?`], [the previous item is optional (0 or 1)], [`-?` optional dash],
  [`+` / `*`], [1 or more / 0 or more], [`\d+`],
  [`\.`], [a literal dot (a bare `.` means "any character")], [`\.exe`],
  [`(a|b)`], [either a or b], [`(Mr|Ms)`],
  [`\(` `\)`], [literal brackets], [`\(\d{3}\)`],
  [space], [a literal space; `\s` = any whitespace], [`[A-Z]\d[A-Z] ?\d`],
)

*Course exercises*, worked out:

#table(
  columns: (auto, 1fr),
  table.header[Data][A pattern that works],
  [Social security number `###-##-####`], [`\d{3}-\d{2}-\d{4}`],
  [Phone `555-555-5555` or `555-5555`], [`(\d{3}-)?\d{3}-\d{4}`],
  [Canadian postal code `M5W 1E6` / `m5w 1e6` / `M5W1E6`], [`[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d`],
  [Seneca course code `ABC123SSA` (3 letters, 3 digits, optional section)], [`[A-Za-z]{3}\d{3}([A-Za-z]{3})?`],
  [Username: letters, digits, `_` or `-`, 8–16 long], [`[A-Za-z0-9_\-]{8,16}`],
  [Price `$1.50`, `1.50` or `1`], [`\$?\d+(\.\d{2})?`],
  [IP address `127.0.0.1` (simple version)], [`\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}`],
)

#callout("Good to know", c-tip)[
  Modern browsers compile `pattern` in a strict regex mode, so a `-` inside `[...]` must be escaped as `\-` (as in the username pattern), unless it's part of a range like `a-z`. If a pattern is invalid, the browser silently ignores it, and everything passes.
]

== `placeholder` and `title`: tell the user the rule

```html
<label for="address-list">Email Address List</label>
<input id="address-list" type="email" multiple
       placeholder="name1@example.com, name2@example.com, ..."
       title="List of email addresses, separated by commas" />
```

Together with the `<label>`, the *placeholder* shows the expected format inside the box, and the *`title`* appears as a tooltip on hover. For a field with a `pattern`, the browser also adds the `title` text to its error message, so write the rule there: `title="Format: A1A 1A1"`.

== `disabled`: switch off controls that don't apply

```html
<input type="checkbox" name="return-flight" /> Return flight
<input type="date" name="date2" disabled />
```

A `disabled` control can't be used, isn't validated, and *isn't submitted*. Use it for options that depend on another choice (a return date for a one-way flight), so the data isn't polluted with values that don't apply. JavaScript can turn it back on: `date2.disabled = false`.

#selftest[
  #q[Write a required textbox named `user` that must be 8–16 letters or digits.][`<input type="text" name="user" required pattern="[A-Za-z0-9]{8,16}" />`]
  #q[Does `pattern="\d{3}"` accept `12345`? Why or why not?][No. The pattern must match the *whole* value, so it accepts exactly three digits.]
  #q[Write a pattern for a Canadian postal code with or without the middle space.][`[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d`]
  #q[How do you make a `<select>` fail `required` until the user picks a real option?][Make the first option a placeholder with an empty value: `<option value="">-- choose --</option>`, and put `required` on the `<select>`.]
  #q[What does `title` add to a field with a `pattern`?][A tooltip on hover, and the browser includes the title text in its error message, so it should describe the expected format.]
  #q[Why might a form disable a field instead of removing it?][It shows the option but stops it being used or sent while it doesn't apply (e.g. a return date for a one-way flight). JavaScript can enable it later.]
]

= Styling valid and invalid fields

The browser applies these pseudo-classes automatically, so CSS can show the validation state live:

```css
input:required { border-left: 4px solid navy; }   /* has the required attribute */
input:optional { border-left: 4px solid #ccc; }   /* doesn't */
input:valid    { border-color: green; }            /* meets every rule */
input:invalid  { border-color: red; }              /* breaks at least one rule */
input:in-range { background: #efe; }               /* number inside min–max */
input:out-of-range { background: #fdd; }           /* number outside min–max */
```

#trap[
  An empty `required` field is `:invalid` *as soon as the page loads*, before the user has typed anything, so the form can start out covered in red. JavaScript can add a class after the first submit attempt (e.g. `form.classList.add("tried")` with the CSS `.tried input:invalid`). There's also the newer `:user-invalid` (good to know).
]

#selftest[
  #q[Which pseudo-classes match (a) a field with the `required` attribute, (b) a value that breaks a rule, (c) a number above its `max`?][(a) `:required` (b) `:invalid` (c) `:out-of-range` (and also `:invalid`)]
  #q[Write CSS: invalid email inputs get a red background.][`input[type="email"]:invalid { background-color: red; }`]
]

= Why add JavaScript?

Everything so far is a *static* check: fixed in the HTML. *JavaScript adds dynamic checks* that run at runtime, so you can:

- write *custom and complex rules* that HTML can't express: the two passwords match, the end date is after the start date, *at least one* checkbox is ticked, a list holds 2 to 4 numbers;
- *check fields together as a group* (do they make sense together?);
- check that a value is *real*, not just well-formatted (e.g. does this user id exist?);
- show *more meaningful, context-aware error messages*, show and hide them depending on where the user is, and place them *anywhere in the page* rather than only in labels, placeholders or tooltips.

#selftest[
  #q[What's the difference between a static and a dynamic validation check?][A static check is fixed in the HTML (`type`, `required`, `pattern`, `min`). A dynamic check is JavaScript that runs at runtime, so it can use custom logic, compare fields, and change its messages.]
  #q[Give two rules that need JavaScript because HTML attributes can't express them.][Any two: the password and confirm-password fields match; at least one checkbox is ticked; the end date is after the start date; a list contains 2–4 numbers; a total doesn't exceed a limit.]
]

= Reading form fields in JavaScript

Every example in this section uses this form:

```html
<form id="info-form" name="info" action="/i">
  <input id="first-name" name="fname" type="text" />
  <input id="number-list" name="number-list" type="text" />
  <textarea id="text" name="text"></textarea>

  <input type="radio" name="colour" id="colour-red" value="red" checked /> Red
  <input type="radio" name="colour" id="colour-green" value="green" /> Green
  <input type="radio" name="colour" id="colour-blue" value="blue" /> Blue

  <input type="checkbox" name="agree" id="agree" /> I agree

  <select id="food" name="food">
    <option value="pizza">Pizza</option>
    <option value="tacos">Tacos</option>
  </select>
</form>
```

== Getting the form

```js
const form = document.getElementById("info-form")   // 1. by id
const form = document.querySelector("#info-form")   // 2. CSS selector
const form = document.forms["info-form"]            // 3. document.forms, by id or name
const form = document.querySelector('[name="info"]') // 4. attribute selector, by name
```

== Getting a field and its value

Once you have the form, *each control is a property named after its `name`*:

```js
const fname = form.fname.value                // dot notation
const list = form["number-list"].value        // bracket notation: needed when the name has a "-"
const fname2 = document.querySelector("#first-name").value       // or straight from the page
const fname3 = document.querySelector('[name="fname"]').value
const clean = form.fname.value.trim()         // trim() removes spaces at both ends
```

#trap[
  `form.number-list` is read as `form.number` *minus* `list`. A name with a hyphen needs brackets: `form["number-list"]`. And `.value` is *always a string*, even for `type="number"`: convert it with `parseInt` or `parseFloat` before comparing it as a number.
]

== Special cases

#table(
  columns: (auto, 1fr),
  table.header[Control][How to read it],
  [`<textarea>`], [`.value`, like a textbox],
  [*Single checkbox*], [`.checked` is `true` or `false`. (Its `.value` is just `"on"` unless you set one.)],
  [*Radio group*], [All radios share one `name`. Loop over them; the one with `.checked === true` holds the chosen `.value`.],
  [*Checkbox group*], [Loop over them; collect `.value` from every one with `.checked === true`.],
  [`<select>` (single)], [`.value` is the chosen option's value. `.selectedIndex` is its position (`-1` = nothing chosen); `.options[n]` is the option at index `n`.],
  [`<select multiple>`], [Loop over `.options` and check each `.selected`, or use `.selectedOptions`.],
)

```js
// Radio group: form.colour is a list of the three radio buttons
let colour
const colourChoices = Array.from(form.colour)   // convert the list to a real array
colourChoices.forEach(function (option) {
  if (option.checked) {
    colour = option.value
  }
})
// Shorter, with a selector:  document.querySelector('input[name="colour"]:checked').value

// Single checkbox: true or false
const agreed = document.querySelector("#agree").checked

// Select: value, or the index of the chosen option
const food = form.food.value
if (form.food.selectedIndex === -1) {
  // nothing is selected
}

// Select that allows several choices
const foods = []
Array.from(form.food.options).forEach(function (option) {
  if (option.selected) {
    foods.push(option.value)
  }
})
```

#selftest[
  #q[Write three different ways to get a reference to `<form id="order" name="ord">`.][`document.getElementById("order")`, `document.querySelector("#order")`, `document.forms["order"]` (or `document.forms["ord"]`, or `document.querySelector('[name="ord"]')`).]
  #q[A field is `<input name="post-code">`. Why does `form.post-code.value` fail? Fix it.][The hyphen is read as subtraction. Use bracket notation: `form["post-code"].value`.]
  #q[How do you know whether a single checkbox `#agree` is ticked?][`document.querySelector("#agree").checked` is `true` or `false`.]
  #q[Write code that stores the chosen value of the radio group named `size` in a variable.][`let size` then `Array.from(form.size).forEach(function (r) { if (r.checked) { size = r.value } })`, or `const size = document.querySelector('input[name="size"]:checked').value`.]
  #q[What does `selectedIndex` equal when no option is chosen?][`-1`.]
]

= The `submit` event: stop bad data being sent

The form fires a *`submit` event* when the user tries to submit it: clicking a submit button, or pressing Enter in a field. The browser runs the HTML5 checks *first*; only if they pass does the `submit` event fire. Your JavaScript then decides: *let it through, or cancel it.*

#flow(color: c-val)[User clicks Submit][HTML5 checks pass?][`submit` event: your code][valid → sent · invalid → cancelled]

== Two ways to handle it

```js
const infoForm = document.getElementById("info-form")

// 1. The onsubmit property: return true (send) or false (cancel)
infoForm.onsubmit = function () {
  if (isValid()) {
    return true      // the browser sends the form
  }
  return false       // the browser cancels: nothing is sent
}

// 2. addEventListener (modern): call event.preventDefault() to cancel
infoForm.addEventListener("submit", function (event) {
  if (!isValid()) {
    event.preventDefault()   // cancel the submission
  }
})
```

#remember[
  *Stopping a submission:* with `form.onsubmit = function () { … }`, *return `false`*. With `addEventListener("submit", …)`, *call `event.preventDefault()`*. `return false` does *nothing* inside an `addEventListener` handler: that's the classic bug.
]

#trap[
  Listen for `submit` on the *`<form>`*, not `click` on the button. Pressing Enter in a textbox also submits the form, but it never clicks the button, so a click handler would miss it.
]

The *`reset` event* fires when a reset button is clicked: `form.onreset = function () { … }` or `form.addEventListener("reset", …)`, for extra clean-up such as hiding old error messages.

== Showing and hiding error messages

Put an empty message element in the page, hidden with a class, and toggle the class:

```html
<div id="error-msg" class="error hidden"></div>
```

```css
.error { color: darkred; background: #fde8e8; padding: 0.5em; }
.hidden { display: none; }
```

```js
function showErrorMessage(msg) {
  const errMessage = document.querySelector("#error-msg")
  errMessage.classList.remove("hidden")   // show it
  errMessage.innerHTML = msg              // set the text
}
function hideErrorMessage() {
  const errMessage = document.querySelector("#error-msg")
  errMessage.classList.add("hidden")      // hide it again
}
```

#callout("Good to know", c-tip)[
  You can also put your message into the browser's own error bubble: `field.setCustomValidity("Passwords must match")` makes the field invalid with that message, and `field.setCustomValidity("")` makes it valid again. `form.checkValidity()` returns `true` or `false` for the whole form.
]

#selftest[
  #q[When does a form's `submit` event fire, and what has already happened before it?][When the user clicks a submit button or presses Enter in a field. The browser's HTML5 validation has already run and passed; otherwise the event doesn't fire.]
  #q[Write the line that cancels a submission (a) in an `onsubmit` function, (b) in an `addEventListener("submit", …)` handler.][(a) `return false` (b) `event.preventDefault()` (the handler needs the `event` parameter).]
  #q[Why listen for `submit` on the form rather than `click` on the Submit button?][Pressing Enter in a field also submits the form without clicking the button, so the click handler would be skipped.]
  #q[Write the two lines that show `#err` (hidden with a `hidden` class) containing the text "Name is required".][`document.querySelector("#err").classList.remove("hidden")` and `document.querySelector("#err").innerHTML = "Name is required"`]
]

= Worked example: a list of 2 to 4 numbers

The course's example lets the user type a list of numbers in any style (`1 2 3`, `1,2,3`, `1, 2,3`) and only accepts 2 to 4 numbers.

```html
<div id="error-msg" class="error hidden"></div>
<form id="info-form" name="info" action="/i">
  <label for="number-list">Number list</label>
  <input id="number-list" name="list" type="text" />
</form>
```

```js
const infoForm = document.getElementById("info-form")

infoForm.onsubmit = function () {
  if (validateNumberList()) {
    hideErrorMessage()        // valid: hide any old message...
    return true               // ...and let the form be sent
  }
  showErrorMessage("Number list is invalid: expected 2 to 4 numbers in a list.")
  return false                // invalid: block the submission
}

function getNumberList() {
  let list = document.querySelector("#number-list").value
  list = list.trim()                 // remove spaces at both ends
  return list.split(/[ ,]+/)         // split on any run of spaces and/or commas
}

function validateNumberList() {
  const list = getNumberList()
  if (!(list.length >= 2 && list.length <= 4)) {
    return false                     // wrong number of items
  }
  function isNumber(n) {
    return !isNaN(n)                 // isNaN("abc") is true, isNaN("12") is false
  }
  return list.every(isNumber)        // true only if EVERY item is a number
}
```

#table(
  columns: (auto, 1fr),
  table.header[Piece][What it does],
  [`.split(/[ ,]+/)`], [Splits the string wherever there are one or more spaces or commas: `"1, 2 ,3"` → `["1", "2", "3"]`],
  [`!isNaN(n)`], [`isNaN` = "is Not a Number". `!isNaN("7")` is `true`; `!isNaN("x")` is `false`],
  [`list.every(isNumber)`], [`true` only if the function returns `true` for *every* item (`.some()` = at least one)],
  [`return true / false`], [From `onsubmit`, this tells the browser to send / not send the form],
)

#selftest[
  #q[What does `"4 , 5,6".split(/[ ,]+/)` return?][`["4", "5", "6"]`]
  #q[What does `["1", "x", "3"].every(n => !isNaN(n))` return, and why?][`false`, because `"x"` is not a number and `every` needs *all* items to pass.]
  #q[In the example, what stops the form being sent when the list is invalid?][The `onsubmit` function returns `false`.]
]

= Worked example: HTML5 + JavaScript together (test style)

_A sign-up form needs: a required username of 8–16 letters or digits; a required email; a password of at least 8 characters, typed twice, and the two must match; an age from 18 to 120; and at least one newsletter topic ticked. Show an error message for each broken rule, and don't send the form unless everything is valid._

*Step 1: let HTML5 do everything it can.*

```html
<form id="signup" action="https://httpbin.org/post" method="post">
  <label for="user">Username</label>
  <input id="user" name="user" required pattern="[A-Za-z0-9]{8,16}"
         title="8 to 16 letters or digits" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />
  <label for="pw">Password</label>
  <input id="pw" name="pw" type="password" required minlength="8" />
  <label for="pw2">Confirm password</label>
  <input id="pw2" name="pw2" type="password" required />
  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="18" max="120" />
  <fieldset>
    <legend>Newsletters</legend>
    <label><input type="checkbox" name="topic" value="news" /> News</label>
    <label><input type="checkbox" name="topic" value="sports" /> Sports</label>
  </fieldset>
  <ul id="errors" class="hidden"></ul>
  <input type="submit" value="Sign up" />
</form>
```

*Step 2: JavaScript for the rules HTML can't express*, with one message per broken rule.

```js
const form = document.querySelector("#signup")

form.addEventListener("submit", function (event) {
  const errors = []

  // Rule 1: the passwords match
  if (form.pw.value !== form.pw2.value) {
    errors.push("The two passwords don't match.")
  }
  // Rule 2: at least one topic is ticked
  let ticked = 0
  Array.from(form.topic).forEach(function (box) {
    if (box.checked) {
      ticked++
    }
  })
  if (ticked === 0) {
    errors.push("Choose at least one newsletter.")
  }

  const list = document.querySelector("#errors")
  if (errors.length > 0) {
    event.preventDefault()                // invalid: do NOT send
    list.innerHTML = ""
    for (const msg of errors) {
      list.innerHTML += `<li>${msg}</li>`
    }
    list.classList.remove("hidden")
  } else {
    list.classList.add("hidden")          // valid: the browser sends the form
  }
})
```

#tip[
  Structure every validation answer the same way: *get the form → listen for `submit` → read each value (trim, convert) → one `if` per rule, each with its own message → if any rule failed, show the messages and cancel; otherwise hide them and let the form go.*
]

#selftest[
  #q[In the example, which rules does HTML5 handle and which need JavaScript?][HTML5: required fields, the username pattern, email format, password length (`minlength`), and the age range. JavaScript: the passwords match, and at least one checkbox is ticked.]
  #q[What would happen if the handler used `return false` instead of `event.preventDefault()`?][The form would still be sent: `return false` doesn't cancel an `addEventListener` handler.]
  #q[Write a submit handler (`onsubmit` style) for `#order` that blocks the form and shows "Quantity must be 1 to 10" in `#msg` when `#qty` isn't a whole number from 1 to 10.][`document.querySelector("#order").onsubmit = function () { const q = parseInt(document.querySelector("#qty").value); if (isNaN(q) || q < 1 || q > 10) { document.querySelector("#msg").innerText = "Quantity must be 1 to 10"; return false } return true }`]
]

#summary[
  #table(
    columns: (auto, 1fr),
    table.header[Concept][Remember],
    [Client vs server], [Client-side: in the browser, before sending. The server *must* re-validate. Client-side saves bandwidth and server load, and gives immediate, contextual feedback.],
    [Free validation by type], [`email` (format), `url` (needs a scheme), `number`/`range` (`min`/`max`/`step`), `color` (`#rrggbb`), dates (picker + `min`/`max`). *`tel`: none.*],
    [Attributes], [`required` (boolean), `min`, `max`, `step`, `maxlength`, `minlength`, `pattern` (regex, must match the *whole* value), `placeholder` + `title` (hint, tooltip, error text), `disabled` (not validated, not sent).],
    [Regex], [`[a-z]` set · `\d` digit · `{3}` / `{8,16}` count · `?` optional · `+` one or more · `\.` literal dot · `(a|b)` or.],
    [CSS states], [`:valid :invalid :required :optional :in-range :out-of-range`],
    [Static vs dynamic], [HTML attributes = static. JavaScript = dynamic: custom rules, fields checked together, messages anywhere.],
    [Get the form], [`getElementById`, `querySelector("#id")`, `document.forms["id"]`, `querySelector('[name="x"]')`],
    [Get a value], [`form.fname.value`, `form["hyphen-name"].value`, `.trim()`. *Always a string.*],
    [Special cases], [Checkbox: `.checked`. Radio/checkbox group: loop, test `.checked`, take `.value`. Select: `.value`, `.selectedIndex` (`-1` = none), `.options[n]`, `.selected`.],
    [submit event], [Fires after HTML5 checks pass. `form.onsubmit = function () { return false }` *or* `addEventListener("submit", e => e.preventDefault())`. Listen on the *form*.],
    [Error messages], [Hidden element + `classList.remove("hidden")` / `add("hidden")` + `innerHTML` / `innerText`.],
    [Number list], [`trim()` → `split(/[ ,]+/)` → check `length` → `every(n => !isNaN(n))`],
  )
]
