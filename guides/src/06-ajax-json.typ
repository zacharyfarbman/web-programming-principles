#import "template.typ": *

#let c-ajax = wada-lincoln
#let tl(s) = raw(s, lang: "js")

#show: guide.with(
  title: "AJAX & JSON",
  subtitle: "Dynamic web pages: XMLHttpRequest, asynchronous code, JSON and XML, building the DOM from data, CORS, and what comes next",
  accent: c-ajax,
  intro: callout("What the test asks for", c-key)[
    *Show correct code for a front-end app (a dynamic web page)* using *AJAX, JSON, the DOM and the XHR (`XMLHttpRequest`) object*, with *event handlers for loading the page, loading the data, and processing errors*. Plus the terms: AJAX, asynchronous, web service, JSON vs XML, serialize, CORS, same-origin policy. Section 10 puts the whole pattern together in test format.
  ],
)

= What AJAX is

*AJAX* = *Asynchronous JavaScript and XML*. The term was coined in *2005 by Jesse James Garrett*. It means *making requests to a server in the background and using the reply to update part of the page, without reloading the whole page.*

#table(
  columns: (1fr, 1fr),
  table.header[Before AJAX][With AJAX],
  [The server builds and sends every page. Any change means a *full request/response round trip* and the *whole page reloads*.], [JavaScript asks the server for *just the data* in the background, then updates *part* of the page through the DOM. The user keeps working meanwhile.],
)

Think of Gmail opening another folder, or Google Maps moving to another city: the page never reloads. AJAX is the foundation of *front-end apps* and *Single-Page Applications (SPAs)*.

AJAX isn't one technology but a *group* of them working together: *HTML* (and XHTML), *CSS*, *JavaScript*, *the DOM*, *XML*, *JSON*, and the *XMLHttpRequest* (XHR) web API.

#selftest[
  #q[What does AJAX stand for, and who named it, when?][Asynchronous JavaScript and XML. Jesse James Garrett, 2005.]
  #q[In one sentence, what does AJAX let a page do?][Request data from a server in the background and update part of the page with it, without reloading the whole page.]
  #q[List five technologies that make up AJAX.][Any five: HTML/XHTML, CSS, JavaScript, the DOM, XML, JSON, XMLHttpRequest.]
]

= Asynchronous code and web services

== Asynchronous = doesn't wait

The *A* in AJAX. An XHR request runs *in the background, without blocking the browser's main (UI) thread*. Your code sends the request and *carries on immediately*. The user can keep scrolling, typing and clicking. When the reply arrives (later), the browser calls the *event handler function you set up beforehand*.

```js
console.log("1: before the request")
const xhr = new XMLHttpRequest()
xhr.onload = function () {
  console.log("3: the data arrived")   // runs LATER, when the reply comes back
}
xhr.open("GET", "https://example.com/data")
xhr.send()
console.log("2: after send()")          // runs straight away, before the reply
```

```txt
1: before the request
2: after send()
3: the data arrived
```

#key[
  Code *after* `send()` runs *before* the data arrives. So *everything that uses the data must go inside the `onload` handler* (or in a function called from it).
]

== Web services (APIs)

A *web service* (web API) is a program on a web server that *other programs* can send requests to and get *data* back from, rather than web pages. It's how one source of data can be shared by many apps that each use it differently. Examples in the course:

#table(
  columns: (auto, 1fr),
  table.header[Service][What it returns],
  [`https://blockchain.info/q/24hrprice`], [The Bitcoin price in USD, as plain text: `4200.82`],
  [`https://dog.ceo/api/breeds/list/all`], [JSON: every dog breed and its sub-breeds],
  [`https://dog.ceo/api/breed/hound/images/random/3`], [JSON: 3 random image URLs of hounds],
  [`https://jsonplaceholder.typicode.com/users`], [JSON: an array of 10 fake users (for practice)],
)

== What a response looks like

An HTTP response is a *status line*, *headers*, a *blank line*, then the *body* (the data):

```txt
HTTP/2 200
date: Sun, 02 Dec 2018 22:48:35 GMT
content-type: text/plain; charset=utf-8

4200.82
```

`200` is the *status code*: `200` OK, `404` Not Found, `500` Server Error. `content-type` says what kind of data the body holds (`text/plain`, `application/json`, `text/html`).

#selftest[
  #q[What does "asynchronous" mean for an XHR request?][It runs in the background without blocking the page; the code carries on, and a handler runs later when the reply arrives.]
  #q[A `console.log("done")` is written right after `xhr.send()`. Does it run before or after the data arrives?][Before. Code after `send()` runs immediately; the data is only available in `onload`.]
  #q[What is a web service?][A program on a web server that other programs request *data* from (rather than web pages), so many apps can share the same data.]
  #q[Name the four parts of an HTTP response.][The status line (e.g. `200`), headers (e.g. `content-type`), a blank line, and the body (the data).]
]

= `XMLHttpRequest`: the five steps

*XHR* (`XMLHttpRequest`) is the browser object that sends HTTP requests from JavaScript and receives the responses (as text, JSON, XML, HTML or binary). It started at *Microsoft in Internet Explorer 5 (1999)*. Despite the name, it's used for any data, mostly JSON.

```js
// 1. Create a new XMLHttpRequest object
const xhr = new XMLHttpRequest()

// 2. Set an event handler for "load": it runs when the data arrives
xhr.onload = function () {
  // 3. The data is in responseText (always a string)
  const data = this.responseText
  console.log("data arrived", data)
}

// 4. Open a GET request to the URL
xhr.open("GET", "https://example.com/data")

// 5. Send it, and wait (asynchronously) for the reply
xhr.send()
```

#remember[
  *new → onload → (responseText inside it) → open → send.* Set the handlers *before* `send()`.
]

== The important properties and handlers

#table(
  columns: (auto, 1fr),
  table.header[Member][Meaning],
  [`xhr.open(method, url)`], [Sets up the request: `"GET"` to fetch data, `"POST"` to send data.],
  [`xhr.send()`], [Sends it. Returns immediately (asynchronous).],
  [`xhr.onload`], [Runs when a response arrives.],
  [`xhr.onerror`], [Runs when the request *fails at the network level*: offline, server unreachable, or *blocked by CORS*.],
  [`this.responseText` / `xhr.responseText`], [The body of the response, as a *string*.],
  [`this.status`], [The HTTP status code: `200`, `404`, `500`…],
  [`xhr.readyState`], [`0`–`4`; `4` means done. Older code uses `onreadystatechange` and checks `readyState === 4`.],
)

#trap[
  *A `404` is not an error to XHR*: the server did reply, so `onload` runs, not `onerror`. Check the status inside `onload`:
  ```js
  xhr.onload = function () {
    if (this.status === 200) { /* use the data */ }
    else { showError(`Server replied ${this.status}`) }
  }
  ```
]

#trap[
  Inside `xhr.onload = function () { … }`, `this` is the `xhr` object, so `this.responseText` works. Inside an *arrow function* `() => { … }`, `this` is *not* the xhr. With arrows, write `xhr.responseText`.
]

#selftest[
  #q[Write the five steps of an XHR GET request to `https://api.example.com/info` that logs the reply.][`const xhr = new XMLHttpRequest()`, `xhr.onload = function () { console.log(this.responseText) }`, `xhr.open("GET", "https://api.example.com/info")`, `xhr.send()`]
  #q[What type is `responseText`, even when the server sends JSON?][A string. Use `JSON.parse()` to turn JSON into an object.]
  #q[The URL is wrong and the server replies `404`. Does `onload` or `onerror` run?][`onload` (the server did reply). `onerror` is only for network-level failures such as being offline or CORS.]
  #q[Where did XHR come from?][Microsoft, in Internet Explorer 5 (1999).]
]

= Example 1: a live Bitcoin price

The page shows the current Bitcoin value, loads it as soon as the page finishes loading, and *re-requests it every minute* (*polling*).

```html
<p>Current Bitcoin value: <span id="bitcoin-value"></span></p>
```

```js
function updateBitcoinValue(newValue) {
  const span = document.querySelector("#bitcoin-value")
  span.innerHTML = newValue                        // update the page
  const oneMinute = 60 * 1000
  setTimeout(getCurrentValue, oneMinute)           // ask again in one minute
}

function getCurrentValue() {
  const xhr = new XMLHttpRequest()
  const url = "https://blockchain.info/q/24hrprice?cors=true"

  // Success: format the raw text, then update the DOM
  xhr.onload = function () {
    const response = this.responseText            // e.g. "4200.82"
    const currentValue = `${response} (USD)`
    updateBitcoinValue(currentValue)
  }
  // Failure: show an error message in the page instead
  xhr.onerror = function (e) {
    updateBitcoinValue("unknown (error, unable to get current value)")
  }

  xhr.open("GET", url)
  xhr.send()
}

// Start once the page has finished loading
window.onload = function () {
  getCurrentValue()
}
// Modern equivalent:  window.addEventListener("load", getCurrentValue)
```

#table(
  columns: (auto, 1fr),
  table.header[Handler][When it runs],
  [`window.onload`], [*Loading the page*: once the page and its resources have finished loading],
  [`xhr.onload`], [*Loading the data*: the server's reply has arrived],
  [`xhr.onerror`], [*Processing errors*: the request failed],
  [`setTimeout(fn, ms)`], [Once, after `ms` milliseconds (here: the next poll)],
)

#trap[
  Pass the function *without* `()`: `setTimeout(getCurrentValue, 60000)` and `window.onload = init`. Writing `getCurrentValue()` *calls it right now* and passes its return value (`undefined`) instead.
]

#selftest[
  #q[Name the three event handlers the Bitcoin page uses and say what each one handles.][`window.onload`: the page finished loading (start the first request). `xhr.onload`: the data arrived (update the page). `xhr.onerror`: the request failed (show an error).]
  #q[How does the page keep the value up to date?][After every update it calls `setTimeout(getCurrentValue, 60 * 1000)`, which requests the value again a minute later (polling).]
  #q[Write the modern `addEventListener` version of `window.onload = function () { getCurrentValue() }`.][`window.addEventListener("load", getCurrentValue)` (or with an arrow function that calls it).]
]

= Data formats: JSON and XML

One number is easy, but real data has text, numbers, lists and nested structure. To send it, we *serialize* it: turn arrays and objects into a *string* that can travel over the network. The two most popular formats are *JSON* and *XML*.

Here's the same grocery data in each format.

```html
<!-- XML: a markup language like HTML, but you invent your own tags -->
<products>
  <product>
    <name>Apple</name>
    <price currency="CAD">1.29</price>
    <aisle>3</aisle>
  </product>
  <product>
    <name>Carrots</name>
    <price currency="CAD">0.46</price>
    <aisle>2</aisle>
  </product>
</products>
```

```js
// JSON: JavaScript Object Notation
[
  { "name": "Apple",   "price": { "currency": "CAD", "value": 1.29 }, "aisle": 3 },
  { "name": "Carrots", "price": { "currency": "CAD", "value": 0.46 }, "aisle": 2 }
]
```

*XML* (eXtensible Markup Language) is a markup language like HTML, but you make up your own tags and structure (an XML Schema can define them). HTML is like one particular kind of XML; XHTML was the attempt to make HTML strict XML. Much of the web used to exchange XML, but *most of it has standardized on JSON*.

== JSON vs a JavaScript object literal

If you know object literals, you already know 95% of JSON. JSON is a *stricter subset*:

#table(
  columns: (auto, 1fr, 1fr),
  table.header[][JavaScript object literal][JSON],
  [Keys], [`name: "Apple"` (quotes optional)], [*Must be double-quoted*: `"name": "Apple"`],
  [Strings], [`'single'`, `"double"` or `` `back` ``], [*Double quotes only*],
  [Comments], [Allowed], [*Not allowed*],
  [Functions], [Allowed], [*Not allowed*: data only],
  [Trailing comma], [Allowed], [Not allowed (good to know)],
  [Values allowed], [Anything], [string, number, object, array, `true`/`false`, `null`],
)

#remember[
  *JSON value types:* string · number · object · array · boolean (`true`/`false`) · `null`. *No* functions, `undefined`, `NaN`, `Infinity` or dates. Dates travel as strings (`"2026-04-17T18:25:43.511Z"`).
]

#compare(
  ```js
  { name: 'Apple', price: 1.29, }   // unquoted key, single quotes, trailing comma
  { "items": [1, 2, 3] } // comment
  ```,
  ```js
  { "name": "Apple", "price": 1.29 }
  { "items": [1, 2, 3] }
  ```,
  wrong-label: "✗ Not valid JSON",
  right-label: "✓ Valid JSON",
)

#selftest[
  #q[What does it mean to serialize data?][To turn a data structure (arrays, objects) into a string so it can be stored or sent over the network.]
  #q[Give three differences between JSON and a JavaScript object literal.][Any three: JSON keys must be double-quoted; strings use double quotes only; no comments; no functions (data only); no trailing commas; no `undefined`/`NaN`.]
  #q[List the six kinds of value JSON allows.][String, number, object, array, boolean (`true`/`false`), `null`.]
  #q[How is XML similar to HTML, and how is it different?][Both are markup languages with tags and attributes. In XML you create your own tags and structure; HTML's tags are fixed.]
]

= `JSON.stringify()` and `JSON.parse()`

`JSON` is a built-in JavaScript object with two methods:

```js
const products = [
  { name: "Apple", price: { currency: "CAD", value: 1.29 }, aisle: 3 },
]

// Object → JSON string (serialize)
const json = JSON.stringify(products)
// '[{"name":"Apple","price":{"currency":"CAD","value":1.29},"aisle":3}]'

// JSON string → object (deserialize / parse)
const back = JSON.parse(json)
console.log(back[0].price.value)     // 1.29
```

#table(
  columns: (auto, 1fr),
  table.header[Method][Direction],
  [`JSON.stringify(value)`], [JavaScript value → JSON *string* (to send or store)],
  [`JSON.parse(text)`], [JSON *string* → JavaScript value (to use the data)],
)

What `stringify` does with values JSON can't hold: in an object, `undefined` and functions are *left out*; `NaN` and `Infinity` become `null`. `JSON.stringify({ a: 1, b: undefined, c: NaN })` gives `'{"a":1,"c":null}'`.

`JSON.parse` *throws an error* if the text isn't valid JSON (a server error page, an empty reply), which would stop your handler. Wrap it in *`try…catch`*:

```js
xhr.onload = function () {
  try {
    const data = JSON.parse(this.responseText)
    showData(data)
  } catch (e) {
    showError("Unable to read the data from the server")
  }
}
```

#selftest[
  #q[Which method turns `{ a: 1 }` into text, and what's the result?][`JSON.stringify({ a: 1 })` gives `'{"a":1}'`.]
  #q[`const s = '{"n": 5}'`. Write code that logs `6` using the data in `s`.][`console.log(JSON.parse(s).n + 1)`]
  #q[Why wrap `JSON.parse` in `try…catch`?][It throws an error when the text isn't valid JSON (e.g. an error page or empty reply). `catch` lets you show an error message instead of the code crashing.]
  #q[What is `typeof JSON.parse("[1,2]")`, and what is `typeof this.responseText`?][`"object"` (an array is an object), and `"string"`.]
]

= Building the page from data (the DOM)

Data that arrives at runtime needs elements made at runtime. Two ways:

```js
// 1. createElement + appendChild (the course's approach for AJAX)
function createBreedOption(name) {
  const option = document.createElement("option")  // <option></option>
  option.value = name                               // <option value="beagle">
  option.innerHTML = name                           // <option value="beagle">beagle</option>
  return option
}
select.appendChild(createBreedOption("beagle"))     // put it inside the <select>

// 2. Build an HTML string and assign it (from the JavaScript guide)
list.innerHTML += `<li>${user.name}</li>`
```

#table(
  columns: (auto, 1fr),
  table.header[DOM tool][Does],
  [`document.createElement("img")`], [Makes a new element (not on the page yet)],
  [`el.src = url`, `el.value = …`, `el.alt = …`, `el.className = …`], [Sets its properties (attributes)],
  [`el.innerHTML` / `el.innerText`], [Sets its content],
  [`parent.appendChild(el)`], [Adds it as the last child of `parent`, so it appears on the page],
  [`container.innerHTML = ""`], [Removes everything inside `container` (clear old results first)],
)

#selftest[
  #q[Write code that creates an `<img>` showing `dog.jpg` and adds it to `#gallery`.][`const img = document.createElement("img")`, `img.src = "dog.jpg"`, `document.querySelector("#gallery").appendChild(img)`]
  #q[Why clear the container with `innerHTML = ""` before adding new results?][So the new results replace the old ones instead of being added after them.]
]

= Example 2: the Dog API app

The goal:
+ A simple page with a `<form>`.
+ When the page loads, use AJAX to fill a `<select>` with *every dog breed*.
+ The user chooses how many images to see (1–100).
+ Clicking a button requests that many image URLs for the chosen breed.
+ Create an `<img>` for each URL.

== The form: no options yet

```html
<form id="dogs-form" action="#">
  <select id="breeds" name="breeds"></select>
  <input type="number" id="image-count" min="1" max="100" value="5" />
  <input type="button" id="btn-load" value="Show me dogs!" />
</form>
<div id="images-container"></div>
```

The `<select>` is empty: its options come from the server. `action="#"` because the form is handled in the browser. The button is `type="button"` so it doesn't submit.

== Step 1: load the breeds when the page loads

The reply from `https://dog.ceo/api/breeds/list/all` is JSON text like:

```js
{"status":"success","message":{"affenpinscher":[],"african":[],"airedale":[],"akita":[]}}
```

It has a `status`, and a `message` *object* whose *keys are the breed names* (each value is an array of sub-breeds). `Object.keys()` turns the keys into an array:

```js
window.onload = function () {
  loadDogBreeds()
}

function loadDogBreeds() {
  const url = "https://dog.ceo/api/breeds/list/all"
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    const response = JSON.parse(this.responseText)
    const breedList = Object.keys(response.message)   // ["affenpinscher", "african", ...]
    updateBreedList(breedList)
  }
  xhr.open("GET", url)
  xhr.send()
}

function updateBreedList(breedList) {
  const select = document.querySelector("#breeds")
  breedList.forEach(function (breed) {
    const option = document.createElement("option")
    option.value = breed
    option.innerHTML = breed
    select.appendChild(option)
  })
}
```

#trap[
  The breeds are the *keys* of `response.message`, not of `response` (whose keys are just `status` and `message`). Always look at the *shape* of the JSON first, then write the path to the part you need.
]

== Step 2: load images when the button is clicked

```js
const btnLoad = document.querySelector("#btn-load")
btnLoad.onclick = function (e) {
  const breed = document.querySelector("#breeds").value
  loadBreedImages(breed)
}

function loadBreedImages(breed) {
  const imageCount = document.querySelector("#image-count").value
  const url = `https://dog.ceo/api/breed/${breed}/images/random/${imageCount}`
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    try {
      const response = JSON.parse(this.responseText)
      updateBreedImages(response.message)        // message is already an array of URLs
    } catch (e) {
      showError("Unable to load dog images")
    }
  }
  xhr.open("GET", url)
  xhr.send()
}
```

The reply this time: `{ "status": "success", "message": ["https://images.dog.ceo/...1003.jpg", "...1007.jpg"] }`. Here `message` is already an *array of URLs*.

== Step 3: create an `<img>` for every URL

```js
function updateBreedImages(breedImageList) {
  const imagesContainer = document.querySelector("#images-container")
  imagesContainer.innerHTML = ""                 // clear the old images
  breedImageList.forEach(function (url) {
    const img = document.createElement("img")
    img.src = url
    imagesContainer.appendChild(img)
  })
}
```

#key[
  With about 20 lines of AJAX code, one page can show any of 120 breeds × 150 images. Writing those `<img>` tags by hand would take *18,000* of them. *The page is generated from live data.*
]

#selftest[
  #q[In the Dog app, what triggers each of the two requests?][The breed list: the page loading (`window.onload`). The images: the user clicking the button (`btnLoad.onclick`).]
  #q[The breed-list reply is `{"status":"success","message":{"beagle":[],"boxer":[]}}`. Write the line that gets `["beagle", "boxer"]` from the parsed object `response`.][`Object.keys(response.message)`]
  #q[Write the URL for 4 random images of `boxer` using variables `breed` and `count`.][#tl("`https://dog.ceo/api/breed/${breed}/images/random/${count}`")]
  #q[Why is the button `type="button"` and the form `action="#"`?][The page is handled entirely by JavaScript in the browser. A submit button would submit the form and reload the page, losing the results.]
]

= Example 3: a list of users (JSONPlaceholder)

JSONPlaceholder is a free practice API. `GET https://jsonplaceholder.typicode.com/users` returns an *array of user objects*; `…/users/3` returns *one* user object:

```js
[
  { "id": 1, "name": "Leanne Graham", "username": "Bret", "email": "Sincere@april.biz",
    "address": { "street": "Kulas Light", "city": "Gwenborough" },
    "phone": "1-770-736-8031 x56442", "company": { "name": "Romaguera-Crona" } },
  ...
]
```

A user list page: load the users when the page loads, build a table row per user, and handle errors.

```html
<table>
  <thead><tr><th>Name</th><th>Email</th><th>City</th></tr></thead>
  <tbody id="users"></tbody>
</table>
<p id="status">Loading users...</p>
```

```js
window.addEventListener("load", function () {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    if (this.status !== 200) {
      document.querySelector("#status").innerText = `Error: the server replied ${this.status}`
      return
    }
    const users = JSON.parse(this.responseText)          // an array of objects
    const tbody = document.querySelector("#users")
    tbody.innerHTML = ""
    for (const user of users) {                          // array of objects pattern
      const row = document.createElement("tr")
      row.innerHTML = `<td>${user.name}</td><td>${user.email}</td><td>${user.address.city}</td>`
      tbody.appendChild(row)
    }
    document.querySelector("#status").innerText = `${users.length} users loaded`
  }
  xhr.onerror = function () {
    document.querySelector("#status").innerText = "Unable to reach the server."
  }
  xhr.open("GET", "https://jsonplaceholder.typicode.com/users")
  xhr.send()
})
```

#tip[
  Nested data is reached with a *path of dots*: `user.address.city`, `user.company.name`, `response.message`. Write the path by reading the JSON from the outside in.
]

#selftest[
  #q[Each user looks like `{"name": "Ana", "address": {"city": "Toronto"}}`. Write the expression for the user's city.][`user.address.city`]
  #q[Which handler would you use to show "Unable to reach the server" and which to show "the server replied 404"?][`xhr.onerror` for the network failure; `xhr.onload` with a status check (`this.status !== 200`) for the 404.]
]

= Cross-origin requests: same-origin policy and CORS

An *origin* is the combination of *protocol + domain (host) + port*: `https://example.com:443`.

#table(
  columns: (auto, auto),
  table.header[URL compared with `https://myapp.com/page`][Same origin?],
  [`https://myapp.com/api/data`], [Yes: only the path differs],
  [`http://myapp.com/api`], [No: different protocol],
  [`https://api.myapp.com/`], [No: different host],
  [`https://myapp.com:8080/`], [No: different port],
)

- *Same-Origin Policy (SOP)*: for security, browsers keep resources from one origin sandboxed from other origins by default. A page may only load data with XHR from *its own origin* unless the other server allows it.
- *CORS (Cross-Origin Resource Sharing)*: a server *opts in* to cross-origin requests by sending a response header. `Access-Control-Allow-Origin: *` means "any origin may use this data". Bitcoin, the Dog API and JSONPlaceholder all send it, which is why our examples work.
- It's best to load data from the *same origin* as your page when you can.

#trap[
  *If an XHR request to another server "just doesn't work", the problem is almost certainly CORS*: that server doesn't send `Access-Control-Allow-Origin`. You'll see a CORS message in the console, and `onerror` runs.
]

#selftest[
  #q[What three things make up an origin?][Protocol, domain (host), and port.]
  #q[What is the same-origin policy?][A browser security rule: by default a page can only request data from its own origin (same protocol, host and port).]
  #q[What does the header `Access-Control-Allow-Origin: *` mean?][The server allows cross-origin requests from any origin (it enables CORS).]
  #q[Your XHR to another site fails with a console error and `onerror` runs, but the URL works in the address bar. What's the most likely cause?][CORS: that server doesn't allow cross-origin requests (no `Access-Control-Allow-Origin` header).]
]

= Beyond XHR (be aware of these)

#table(
  columns: (auto, 1fr),
  table.header[Technology][What it is],
  [`fetch()`], [The modern API for HTTP requests, built on *Promises* (`.then()` / `.catch()`). More control over requests, responses and the cache. Covered in later courses.],
  [*Server-Sent Events*], [The server *pushes* updates over a *one-way*, long-running connection (server → browser), instead of the page *polling* repeatedly. Handled with an `EventSource` object.],
  [*WebSockets*], [A *two-way* (bi-directional), long-running connection. Both sides can send at any time: chat apps, multiplayer games. `WebSocket` object.],
  [*Front-end frameworks*], [React, Angular, Vue, Ember: build *single-page applications* with a *data-driven* approach, separating the app's data and state from its presentation. All built on HTML, CSS, JS, the DOM, JSON and HTTP requests.],
)

```js
// fetch version of the Bitcoin request (Promises)
fetch("https://blockchain.info/q/24hrprice?cors=true")
  .then(function (response) { return response.text() })   // reading the body is a Promise too
  .then(function (text) { updateBitcoinValue(`${text} (USD)`) })
  .catch(function (err) { updateBitcoinValue("unknown (error, unable to get current value)") })
```

#selftest[
  #q[What's the difference between polling, Server-Sent Events and WebSockets?][Polling: the page re-requests repeatedly (e.g. `setTimeout` every minute). SSE: the server pushes updates over a one-way connection. WebSockets: a two-way connection where both sides can send any time.]
  #q[Which would suit a chat app, and why?][WebSockets, because the browser must both send and receive messages continuously.]
  #q[What does `fetch()` use instead of `onload` / `onerror`?][Promises: `.then()` for the response, `.catch()` for errors.]
]

= Test-style practice: a complete front-end app

#tip[
  The recipe for every AJAX question:
  #flow(color: c-ajax)[HTML: an empty container with an id][`window.onload` (or a click) → load function][XHR: new → onload → onerror → open → send][`JSON.parse` in `try`][loop → `createElement` / `innerHTML` → append]
]

_Problem: A page shows a list of courses from `https://api.example.com/courses`, which returns JSON like `[{"code":"WEB222","title":"Web Programming","seats":12}]`. When the page loads, show one `<li>` per course as "WEB222: Web Programming (12 seats)". Courses with 0 seats get the class `full`. If the request fails, show "Could not load courses" in `#msg`._

```html
<ul id="courses"></ul>
<p id="msg"></p>
```

```js
function showCourses(courses) {
  const list = document.querySelector("#courses")
  list.innerHTML = ""
  for (const c of courses) {
    const li = document.createElement("li")
    li.innerText = `${c.code}: ${c.title} (${c.seats} seats)`
    if (c.seats === 0) {
      li.classList.add("full")
    }
    list.appendChild(li)
  }
}

function showError(text) {
  document.querySelector("#msg").innerText = text
}

function loadCourses() {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    try {
      showCourses(JSON.parse(this.responseText))
    } catch (e) {
      showError("Could not load courses")
    }
  }
  xhr.onerror = function () {
    showError("Could not load courses")
  }
  xhr.open("GET", "https://api.example.com/courses")
  xhr.send()
}

window.onload = loadCourses      // no () : pass the function itself
```

#selftest[
  #q[In the courses app, list the event handlers and what each one is for.][`window.onload`: page loaded → start loading the data. `xhr.onload`: data arrived → parse and build the list. `xhr.onerror`: the request failed → show the error message. (`catch` handles invalid JSON.)]
  #q[Change the app so the courses load when `#btnLoad` is clicked instead of on page load.][Replace the last line with `document.querySelector("#btnLoad").addEventListener("click", loadCourses)`.]
  #q[A student writes `const data = JSON.parse(xhr)`. What's wrong?][It parses the request object, not its text. Use `JSON.parse(xhr.responseText)` (or `this.responseText`).]
]

#summary[
  #table(
    columns: (auto, 1fr),
    table.header[Concept][Remember],
    [AJAX], [Asynchronous JavaScript and XML (Garrett, 2005). Background requests update *part* of the page, no reload. HTML, CSS, JS, DOM, XML, JSON, XHR. The basis of SPAs.],
    [Asynchronous], [The request doesn't block. Code after `send()` runs first; *use the data inside `onload`*.],
    [Web service], [A server program that returns *data* to other programs (an API).],
    [XHR steps], [`new XMLHttpRequest()` → `xhr.onload = function () { this.responseText }` → `xhr.onerror` → `xhr.open("GET", url)` → `xhr.send()`],
    [Properties], [`responseText` (a string), `status` (200, 404…), `readyState` (4 = done). A 404 still runs `onload`; `onerror` = network/CORS failure.],
    [Handlers], [Page loaded: `window.onload` / `addEventListener("load")`. Data loaded: `xhr.onload`. Errors: `xhr.onerror` + `try…catch`. Repeat: `setTimeout(fn, ms)`.],
    [JSON], [Double-quoted keys and strings; no comments, functions or `undefined`. Types: string, number, object, array, boolean, null.],
    [XML], [Markup with your own tags (like HTML). Older; most of the web now uses JSON.],
    [Methods], [`JSON.stringify(obj)` → string (serialize). `JSON.parse(text)` → object; throws on bad JSON, so use `try…catch`.],
    [DOM building], [`createElement` → set `.value` / `.src` / `.innerHTML` → `parent.appendChild(el)`. Clear first: `innerHTML = ""`.],
    [Dog API], [Breeds = `Object.keys(response.message)`. Images: `response.message` is an array of URLs. URL built with a template string.],
    [Origin], [protocol + host + port. *SOP* blocks cross-origin data by default; *CORS* header `Access-Control-Allow-Origin: *` allows it. "Doesn't work" = probably CORS.],
    [Beyond XHR], [`fetch()` (Promises), Server-Sent Events (one-way push, `EventSource`), WebSockets (two-way), React / Angular / Vue / Ember (SPAs).],
  )
]
