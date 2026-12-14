#import "template.typ": *

#show: guide.with(
  title: "JavaScript",
  subtitle: "Syntax, arrays of objects, functions, and connecting JavaScript to HTML: the full JavaScript unit",
  accent: c-js,
  intro: callout("The test format", c-key)[
    Paper-based, 60 minutes, pencil and eraser. *Theory questions* plus *hand-coding questions*: "given a problem description, code the solution in JavaScript". Sections 15–16 of this guide are written in exactly that format. There's no computer to catch your typos, so the ✗ Wrong / ✓ Right comparisons throughout are the mistakes worth memorizing.
  ],
)

#let tl(s) = raw(s, lang: "js")   // inline JS that contains backticks

= JavaScript in a web application

JavaScript is a general-purpose programming language, mainly used to build web applications. It is the most widely used language and ecosystem today.

#key[
  In a web app, *JavaScript usually runs in response to a user action*:
  #flow[User does something to an HTML element][the action *triggers* a function][the function runs its logic][the page updates]
]

#table(
  columns: (auto, 1fr),
  table.header[User action][JavaScript that runs in response],
  [*Typing* an address into a box], [Searches the Canada Post database and autocompletes matching addresses],
  [*Selecting* a province from a dropdown], [Calculates and displays the shipping cost],
  [*Clicking* a colour swatch], [Retrieves and shows the product photo in that colour],
  [*Checking* a filter checkbox], [Finds and shows only the matching products],
  [*Clicking* "Add to cart"], [Adds the product object to the cart array and updates the total],
)

Other user actions: swiping, scrolling, hovering, submitting a form, pressing a key.

#selftest[
  #q[Give three examples of user actions, and for each one, JavaScript that could run in response.][Any three, e.g. typing in a search box → show suggestions. Choosing a province in a dropdown → calculate shipping. Clicking a colour → show a new product photo. Ticking a checkbox → filter the results.]
]

= The starter project: Node, npm, and Vite

#table(
  columns: (auto, 1fr),
  table.header[Tool][What it is],
  [*Node.js*], [A program that lets your computer run JavaScript directly in a terminal, like Python or C++ programs. Install it from https://nodejs.org. It includes npm.],
  [*npm*], [Node Package Manager: an "app store" for JavaScript tools and libraries. Each "app" is called a *package*. npm commands manage your project's packages.],
  [*Vite*], [The tool the course projects are built with. It makes web projects easier to create and run, and provides *hot reloading*.],
)

== Commands

```bash
npm install     # FIRST TIME ONLY: downloads the project's packages
                # -> creates the node_modules folder
npm run dev     # EVERY TIME: starts the app and prints a URL
                # -> copy the URL (e.g. http://localhost:5173) into the browser
```

#table(
  columns: (auto, 1fr),
  table.header[Situation][Steps],
  [*First time* opening the project], [Unzip → open the folder in VS Code → _Terminal › New Terminal_ → `npm install` → `npm run dev` → open the URL],
  [*Coming back later*], [Check that `node_modules` exists → `npm run dev` (skip `npm install`) → open the URL],
)

== Hot reloading and why the starter project is better

*Hot reloading:* when you save a change, Vite detects it, *reruns your code automatically*, and the *browser refreshes by itself*. Turn on *Auto Save* in VS Code so every change triggers this.

#tip[
  *"Advantages of the starter project over manually creating files and clicking on them"* is a listed test topic:
  - *Hot reloading*: no manually re-opening the file or pressing refresh after every change.
  - The project structure is already set up (`index.html`, `src/app.js`, `src/styles.css`), and the files are already connected.
  - You can use *npm packages* (pre-built libraries) to simplify development.
  - It runs on a real local web server (a URL), like a real website.
]

== Connecting the JavaScript file

JavaScript lives in a `.js` file (in the starter project, `src/app.js`). Connect it at the *end of the `<body>`*:

```html
<body>
  <h1>Hello!</h1>
  <button>Click Me</button>

  <script type="text/javascript" src="src/app.js"></script>
</body>
```

It goes at the end so that the HTML elements already exist when the JavaScript looks for them.

#selftest[
  #q[You download a Vite project for the first time. List the terminal commands in order and say what each one does.][`npm install` downloads the packages the project needs and creates `node_modules`. Run it once only. Then `npm run dev` starts the app and prints a URL, which you paste into the browser.]
  #q[You reopen the same project the next day. What do you run?][Only `npm run dev` (after checking that `node_modules` exists).]
  #q[What is hot reloading?][When you save a change, Vite automatically reruns the code and the browser refreshes itself, so you don't have to refresh manually.]
  #q[Give two advantages of the starter project over manually creating files and opening them in a browser.][Any two: hot reloading (automatic rerun and refresh). The structure and file connections are already set up. You can install npm packages. It runs on a local server URL.]
]

= Output: `console.log()` and template strings

`console.log()` prints to the browser's *Console*. To open it: right-click the page › *Inspect* › *Console* tab.

```js
const name = "Amy Wong"
const age = 88

console.log("Hello world")       // plain string
console.log(age)                 // a variable's value -> 88
console.log(`Hello ${name}, you are ${age} years old`)
// -> Hello Amy Wong, you are 88 years old
```

#remember[
  *String interpolation* (template strings): use *backticks* #tl("` `"), not quotes. Write `${ }` around the variable or expression. Whatever is inside `${ }` is *evaluated first*, then its result is inserted into the string.
]

#compare(
  ```js
  console.log("Hello ${name}")   // quotes: prints ${name} literally
  console.log(`Hello $name`)     // missing { }
  ```,
  ```js
  console.log(`Hello ${name}`)
  console.log(`Total: ${price * qty}`)
  ```,
)

= Variables and data types

== `const` vs `let`

```js
const a = 100      // const = CANNOT be reassigned  <- use by DEFAULT
let x = 5          // let   = CAN be reassigned      <- use only when the value changes
x = 15             // OK
x = "you are cool" // OK: even the type can change
a = 200            // ERROR: TypeError: Assignment to constant variable
```

#key[
  Use *`const` by default*. Switch to *`let` only when you will reassign the variable with `=` later*: a running total, a counter, a value set inside an `if`, or a loop counter `i`.
]

#trap[
  This exact bug is in the lecture slides:
  #compare(
    ```js
    const sum = 0
    for (let i = 0; i < scores.length; i++) {
      sum = sum + scores[i]   // ERROR
    }
    ```,
    ```js
    let sum = 0
    for (let i = 0; i < scores.length; i++) {
      sum = sum + scores[i]   // OK
    }
    ```,
  )
]

#remember[
  *Arrays (and objects) are declared with `const`*, even if you `push` to them or change their contents. `push` changes what's *inside* the array but doesn't *reassign* the variable, so `const cart = []` followed by `cart.push(...)` is correct.
]

== Data types

JavaScript is *dynamically (loosely) typed*: it decides a variable's type from its value, and the type can change if the value changes.

#table(
  columns: (auto, auto, 1fr),
  table.header[Type][Example][Notes],
  [`number`], [`100`, `3.14`], [*All* numbers. There's no separate int/double/float type.],
  [`string`], [`"abcd"`, `'hi'`, #tl("`hi`")], [Text],
  [`boolean`], [`true`, `false`], [],
  [`function`], [`const f = () => {}`], [Functions can be stored in variables],
  [`undefined`], [`let x`], [The variable exists but was given no value. Also what you get from a property that doesn't exist.],
  [`null`], [`middleName = null`], [Means "does not exist", e.g. a student with no middle name],
  [object / array], [`{name:"Amy"}`, `[1,2]`], [Collections (sections 8–10)],
)

```js
console.log(typeof(100))     // number
console.log(typeof("abcd"))  // string
console.log(typeof(true))    // boolean
```

#selftest[
  #q[Which keyword should each variable use: (a) a tax rate set inside an if/else, (b) a user's name read once, (c) an array you will `push` items into, (d) a running total in a loop?][(a) `let`, because it's reassigned inside the if/else. (b) `const`. (c) `const`, because push doesn't reassign the variable. (d) `let`.]
  #q[What does this print? #tl("const p = 4; const q = 5; console.log(`${p} x ${q} = ${p * q}`)")][`4 x 5 = 20`]
  #q[What is the difference between `undefined` and `null`?][`undefined`: a variable (or property) exists but was never given a value. `null`: a value deliberately set to mean "does not exist".]
]

= Strings vs numbers: `prompt()`, `parseInt()`, `parseFloat()`

#text(fill: ink(c-trap), weight: "bold")[This was your biggest gap in the probe. Read this section twice.]

== `prompt()` *always* returns a string

```js
const x = prompt("Enter your age")   // user types 20
console.log(x)                       // "20"   <- a STRING, not a number
console.log(typeof(x))               // string
```

It doesn't matter whether the user types letters or digits. `prompt()` *always* gives you a string, and so does `.value` from a textbox (section 14).

== `+` with a string *joins* text

#table(
  columns: (1fr, auto, 1fr),
  table.header[Expression][Result][Why],
  [`"5" + 2`], [`"52"`], [One side is a string, so `+` *concatenates* (joins)],
  [`"20" + 1`], [`"201"`], [Same reason],
  [`"3" + "7"`], [`"37"`], [Both strings, so they're joined],
  [`parseInt("3") + parseInt("7")`], [`10`], [Converted first, so this is real addition],
  [`parseInt("3" + "7")`], [`37`], [The join happens *first* (`"37"`), *then* it's converted],
  [`parseInt("hello")`], [`NaN`], ["Not a Number": the conversion failed],
)

#remember[
  *Convert immediately, at the moment you read the input.* Do it on the same line or the very next line. Then everything afterwards is a real number.
  ```js
  const age = parseInt(prompt("Enter your age"))      // whole number
  const price = parseFloat(prompt("Enter the price"))  // decimal number
  ```
]

#table(
  columns: (auto, 1fr, auto),
  table.header[Function][Converts a string to…][Example],
  [`parseInt(x)`], [a *whole* number (cuts off any decimal)], [`parseInt("3.9")` → `3`],
  [`parseFloat(x)`], [a *decimal* number], [`parseFloat("3.9")` → `3.9`],
  [`JSON.stringify(x)`], [array/object → a *string*], [`JSON.stringify([1,2])` → `"[1,2]"`],
  [`JSON.parse(x)`], [string → an *array/object*], [`JSON.parse("[1,2]")` → `[1,2]`],
)

#tip[
  Use `parseInt` for counts, ages, quantities, and counters. Use `parseFloat` for money, prices, temperatures, measurements, and radii. If the question doesn't say, either is accepted, but choose deliberately.
]

```js
// The classic bug and its fix
const x = prompt("Enter number 1")
const y = prompt("Enter number 2")

const wrong = x + y                       // "3" + "7" = "37"
const right = parseInt(x) + parseInt(y)   // 3 + 7 = 10
console.log(`The sum is ${right}`)
```

#trap[
  - Template strings don't convert anything. #tl("`${age + 1}`") with `age = "20"` gives `"201"`.
  - Some operators (`-`, `*`, `/`) happen to convert strings automatically, but `+` doesn't. Don't rely on it: *always* convert manually.
]

#selftest[
  #q[The user types `5`. What is logged? #tl("const n = prompt(\"Number?\"); console.log(n + 10)")][`"510"` (string concatenation). `n` is the string `"5"`.]
  #q[The user types `20`. What is logged? #tl("const age = prompt(\"Age\"); console.log(`Next year: ${age + 1}`)")][`Next year: 201`]
  #q[Fix the previous question so it prints `Next year: 21`.][#tl("const age = parseInt(prompt(\"Age\"))") and then #tl("console.log(`Next year: ${age + 1}`)"). Converting inside the template also works: #tl("${parseInt(age) + 1}")]
  #q[What does each give? (a) `parseInt("7.8")` (b) `parseFloat("7.8")` (c) `parseInt("abc")` (d) `parseInt("4" + "2")`][(a) `7` (b) `7.8` (c) `NaN` (d) `42`, because the join happens first.]
  #q[Write code that asks for a circle's radius with `prompt` and logs its area (use 3.14).][
    ```js
    const r = parseFloat(prompt("Enter a radius"))
    const area = 3.14 * r * r
    console.log(`The area is ${area}`)
    ```
  ]
]

= Conditionals

== Comparison and logic operators

#table(
  columns: (auto, 1fr, auto, 1fr),
  table.header[Op][Meaning][Op][Meaning],
  [`===`], [equal (value *and* type)], [`!==`], [not equal],
  [`>`  `<`], [greater / less than], [`>=`  `<=`], [greater/less than or equal],
  [`&&`], [AND: both must be true], [`||`], [OR: at least one is true],
  [`!`], [NOT: flips true/false], [], [],
)

#trap[
  - *`=` assigns* and *`===` compares*. `if (x = 5)` sets `x` to 5. It does not check it.
  - *Avoid `==`* (double equals). It works sometimes but causes bugs later. The course rule is: *always use `===`*.
  - Each side of `||` needs a full comparison: `location === "quebec" || location === "yukon"`. Writing `location === "quebec" || "yukon"` is wrong.
]

== `if` / `else if` / `else`

```js
// sales tax by province
const location = "quebec"
let taxRate = 0                      // let: reassigned below

if (location === "ontario") {
  taxRate = 0.13
} else if (location === "quebec" || location === "yukon") {
  taxRate = 0.15
} else if (location === "alberta") {
  taxRate = 0.05
} else {
  taxRate = 0.07                     // anything else
}
console.log(`Tax rate: ${taxRate}`)
```

The conditions are checked *top to bottom*. The *first* true one runs, and the rest are skipped.

#selftest[
  #q[Write code: if `score` is 50 or more, log "Pass", otherwise log "Fail".][
    ```js
    if (score >= 50) {
      console.log("Pass")
    } else {
      console.log("Fail")
    }
    ```
  ]
  #q[What's wrong with `if (name = "Peter")`?][It uses `=` (assignment) instead of `===` (comparison). It should be `if (name === "Peter")`.]
  #q[Write a condition that is true when `age` is between 13 and 19 inclusive.][`if (age >= 13 && age <= 19) { ... }`]
]

= `for` loops

```js
//   start       keep going while…   after each pass
for (let i = 0;  i < 8;              i++) {
  console.log("BLAH!")    // runs 8 times: i = 0,1,2,...,7
}
```

#key[
  `for (let i = 0; i < N; i++)` repeats *N times*. Number of repeats = end − start = 8 − 0 = 8. The loop variable `i` uses *`let`* because it changes on every pass.
]

#trap[
  - `i <= arr.length` goes one step too far. The last index is `length - 1`, so `arr[arr.length]` is `undefined`.
  - Use `;` between the three parts, not `,`.
]

#selftest[
  #q[How many times does `for (let i = 2; i < 10; i++)` run? What is the first value of `i`, and what is the last?][8 times (10 − 2). The first `i` is 2 and the last is 9.]
  #q[Write a loop that logs the numbers 1 to 5.][`for (let i = 1; i <= 5; i++) { console.log(i) }`. Here `<=` is correct, because we want the number 5 itself and we aren't indexing an array.]
]

= Objects

An *object* models a real-world thing (a student, a video, a product) with *properties* (`key: value` pairs). It's similar to a Python dictionary.

```js
const s1 = {
  name: "Peter",            // string
  age: 54,                  // number
  dob: "1964-05-23",        // string
  tuitionPaid: true,        // boolean
  courses: ["Web Programming Principles", "IPC144"]   // array of strings
}

console.log(s1.name)        // Peter          <- read with a DOT
console.log(s1.id)          // undefined      <- property doesn't exist
s1.tuitionPaid = false      // update a property
console.log(s1.courses[0])  // Web Programming Principles
```

#key[
  Syntax: *curly braces `{ }`*, a *colon* between key and value, and *commas* between properties. Read and update with *`object.property`*. Every object of the same kind should have the *same properties and data types*.
]

#compare(
  ```js
  const p = {
    name = "Pen";     // = and ;
    price = 2
  }
  ```,
  ```js
  const p = {
    name: "Pen",      // : and ,
    price: 2
  }
  ```,
)

#selftest[
  #q[Write an object for a YouTube video: title "Top 10 Travel Tips", 250000 views, not favourited, and the comments "Nice!" and "Wow".][
    ```js
    const video = {
      title: "Top 10 Travel Tips",
      views: 250000,
      isFavorited: false,
      comments: ["Nice!", "Wow"]
    }
    ```
  ]
  #q[Using the video object, write code to add 1 to the views, then log the first comment.][`video.views = video.views + 1` then `console.log(video.comments[0])`]
]

= Arrays

```js
const cities = ["Tokyo", "Paris"]       // create (empty: const arr = [])

console.log(cities.length)   // 2           <- number of items
console.log(cities[0])       // Tokyo       <- index starts at 0
console.log(cities[1])       // Paris       <- last index = length - 1
cities[1] = "Shanghai"       // update an item
cities.push("Los Angeles")   // add to the END
cities.splice(0, 1)          // delete 1 item starting at INDEX 0
```

#key[
  *`splice(index, howMany)`* needs a *position number*. `arr.splice(2, 1)` means "starting at index 2, delete 1 item". To delete a specific item, you first need its *index*.
]

== Two ways to loop over an array

```js
const cities = ["Tokyo", "Paris", "Rio"]

// 1. C-style (index) loop: gives you the POSITION i
for (let i = 0; i < cities.length; i++) {
  console.log(cities[i])
}

// 2. for-of loop: gives you each ITEM directly (no index)
for (let city of cities) {
  console.log(city)
}
```

#table(
  columns: (auto, 1fr),
  table.header[Use…][When you need to…],
  [*for-of*], [*Read* each item: print, sum, count, search for a value],
  [*C-style `i`*], [Know the *position*: `splice(i, 1)` to delete, `arr[i] = …` to replace an item, or use the item's number in output],
)

#trap[
  `for (let c in cities)` (*in*, not *of*) gives you the *indexes* as strings ("0", "1"), not the items. Use *`of`*.
]

#selftest[
  #q[`const nums = [4, 8, 15]`. What are `nums.length`, `nums[1]`, and `nums[3]`?][`3`, `8`, and `undefined` (there's no index 3).]
  #q[Write a loop that adds up all the numbers in `nums` and logs the total.][
    ```js
    let total = 0
    for (let n of nums) {
      total = total + n
    }
    console.log(total)
    ```
  ]
  #q[`const a = ["A", "B", "C", "D"]`. What is `a` after `a.splice(1, 2)`?][`["A", "D"]`: starting at index 1, two items ("B" and "C") are removed.]
]

= Arrays of objects (Assignment 1!)

Most real data is an *array of objects*: a cart of products, a list of students, a watch history of videos.

```js
const cars = [
  { model: "BMW X3",        isElectric: false, price: 60000 },
  { model: "Tesla Model X", isElectric: true,  price: 110000 },
  { model: "Ford F150",     isElectric: false, price: 55000 },
]

console.log(cars[1])            // { model: "Tesla Model X", isElectric: true, ... }
console.log(cars[1].model)      // Tesla Model X       <- array[index].property
cars[1].model = "Cybertruck"    // modify one object's property
cars.push({ model: "Corolla", isElectric: true, price: 30000 })   // add an object
```

#remember[
  #tl("cars") is the array. #tl("cars[1]") is ONE object. #tl("cars[1].model") is ONE value. \
  In a for-of loop, the loop variable *is* the object: `for (let car of cars)` → `car.model`.
]

== The six patterns you will be asked to write

```js
// 1. PRINT EVERY ITEM
for (let car of cars) {
  console.log(`${car.model} costs $${car.price}`)
}

// 2. TOTAL (sum a property)
let total = 0
for (let car of cars) {
  total = total + car.price
}
console.log(`Total: ${total}`)

// 3. FILTER: print only the items that match
for (let car of cars) {
  if (car.isElectric === true) {
    console.log(car.model)
  }
}

// 4. COUNT the matches
let count = 0
for (let car of cars) {
  if (car.price > 50000) {
    count = count + 1
  }
}
console.log(`${count} cars cost over 50000`)

// 5. FIND THE MAX (most expensive)
let maxCar = cars[0]
for (let car of cars) {
  if (car.price > maxCar.price) {
    maxCar = car
  }
}
console.log(`Most expensive: ${maxCar.model}`)

// 6. DELETE by property: needs the INDEX, so use a C-style loop
for (let i = 0; i < cars.length; i++) {
  if (cars[i].model === "Ford F150") {
    cars.splice(i, 1)
  }
}
```

#trap[
  #compare(
    ```js
    for (let i = 0; i < cars.length; i++) {
      if (cars.isElectric) ...      // forgot [i]
      if (cars[i] === "Ford") ...   // object vs string
    }
    for (let car of cars) {
      cars.splice(car, 1)           // car is not an index
    }
    ```,
    ```js
    for (let i = 0; i < cars.length; i++) {
      if (cars[i].isElectric) ...
      if (cars[i].model === "Ford") ...
    }
    for (let i = 0; i < cars.length; i++) {
      if (...) { cars.splice(i, 1) }
    }
    ```,
  )
]

== Assignment 1 walkthrough: the shopping cart

```js
const cart = []                    // GLOBAL: every function can use it

const addItemToCart = () => {
  const name = prompt("Enter product name")                  // string is fine
  const price = parseFloat(prompt("Enter product price"))    // decimal
  const quantity = parseInt(prompt("Enter product quantity"))// whole number
  const product = { name: name, price: price, quantity: quantity }
  cart.push(product)
}

const displayCartItems = () => {
  for (const item of cart) {
    console.log(`Product name: ${item.name}`)
    console.log(`Product price: ${item.price}`)
    console.log(`Product quantity: ${item.quantity}`)
    console.log("----------------")
  }
}

const checkout = () => {
  let total = 0
  for (const item of cart) {
    total += item.price * item.quantity     // += is short for total = total + ...
  }
  console.log(`Total cost: ${total.toFixed(2)}`)   // toFixed(2) -> 2 decimal places
}

document.querySelector("#btnAdd").addEventListener("click", addItemToCart)
document.querySelector("#btnDisplay").addEventListener("click", displayCartItems)
document.querySelector("#btnCheckout").addEventListener("click", checkout)
```

#selftest[
  #q[`const students = [{name:"Amy", grade:91}, {name:"Ben", grade:48}, {name:"Cal", grade:77}]`. Write code that logs the name of every student who passed (grade >= 50).][
    ```js
    for (let s of students) {
      if (s.grade >= 50) {
        console.log(s.name)
      }
    }
    ```
  ]
  #q[Using `students`, compute and log the class average.][
    ```js
    let sum = 0
    for (let s of students) {
      sum = sum + s.grade
    }
    const avg = sum / students.length
    console.log(`Average: ${avg}`)
    ```
  ]
  #q[Write code that removes the student named "Ben" from `students`.][
    ```js
    for (let i = 0; i < students.length; i++) {
      if (students[i].name === "Ben") {
        students.splice(i, 1)
      }
    }
    ```
  ]
  #q[Write code that changes Cal's grade to 80.][
    ```js
    for (let s of students) {
      if (s.name === "Cal") {
        s.grade = 80
      }
    }
    ```
    (Or `students[2].grade = 80` if you know the position.)
  ]
]

= Functions

== Declaring and calling

```js
// DECLARE: store an arrow function in a const
const main = () => {
  console.log("Hello")       // code inside { } runs only when called
}

// CALL: name + ()
main()
```

== Parameters and `return`

```js
// parameters = inputs inside ( ), separated by commas
const calcTax = (price, rate) => {
  const tax = price * rate
  return tax                 // send the result BACK to whoever called it
}

const t = calcTax(100, 0.13) // t = 13
console.log(`Tax is ${t}`)

// a function with an array parameter
const getTotal = (items) => {
  let total = 0
  for (let item of items) {
    total = total + item.price * item.quantity
  }
  return total               // AFTER the loop, not inside it
}
console.log(getTotal(cart))
```

#table(
  columns: (auto, 1fr),
  table.header[][Meaning],
  [`return x`], [Gives `x` back to the caller, which can store it or use it. It also *ends* the function immediately.],
  [`console.log(x)`], [Only *displays* `x`. The caller gets `undefined` back.],
)

#trap[
  - A `return` *inside* a loop exits on the first pass. Return totals *after* the loop.
  - In `addEventListener("click", main)`, pass the function *name without `()`*. Writing `main()` would run it immediately, once, as the page loads.
  - Declare a `const` function *before* the line that calls it.
]

#selftest[
  #q[Write a function `cToF` that takes a Celsius temperature and *returns* Fahrenheit (F = C × 9/5 + 32). Then call it with 100 and log the result.][
    ```js
    const cToF = (c) => {
      return (c * 9 / 5) + 32
    }
    console.log(cToF(100))   // 212
    ```
  ]
  #q[What's the difference between `return total` and `console.log(total)` at the end of a function?][`return` sends the value back so the caller can store or use it, e.g. `const t = getTotal()`. `console.log` only prints it, and the caller gets `undefined`.]
]

= Global vs local scope

#table(
  columns: (auto, 1fr),
  table.header[Scope][Rule],
  [*Local*], [Declared *inside* a function. Only that function can see it, and it's *recreated every time* the function runs.],
  [*Global*], [Declared *outside* all functions, at the top of the file. *Every* function can read and change it. It keeps its value between clicks, and resets only when the page reloads.],
)

```js
let counter = 0                       // GLOBAL: shared by both functions

const increase = () => {
  counter = counter + 1
  console.log(counter)
}
const decrease = () => {
  counter = counter - 1
  console.log(counter)
}

document.querySelector("#btn1").addEventListener("click", increase)
document.querySelector("#btn2").addEventListener("click", decrease)
```

#trap[
  If `let counter = 0` is placed *inside* `increase`, it resets to 0 on every click, so the result is always 1. And `decrease` can't see it at all (*ReferenceError*). Any value that must *survive between clicks* or be *shared between functions* has to be global. That's why A1's `cart` is global.
]

#selftest[
  #q[A page has a "Like" button that should show the total number of likes since the page loaded. Where must the likes variable be declared, and with which keyword?][Globally (outside the function), with `let`, because it's reassigned: `let likes = 0`.]
  #q[The user clicks "+" 5 times (counter = 5), then reloads the page. What is the counter now, and why?][0. Reloading re-runs `app.js` from line 1, which creates the variable again as `let counter = 0`.]
]

= Connecting JavaScript to HTML

== `document.querySelector()`

`document.querySelector()` finds *one* element on the page and gives you a *reference* to it, so your code can read it, change it, or listen to it. It uses *CSS selector syntax*:

#table(
  columns: (auto, auto, 1fr),
  table.header[Selector][Code][Finds],
  [Tag], [`document.querySelector("button")`], [the *first* `<button>` on the page],
  [Class], [`document.querySelector(".highlight")`], [the *first* element with `class="highlight"`],
  [Id], [`document.querySelector("#btn1")`], [the element with `id="btn1"`],
)

#key[
  `querySelector` always returns the *first* match only. If the page has 4 buttons, `querySelector("button")` can only ever reach the first one. *Give each element an `id`* and select it with `#`.
]

== `addEventListener()`: run a function when the user acts

```js
const addNumbers = () => {
  console.log("....")
}

document.querySelector("h1").addEventListener("click", addNumbers)
//        1. find the first <h1>   2. wait for a click   3. then run addNumbers
```

```html
<button id="btnHoodies">Hoodies</button>
<button id="btnShirts">Shirts</button>
```
```js
document.querySelector("#btnHoodies").addEventListener("click", getHoodies)
document.querySelector("#btnShirts").addEventListener("click", getShirts)
```

#remember[
  #tl("document.querySelector(\"#id\").addEventListener(\"click\", functionName)") \
  The event name is a *string* in quotes, and the function name has *no ()*.
]

#selftest[
  #q[What does `document.querySelector()` do?][It finds the first element on the page that matches a CSS selector and returns a reference to it, so JavaScript can read or change it or listen for events on it.]
  #q[Write the selector for: (a) the first `<p>`, (b) the first element with class `card`, (c) the element with id `txtName`.][(a) `document.querySelector("p")` (b) `document.querySelector(".card")` (c) `document.querySelector("#txtName")`]
  #q[A page has three buttons. Why does `document.querySelector("button").addEventListener("click", f)` only work for one of them, and how do you fix it?][The tag selector only returns the *first* button. Give each button a unique `id` and attach a listener to each with `#id`.]
  #q[What's wrong with `document.querySelector("#btnGo").addEventListener("click", go())`?][`go()` runs the function immediately, as the page loads, and passes its result. Pass the name only: `addEventListener("click", go)`.]
]

= Reading input and writing output

== Reading input

#[
#set text(size: 9.5pt)
#table(
  columns: (auto, auto, 1fr),
  table.header[HTML element][JavaScript][You get a…],
  [`<input type="text" id="txtName"/>`], [`document.querySelector("#txtName").value`], [*string*],
  [`<input type="checkbox" id="cbAgree"/>`], [`document.querySelector("#cbAgree").checked`], [*boolean*],
  [`<select id="selOp">`], [`document.querySelector("#selOp").value`], [*string* (the chosen option's text)],
)
]

```js
const name = document.querySelector("#txtName").value              // "Amy"
const qty = parseInt(document.querySelector("#txtQty").value)      // convert numbers!
const agreed = document.querySelector("#cbAgree").checked          // true / false
document.querySelector("#txtName").value = ""                      // CLEAR the textbox
```

== Writing output

```js
// .innerText = replace the TEXT inside an element  (p, h1-h6, li, span, a, td)
document.querySelector("#result").innerText = `The temp in F is ${f}`

// .innerHTML = replace the HTML inside an element (it can create NEW tags)
document.querySelector("div").innerHTML = "<h2>This is a header</h2>"   // replace
document.querySelector("div").innerHTML += "<p>Here is some text</p>"   // ADD to the end
document.querySelector("div").innerHTML = ""                            // remove everything
```

#remember[
  #table(
    columns: (auto, 1fr),
    table.header[Property][Use it to…],
    [`.value`], [*Read* (or clear) what's in a textbox or dropdown, always as a string],
    [`.checked`], [*Read* a checkbox (`true`/`false`)],
    [`.innerText`], [*Write* text into `<p>`, `<h1>`, `<li>`, `<span>`, … (output)],
    [`.innerHTML`], [*Write* HTML tags into a container (generate elements)],
  )
  An `<input/>` has *no* inner text, because it's self-closing. A `<p>` has *no* `.value`.
]

== Generating HTML from an array

```js
const products = [{ name: "Pen", price: 2 }, { name: "Book", price: 10 }]

const showProducts = () => {
  const ul = document.querySelector("#productList")   // <ul id="productList"></ul>
  ul.innerHTML = ""                                   // clear old results first
  for (let p of products) {
    ul.innerHTML += `<li>${p.name}: $${p.price}</li>`  // += adds one <li> per product
  }
}
```

== Changing styles and classes

```js
// .style.cssPropertyInCamelCase = "value"
document.querySelector("p").style.borderColor = "red"        // border-color -> borderColor
document.querySelector("p").style.backgroundColor = "yellow" // background-color -> backgroundColor

// classList: switch a CSS class on or off
document.querySelector("div").classList.add("special")
document.querySelector("div").classList.remove("special")
document.querySelector("div").classList.toggle("special")    // on if off, off if on
```

#selftest[
  #q[HTML: `<input type="text" id="txtCity"/>` and `<p id="msg"></p>`. Write a line that reads the city, and a line that shows "You live in CITY" in the paragraph.][
    #tl("const city = document.querySelector(\"#txtCity\").value") \
    #tl("document.querySelector(\"#msg\").innerText = `You live in ${city}`")
  ]
  #q[Which property reads a checkbox, and what data type does it give?][`.checked`, which gives a boolean (`true` or `false`).]
  #q[What's the difference between `innerHTML = "<li>A</li>"` and `innerHTML += "<li>A</li>"`?][`=` *replaces* everything inside the element. `+=` *appends* to what's already there.]
  #q[Write a line that toggles the class `dark` on the `<body>`.][`document.querySelector("body").classList.toggle("dark")`]
]

= The problem-solving recipe

Use these same steps for *every* "given a problem, code the solution" question:

#flow([1 HTML with ids], [2 write the function], [3 READ inputs], [4 CONVERT numbers], [5 CALCULATE / decide], [6 OUTPUT], [7 CLEAR inputs?], [8 addEventListener])

== Worked example: temperature conversion (class Exercise 1)

#text(style: "italic")[The user types a temperature in °C and clicks a button. Show the temperature in °F in a paragraph, then clear the textbox.]

```html
<label>Enter a temperature in C</label>
<input type="text" id="txtTemp"/>
<button id="btnConvert">Convert</button>
<p id="result"></p>
```
```js
const convertTemp = () => {
  const c = parseFloat(document.querySelector("#txtTemp").value)  // 3 read + 4 convert
  const f = (c * 9 / 5) + 32                                       // 5 calculate
  document.querySelector("#result").innerText = `The temp in F is ${f}`  // 6 output
  document.querySelector("#txtTemp").value = ""                    // 7 clear
}
document.querySelector("#btnConvert").addEventListener("click", convertTemp)  // 8
```

== Worked example: add or subtract with a dropdown (class Exercise 3)

```html
<input type="text" id="txtNum1"/>
<input type="text" id="txtNum2"/>
<select id="selOp">
  <option>Add</option>
  <option>Subtract</option>
</select>
<button id="btnDoMath">Do Math</button>
<ul><li id="liResult"></li></ul>
```
```js
const doMath = () => {
  const num1 = parseInt(document.querySelector("#txtNum1").value)
  const num2 = parseInt(document.querySelector("#txtNum2").value)
  const operation = document.querySelector("#selOp").value   // "Add" or "Subtract"

  let result = 0
  if (operation === "Add") {
    result = num1 + num2
  } else if (operation === "Subtract") {
    result = num1 - num2
  }
  document.querySelector("#liResult").innerText = `The result is ${result}`
}
document.querySelector("#btnDoMath").addEventListener("click", doMath)
```

== Worked example: counter with a starting value (class Exercise 2)

```js
let counter = 0      // GLOBAL: three different functions share it

const setStart = () => {
  counter = parseInt(document.querySelector("#txtStart").value)
  document.querySelector("#txtCount").innerText = `Value: ${counter}`
}
const increase = () => {
  counter = counter + 1
  document.querySelector("#txtCount").innerText = `Value: ${counter}`
}
const decrease = () => {
  counter = counter - 1
  document.querySelector("#txtCount").innerText = `Value: ${counter}`
}
document.querySelector("#btnStart").addEventListener("click", setStart)
document.querySelector("#btnUp").addEventListener("click", increase)
document.querySelector("#btnDown").addEventListener("click", decrease)
```

= Test-style practice problems

Write each solution *by hand* (HTML + JavaScript) before you look at the answer key. Time yourself at about 8 minutes per problem.

#selftest[
  #q[*Member discount.* A page has a textbox for an item price, a "Member?" checkbox, and a "Calculate" button. On click: members get 10% off, and non-members pay full price. Show "Your total is \$\_\_\_" in a `<p>`, then clear the textbox.][
    ```html
    <label>Price</label>
    <input type="text" id="txtPrice"/>
    <label>Member?</label>
    <input type="checkbox" id="cbMember"/>
    <button id="btnCalc">Calculate</button>
    <p id="result"></p>
    ```
    ```js
    const calculate = () => {
      const price = parseFloat(document.querySelector("#txtPrice").value)
      const isMember = document.querySelector("#cbMember").checked
      let total = price
      if (isMember === true) {
        total = price * 0.9
      }
      document.querySelector("#result").innerText = `Your total is $${total}`
      document.querySelector("#txtPrice").value = ""
    }
    document.querySelector("#btnCalc").addEventListener("click", calculate)
    ```
  ]
  #q[*Grade checker with prompt.* Write a function `main` that uses `prompt()` to ask for a test score, then logs "A" for 80+, "B" for 70–79, "C" for 60–69, and "F" otherwise. Call it.][
    ```js
    const main = () => {
      const score = parseInt(prompt("Enter your score"))
      if (score >= 80) {
        console.log("A")
      } else if (score >= 70) {
        console.log("B")
      } else if (score >= 60) {
        console.log("C")
      } else {
        console.log("F")
      }
    }
    main()
    ```
  ]
  #q[*Library.* `const books = [{title:"Dune", pages:412, isRead:true}, {title:"Emma", pages:300, isRead:false}, {title:"Ulysses", pages:730, isRead:false}]`. Write a function `showUnread` that logs the title of every unread book, and then logs the *total pages* of the unread books. Call it when the button `#btnUnread` is clicked.][
    ```js
    const showUnread = () => {
      let totalPages = 0
      for (let b of books) {
        if (b.isRead === false) {
          console.log(b.title)
          totalPages = totalPages + b.pages
        }
      }
      console.log(`Unread pages: ${totalPages}`)
    }
    document.querySelector("#btnUnread").addEventListener("click", showUnread)
    ```
  ]
  #q[*Shopping list builder.* A textbox `#txtItem`, a button `#btnAdd`, and an empty `<ul id="list">`. Each click adds the typed item to a global array *and* adds an `<li>` for it to the list. Then it clears the textbox.][
    ```js
    const items = []     // global, so it survives between clicks

    const addItem = () => {
      const item = document.querySelector("#txtItem").value
      items.push(item)
      document.querySelector("#list").innerHTML += `<li>${item}</li>`
      document.querySelector("#txtItem").value = ""
    }
    document.querySelector("#btnAdd").addEventListener("click", addItem)
    ```
  ]
  #q[*Shipping cost.* A dropdown `#selProvince` lists Ontario, Quebec, and Alberta, plus a button `#btnShip`. Shipping is \$10 for Ontario, \$15 for Quebec, and \$20 for anything else. On click, show "Shipping to PROVINCE costs \$X" in `#shipMsg`.][
    ```js
    const calcShipping = () => {
      const province = document.querySelector("#selProvince").value
      let cost = 0
      if (province === "Ontario") {
        cost = 10
      } else if (province === "Quebec") {
        cost = 15
      } else {
        cost = 20
      }
      document.querySelector("#shipMsg").innerText = `Shipping to ${province} costs $${cost}`
    }
    document.querySelector("#btnShip").addEventListener("click", calcShipping)
    ```
  ]
]

#summary[
#table(
  columns: (auto, 1fr),
  table.header[Concept][Remember],
  [npm], [`npm install` once (creates `node_modules`). `npm run dev` every time, then open the URL. Hot reload = auto rerun + refresh.],
  [Script tag], [`<script type="text/javascript" src="src/app.js"></script>` at the end of `<body>`],
  [const / let], [`const` by default (arrays and objects too). `let` only if you reassign with `=`.],
  [Types], [number, string, boolean, function, undefined, null. Check with `typeof(x)`.],
  [Output], [`console.log(...)`. Template string: #tl("`Hi ${name}`") with backticks],
  [Input → number], [`prompt()` and `.value` are ALWAYS strings. `parseInt()` = whole, `parseFloat()` = decimal. Convert immediately.],
  [`+` trap], [`"5" + 2 = "52"`. `parseInt("abc") = NaN`],
  [Compare], [`===` only (never `=` or `==`). `&&` and, `||` or (full comparison on each side)],
  [for loop], [`for (let i = 0; i < arr.length; i++)`. Use `<`, not `<=`.],
  [Object], [`{ key: value, key2: value2 }`. Read and update with `obj.key`],
  [Array], [`arr.length`, `arr[0]`, `arr.push(x)`, `arr.splice(index, 1)`],
  [Loop choice], [`for (let x of arr)` to read/sum/filter. `i` loop when you need the index (delete/replace)],
  [Array of objects], [`arr[i].prop`. In for-of: `item.prop`. Total: `let t = 0` before the loop, `return`/log after it],
  [Function], [`const f = (a, b) => { return a + b }`, called as `f(1, 2)`. Return AFTER loops.],
  [Scope], [Values shared between functions or kept between clicks must be GLOBAL. They reset on page reload.],
  [querySelector], [`"tag"` first match. `".class"` first match. `"#id"` the unique element],
  [Event], [`document.querySelector("#btn").addEventListener("click", fn)`: no `()` on `fn`],
  [Read], [text/select → `.value` (string). checkbox → `.checked` (boolean). Clear: `.value = ""`],
  [Write], [`.innerText = "msg"` (text). `.innerHTML = "<li>..</li>"` replaces, `+=` appends, `= ""` clears],
  [Style], [`.style.backgroundColor = "red"` (camelCase). `.classList.add / remove / toggle("cls")`],
)
]
