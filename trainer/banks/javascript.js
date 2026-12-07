/*
 * Question bank: the JavaScript unit (tab "JavaScript" in trainer/index.html).
 *
 * This file is plain data, registered with WPP.addBank(id, data). The arrays:
 *   topics   [key, label] pairs; every question's "topic" must be one of these keys
 *   mcq      Recognize: multiple choice
 *   trace    Trace: predict the console output
 *   fill     Complete: fill in the blanks (⟦0⟧, ⟦1⟧ … mark the blanks in "tpl")
 *   explain  Explain: long-answer theory with marking points
 *   code     Write: hand-coding problems with automatic tests
 *   mock     Mock test: full timed mock tests
 *
 * The field-by-field format is documented in CONTRIBUTING.md ("Question formats").
 * After editing, open the trainer and run  __selfTest()  in the browser console.
 */
WPP.addBank("js", {
  "tab": "JavaScript",
  "short": "Syntax · DOM · events",
  "title": "JavaScript: syntax, arrays of objects, DOM & events",
  "blurb": "Variables, strings vs numbers, conditionals, loops, objects, arrays of objects, functions, scope, querySelector and events. Theory plus hand-coding.",
  "format": [["Format", "Paper, pencil and eraser"], ["Time", "60 minutes"], ["Questions", "Theory + \u201cgiven a problem, code the solution in JavaScript\u201d"]],
  "guides": [["01-html", "HTML"], ["02-css", "CSS"], ["03-javascript", "JavaScript"]],
  "levels": { "trace": { "desc": "Read code like the test's theory questions do. Write exactly what the console shows, one line per console.log. This is where the strings-vs-numbers trap lives." } },
  "recipes": { "code": [{ "title": "The problem-solving recipe (JS guide §15)", "steps": ["HTML with ids", "Write the function", "READ inputs", "CONVERT numbers", "CALCULATE / decide", "OUTPUT", "CLEAR inputs?", "addEventListener"] }] },
  "topics": [
    [
      "web",
      "JS in a web app"
    ],
    [
      "starter",
      "Starter project: npm & Vite"
    ],
    [
      "vars",
      "Variables, types, const vs let"
    ],
    [
      "output",
      "console.log & template strings"
    ],
    [
      "convert",
      "prompt, parseInt, parseFloat"
    ],
    [
      "cond",
      "Conditionals & ==="
    ],
    [
      "loops",
      "for loops"
    ],
    [
      "objects",
      "Objects"
    ],
    [
      "arrays",
      "Arrays"
    ],
    [
      "aoo",
      "Arrays of objects"
    ],
    [
      "func",
      "Functions & return"
    ],
    [
      "scope",
      "Global vs local scope"
    ],
    [
      "dom",
      "querySelector & events"
    ],
    [
      "io",
      "Reading input, writing output"
    ]
  ],
  "mcq": [
    {
      "topic": "web",
      "ref": "JS §1",
      "q": "Which of these is JavaScript running <em>in response to a user action</em>?",
      "opts": [
        "The browser loading <code>index.html</code> when you visit the site",
        "Choosing a province from a dropdown makes the shipping cost appear",
        "CSS making every <code>&lt;h1&gt;</code> navy blue",
        "The <code>&lt;title&gt;</code> text showing on the browser tab"
      ],
      "a": 1,
      "why": "A user acts on an element (choosing from a dropdown), that triggers a function, the function calculates, and the page updates. The other three happen with no user action and aren't JavaScript.",
      "id": "m1"
    },
    {
      "topic": "web",
      "ref": "JS §1",
      "q": "Put the usual flow of a web app in order.",
      "opts": [
        "Function runs → user clicks → page updates → event triggers",
        "User acts on an element → the action triggers a function → the function runs its logic → the page updates",
        "Page updates → user acts → function runs → event triggers",
        "The function runs once when the page loads, then the user acts"
      ],
      "a": 1,
      "why": "This is the key idea from section 1: action → trigger → logic → update.",
      "id": "m2"
    },
    {
      "topic": "starter",
      "ref": "JS §2.1",
      "q": "You unzip the course's Vite starter project for the first time and open a terminal in VS Code. Which command do you run <em>first</em>?",
      "opts": [
        "<code>npm run dev</code>",
        "<code>npm install</code>",
        "<code>node index.html</code>",
        "<code>npm start</code>"
      ],
      "a": 1,
      "why": "<code>npm install</code> downloads the project's packages and creates <code>node_modules</code>. You only need it the first time. Then <code>npm run dev</code> starts the app.",
      "id": "m3"
    },
    {
      "topic": "starter",
      "ref": "JS §2.1",
      "q": "What does <code>npm run dev</code> do?",
      "opts": [
        "Downloads the project's packages into <code>node_modules</code>",
        "Starts the app and prints a local URL (like <code>http://localhost:5173</code>) to open in the browser",
        "Creates <code>index.html</code>, <code>app.js</code> and <code>styles.css</code>",
        "Publishes the site to the internet"
      ],
      "a": 1,
      "why": "You run it every time you work on the project, then paste the URL into the browser.",
      "id": "m4"
    },
    {
      "topic": "starter",
      "ref": "JS §2.2",
      "q": "What is <strong>hot reloading</strong>?",
      "opts": [
        "Node re-downloads all packages every time you save",
        "When you save a change, Vite reruns your code and the browser refreshes by itself",
        "The browser keeps an old copy of the page so it loads faster",
        "VS Code automatically fixes errors in your code"
      ],
      "a": 1,
      "why": "No more pressing refresh after every change. Turn on Auto Save in VS Code so every edit triggers it.",
      "id": "m5"
    },
    {
      "topic": "starter",
      "ref": "JS §2.2",
      "q": "Which of these is <strong>NOT</strong> an advantage of the starter project over creating files by hand and double-clicking <code>index.html</code>?",
      "opts": [
        "Hot reloading",
        "The files are already created and connected",
        "You no longer need an <code>index.html</code> file",
        "You can install npm packages"
      ],
      "a": 2,
      "why": "Every website still needs HTML; <code>index.html</code> is the entry point. The other three (plus running on a real local server URL) are the advantages.",
      "id": "m6"
    },
    {
      "topic": "vars",
      "ref": "JS §4.1",
      "q": "Which keyword should a <strong>running total</strong> that you add to inside a loop use?",
      "opts": [
        "<code>const</code>",
        "<code>let</code>",
        "Either one works the same",
        "No keyword"
      ],
      "a": 1,
      "why": "It's reassigned with <code>=</code> on every pass, so it must be <code>let</code>. <code>const</code> would throw <code>TypeError: Assignment to constant variable</code>.",
      "id": "m7"
    },
    {
      "topic": "vars",
      "ref": "JS §4.1",
      "q": "What happens when this runs?",
      "code": "const cart = []\ncart.push(\"Pen\")",
      "opts": [
        "TypeError: Assignment to constant variable",
        "It works: <code>cart</code> is now <code>[&quot;Pen&quot;]</code>",
        "<code>cart</code> becomes the string <code>&quot;Pen&quot;</code>",
        "SyntaxError"
      ],
      "a": 1,
      "why": "<code>push</code> changes what's <em>inside</em> the array; it doesn't reassign the variable. Arrays and objects are declared with <code>const</code>.",
      "id": "m8"
    },
    {
      "topic": "vars",
      "ref": "JS §4.2",
      "q": "What does this print?",
      "code": "console.log(typeof(\"42\"))",
      "opts": [
        "<code>number</code>",
        "<code>string</code>",
        "<code>boolean</code>",
        "<code>undefined</code>"
      ],
      "a": 1,
      "why": "The quotes make it text. JavaScript decides the type from the value.",
      "id": "m9"
    },
    {
      "topic": "vars",
      "ref": "JS §4.2",
      "q": "What does this print?",
      "code": "let middleName\nconsole.log(middleName)",
      "opts": [
        "<code>null</code>",
        "<code>undefined</code>",
        "<code>&quot;&quot;</code> (empty string)",
        "An error"
      ],
      "a": 1,
      "why": "<code>undefined</code> means the variable exists but was never given a value. <code>null</code> is something you set on purpose to mean \"does not exist\".",
      "id": "m10"
    },
    {
      "topic": "output",
      "ref": "JS §3",
      "q": "With <code>const name = &quot;Sam&quot;</code> and <code>const n = 3</code>, which line prints <samp>Hi Sam, you have 3 messages</samp>?",
      "opts": [
        "<code>console.log(&quot;Hi ${name}, you have ${n} messages&quot;)</code>",
        "<code>console.log(`Hi ${name}, you have ${n} messages`)</code>",
        "<code>console.log(`Hi $name, you have $n messages`)</code>",
        "<code>console.log(&#x27;Hi {name}, you have {n} messages&#x27;)</code>"
      ],
      "a": 1,
      "why": "Template strings need <strong>backticks</strong> and <code>${ }</code>. With quotes, <code>${name}</code> is printed literally.",
      "id": "m11"
    },
    {
      "topic": "convert",
      "ref": "JS §5.1",
      "q": "The user types <samp>4</samp>. What is <code>typeof(qty)</code>?",
      "code": "const qty = prompt(\"How many?\")",
      "opts": [
        "<code>number</code>",
        "<code>string</code>",
        "<code>boolean</code>",
        "It depends what the user types"
      ],
      "a": 1,
      "why": "<code>prompt()</code> <strong>always</strong> returns a string, even when the user types digits. The same goes for <code>.value</code> from a textbox.",
      "id": "m12"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2",
      "q": "What is the result of <code>&quot;8&quot; + 2</code>?",
      "opts": [
        "<code>10</code>",
        "<code>&quot;82&quot;</code>",
        "<code>&quot;10&quot;</code>",
        "<code>NaN</code>"
      ],
      "a": 1,
      "why": "One side is a string, so <code>+</code> joins (concatenates) instead of adding.",
      "id": "m13"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2",
      "q": "What is <code>parseInt(&quot;12.99&quot;)</code>?",
      "opts": [
        "<code>12</code>",
        "<code>13</code>",
        "<code>12.99</code>",
        "<code>NaN</code>"
      ],
      "a": 0,
      "why": "<code>parseInt</code> cuts off the decimal part; it doesn't round. Use <code>parseFloat</code> to keep decimals.",
      "id": "m14"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2 exam tip",
      "q": "Which is the best way to read a <strong>price</strong> from the user?",
      "opts": [
        "<code>parseInt(prompt(&quot;Price?&quot;))</code>",
        "<code>parseFloat(prompt(&quot;Price?&quot;))</code>",
        "<code>prompt(&quot;Price?&quot;)</code>",
        "<code>prompt(parseFloat(&quot;Price?&quot;))</code>"
      ],
      "a": 1,
      "why": "Money has decimals, so <code>parseFloat</code>. Use <code>parseInt</code> for counts, ages and quantities. Convert at the moment you read the input.",
      "id": "m15"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2 common trap",
      "q": "<code>&quot;9&quot; - 2</code> gives <code>7</code>. So why does the course say to <em>always</em> convert input with <code>parseInt</code>/<code>parseFloat</code>?",
      "opts": [
        "Because <code>-</code> sometimes gives the wrong answer",
        "Because <code>+</code> doesn't convert: with a string it joins text, so <code>&quot;9&quot; + 2</code> is <code>&quot;92&quot;</code>",
        "Because <code>prompt()</code> returns a number but <code>.value</code> returns a string",
        "Because the browser blocks maths on strings"
      ],
      "a": 1,
      "why": "<code>-</code>, <code>*</code> and <code>/</code> happen to convert strings, but <code>+</code> doesn't. Don't rely on it: convert manually, every time.",
      "id": "m16"
    },
    {
      "topic": "cond",
      "ref": "JS §6.1 common trap",
      "q": "Which condition is true when <code>city</code> is Toronto or Ottawa?",
      "opts": [
        "<code>city === &quot;Toronto&quot; || &quot;Ottawa&quot;</code>",
        "<code>city === &quot;Toronto&quot; || city === &quot;Ottawa&quot;</code>",
        "<code>city === (&quot;Toronto&quot; &amp;&amp; &quot;Ottawa&quot;)</code>",
        "<code>city = &quot;Toronto&quot; || city = &quot;Ottawa&quot;</code>"
      ],
      "a": 1,
      "why": "Each side of <code>||</code> needs a full comparison. <code>|| &quot;Ottawa&quot;</code> on its own is always truthy.",
      "id": "m17"
    },
    {
      "topic": "cond",
      "ref": "JS §6.1 common trap",
      "q": "What does <code>if (score = 100) { … }</code> actually do?",
      "opts": [
        "Checks whether score is 100",
        "Sets score to 100 (it assigns, it doesn't compare)",
        "Checks whether score is the string \"100\"",
        "Throws a SyntaxError"
      ],
      "a": 1,
      "why": "<code>=</code> assigns, <code>===</code> compares. The course rule: always <code>===</code>, never <code>=</code> or <code>==</code> in a condition.",
      "id": "m18"
    },
    {
      "topic": "cond",
      "ref": "JS §6.2",
      "q": "What is logged?",
      "code": "const temp = 35\nif (temp > 20) {\n  console.log(\"Warm\")\n} else if (temp > 30) {\n  console.log(\"Hot\")\n} else {\n  console.log(\"Cold\")\n}",
      "opts": [
        "<code>Warm</code>",
        "<code>Hot</code>",
        "<code>Warm</code> and <code>Hot</code>",
        "<code>Cold</code>"
      ],
      "a": 0,
      "why": "Conditions are checked top to bottom and only the <strong>first</strong> true one runs. 35 > 20 is true, so the rest are skipped. To print Hot, put the <code>&gt; 30</code> check first.",
      "id": "m19"
    },
    {
      "topic": "loops",
      "ref": "JS §7",
      "q": "How many times does <code>for (let i = 3; i &lt;= 7; i++)</code> run?",
      "opts": [
        "4",
        "5",
        "7",
        "8"
      ],
      "a": 1,
      "why": "i = 3, 4, 5, 6, 7. With <code>&lt;=</code> the end value is included: 7 − 3 + 1 = 5.",
      "id": "m20"
    },
    {
      "topic": "loops",
      "ref": "JS §7 common trap",
      "q": "Which loop visits every index of <code>arr</code> exactly once?",
      "opts": [
        "<code>for (let i = 0; i &lt;= arr.length; i++)</code>",
        "<code>for (let i = 0; i &lt; arr.length; i++)</code>",
        "<code>for (let i = 1; i &lt; arr.length; i++)</code>",
        "<code>for (let i = 0, i &lt; arr.length, i++)</code>"
      ],
      "a": 1,
      "why": "The last index is <code>length - 1</code>. <code>&lt;=</code> goes one too far, starting at 1 skips the first item, and the parts are separated by <code>;</code> not <code>,</code>.",
      "id": "m21"
    },
    {
      "topic": "objects",
      "ref": "JS §8",
      "q": "Which is correct object syntax?",
      "opts": [
        "<code>{ title = &quot;Dune&quot;; pages = 412 }</code>",
        "<code>{ title: &quot;Dune&quot;, pages: 412 }</code>",
        "<code>[ title: &quot;Dune&quot;, pages: 412 ]</code>",
        "<code>{ title: &quot;Dune&quot;; pages: 412 }</code>"
      ],
      "a": 1,
      "why": "Curly braces, a colon between key and value, and commas between properties.",
      "id": "m22"
    },
    {
      "topic": "objects",
      "ref": "JS §8",
      "q": "What does this print?",
      "code": "const book = { title: \"Dune\", pages: 412 }\nconsole.log(book.author)",
      "opts": [
        "<code>null</code>",
        "<code>undefined</code>",
        "<code>&quot;&quot;</code>",
        "ReferenceError"
      ],
      "a": 1,
      "why": "Reading a property that doesn't exist gives <code>undefined</code>, not an error.",
      "id": "m23"
    },
    {
      "topic": "arrays",
      "ref": "JS §9",
      "q": "What is <code>a[a.length - 1]</code>?",
      "code": "const a = [10, 20, 30]",
      "opts": [
        "<code>30</code>",
        "<code>20</code>",
        "<code>undefined</code>",
        "<code>3</code>"
      ],
      "a": 0,
      "why": "length is 3, so the last index is 2, and a[2] is 30.",
      "id": "m24"
    },
    {
      "topic": "arrays",
      "ref": "JS §9 key idea",
      "q": "What does <code>arr.splice(2, 1)</code> do?",
      "opts": [
        "Removes the items at index 2 and index 1",
        "Removes 1 item, starting at index 2",
        "Removes the value 2 from the array",
        "Inserts the number 2 at index 1"
      ],
      "a": 1,
      "why": "<code>splice(index, howMany)</code>. To delete a specific item you first need its <strong>index</strong>.",
      "id": "m25"
    },
    {
      "topic": "arrays",
      "ref": "JS §9.1 common trap",
      "q": "What does <code>city</code> hold on each pass of <code>for (let city in cities)</code>?",
      "opts": [
        "Each city name",
        "The indexes as strings: <code>&quot;0&quot;</code>, <code>&quot;1&quot;</code>, …",
        "The length of the array",
        "Nothing; it's a SyntaxError"
      ],
      "a": 1,
      "why": "<code>in</code> gives indexes as strings. Use <code>of</code> to get each item.",
      "id": "m26"
    },
    {
      "topic": "aoo",
      "ref": "JS §10",
      "q": "How do you get <code>&quot;Tom&quot;</code>?",
      "code": "const pets = [\n  { name: \"Rex\", age: 3 },\n  { name: \"Tom\", age: 5 }\n]",
      "opts": [
        "<code>pets[1].name</code>",
        "<code>pets.name[1]</code>",
        "<code>pets[2].name</code>",
        "<code>pets.Tom</code>"
      ],
      "a": 0,
      "why": "<code>pets</code> is the array, <code>pets[1]</code> is ONE object, <code>pets[1].name</code> is ONE value.",
      "id": "m27"
    },
    {
      "topic": "aoo",
      "ref": "JS §10.1 pattern 6",
      "q": "To delete the pet named Rex, why do you need a C-style <code>for (let i …)</code> loop instead of <code>for (let pet of pets)</code>?",
      "opts": [
        "for-of loops can't read properties",
        "<code>splice</code> needs the item's index, and only the C-style loop gives you <code>i</code>",
        "for-of loops are slower",
        "<code>splice</code> only works inside an if statement"
      ],
      "a": 1,
      "why": "<code>pets.splice(pet, 1)</code> doesn't work because <code>pet</code> is an object, not a position.",
      "id": "m28"
    },
    {
      "topic": "func",
      "ref": "JS §11.2 common trap",
      "q": "What's wrong with this?",
      "code": "document.querySelector(\"#btnCalc\").addEventListener(\"click\", calc())",
      "opts": [
        "Nothing, it's correct",
        "<code>calc()</code> runs immediately, once, when the page loads, instead of on each click",
        "The event name shouldn't be in quotes",
        "<code>querySelector</code> needs a dot, not a #"
      ],
      "a": 1,
      "why": "Pass the function's <strong>name</strong> without <code>()</code>: <code>addEventListener(&quot;click&quot;, calc)</code>.",
      "id": "m29"
    },
    {
      "topic": "func",
      "ref": "JS §11.2",
      "q": "What does <code>x</code> hold?",
      "code": "const showTotal = (a, b) => {\n  console.log(a + b)\n}\nconst x = showTotal(2, 3)",
      "opts": [
        "<code>5</code>",
        "<code>undefined</code>",
        "<code>&quot;23&quot;</code>",
        "<code>null</code>"
      ],
      "a": 1,
      "why": "<code>console.log</code> only <em>displays</em>. Without <code>return</code>, the caller gets <code>undefined</code> back.",
      "id": "m30"
    },
    {
      "topic": "func",
      "ref": "JS §11.2 common trap",
      "q": "What's wrong with this function?",
      "code": "const sum = (nums) => {\n  let t = 0\n  for (let n of nums) {\n    t = t + n\n    return t\n  }\n}",
      "opts": [
        "Nothing",
        "<code>return</code> is inside the loop, so it exits on the first pass with only the first number",
        "<code>t</code> should be const",
        "Functions can't have loops"
      ],
      "a": 1,
      "why": "Return totals <strong>after</strong> the loop, not inside it.",
      "id": "m31"
    },
    {
      "topic": "scope",
      "ref": "JS §12 common trap",
      "q": "A Like button's function starts with <code>let likes = 0</code>, then adds 1 and shows it. What does the user see after 4 clicks?",
      "opts": [
        "4",
        "1",
        "0",
        "An error"
      ],
      "a": 1,
      "why": "A local variable is recreated every time the function runs, so it's always 0 + 1. Values that must survive between clicks have to be global.",
      "id": "m32"
    },
    {
      "topic": "scope",
      "ref": "JS §12",
      "q": "The global counter is 5. The user reloads the page. What is it now?",
      "opts": [
        "5",
        "0, because reloading reruns app.js from line 1",
        "6",
        "<code>undefined</code>"
      ],
      "a": 1,
      "why": "Globals keep their value between clicks but reset on page reload.",
      "id": "m33"
    },
    {
      "topic": "dom",
      "ref": "JS §13.1",
      "q": "What does <code>document.querySelector(&quot;.card&quot;)</code> return?",
      "opts": [
        "Every element with class card",
        "The <strong>first</strong> element with <code>class=&quot;card&quot;</code>",
        "The element with <code>id=&quot;card&quot;</code>",
        "Every <code>&lt;card&gt;</code> tag"
      ],
      "a": 1,
      "why": "querySelector always returns the first match only. <code>.</code> means class, <code>#</code> means id, no symbol means tag.",
      "id": "m34"
    },
    {
      "topic": "dom",
      "ref": "JS §13.1 key idea",
      "q": "A page has three <code>&lt;button&gt;</code> elements. <code>document.querySelector(&quot;button&quot;).addEventListener(&quot;click&quot;, f)</code> reaches…",
      "opts": [
        "All three buttons",
        "Only the first button",
        "Only the last button",
        "None of them"
      ],
      "a": 1,
      "why": "Give each button a unique <code>id</code> and attach a listener to each <code>#id</code>.",
      "id": "m35"
    },
    {
      "topic": "dom",
      "ref": "CSS §2.2 memorize",
      "q": "Which selector finds <code>&lt;input type=&quot;text&quot; id=&quot;txtAge&quot;/&gt;</code>?",
      "opts": [
        "<code>&quot;.txtAge&quot;</code>",
        "<code>&quot;#txtAge&quot;</code>",
        "<code>&quot;txtAge&quot;</code>",
        "<code>&quot;input#&quot;</code>"
      ],
      "a": 1,
      "why": "In CSS and in querySelector: no symbol = tag, <code>.</code> = class, <code>#</code> = id. In the HTML attribute you write the name without the symbol.",
      "id": "m36"
    },
    {
      "topic": "io",
      "ref": "JS §14.1",
      "q": "How do you read whether a checkbox is ticked, and what type do you get?",
      "opts": [
        "<code>.value</code>, a string",
        "<code>.checked</code>, a boolean",
        "<code>.innerText</code>, a string",
        "<code>.checked</code>, a string"
      ],
      "a": 1,
      "why": "Textboxes and dropdowns use <code>.value</code> (string); checkboxes use <code>.checked</code> (<code>true</code>/<code>false</code>).",
      "id": "m37"
    },
    {
      "topic": "io",
      "ref": "JS §14.2",
      "q": "Which line shows <samp>Hi</samp> inside <code>&lt;p id=&quot;msg&quot;&gt;&lt;/p&gt;</code>?",
      "opts": [
        "<code>document.querySelector(&quot;#msg&quot;).value = &quot;Hi&quot;</code>",
        "<code>document.querySelector(&quot;#msg&quot;).innerText = &quot;Hi&quot;</code>",
        "<code>document.querySelector(&quot;msg&quot;).innerText = &quot;Hi&quot;</code>",
        "<code>msg = &quot;Hi&quot;</code>"
      ],
      "a": 1,
      "why": "A <code>&lt;p&gt;</code> has no <code>.value</code>. Write text with <code>.innerText</code>, and don't forget the <code>#</code>.",
      "id": "m38"
    },
    {
      "topic": "io",
      "ref": "JS §14.2",
      "q": "What's the difference between <code>ul.innerHTML = &quot;&lt;li&gt;A&lt;/li&gt;&quot;</code> and <code>ul.innerHTML += &quot;&lt;li&gt;A&lt;/li&gt;&quot;</code>?",
      "opts": [
        "None",
        "<code>=</code> replaces everything inside; <code>+=</code> adds to the end",
        "<code>+=</code> replaces; <code>=</code> adds",
        "<code>+=</code> is a syntax error"
      ],
      "a": 1,
      "why": "Use <code>innerHTML = &quot;&quot;</code> to clear old results, then <code>+=</code> to add one <code>&lt;li&gt;</code> per item.",
      "id": "m39"
    },
    {
      "topic": "io",
      "ref": "JS §2.3",
      "q": "Why does <code>&lt;script src=&quot;src/app.js&quot;&gt;&lt;/script&gt;</code> go at the <em>end</em> of <code>&lt;body&gt;</code>?",
      "opts": [
        "So the page title loads first",
        "So the HTML elements already exist when the JavaScript looks for them",
        "Because scripts aren't allowed in <code>&lt;head&gt;</code>",
        "So the CSS can't change the JavaScript"
      ],
      "a": 1,
      "why": "If the script ran first, <code>querySelector</code> would find nothing and return <code>null</code>.",
      "id": "m40"
    },
    {
      "topic": "io",
      "ref": "JS §14.4",
      "q": "Which line makes a paragraph's background yellow?",
      "opts": [
        "<code>p.style.background-color = &quot;yellow&quot;</code>",
        "<code>p.style.backgroundColor = &quot;yellow&quot;</code>",
        "<code>p.backgroundColor = &quot;yellow&quot;</code>",
        "<code>p.style = backgroundColor(&quot;yellow&quot;)</code>"
      ],
      "a": 1,
      "why": "CSS property names become camelCase in JavaScript: <code>background-color</code> → <code>backgroundColor</code>.",
      "id": "m41"
    }
  ],
  "trace": [
    {
      "topic": "convert",
      "ref": "JS §5.2",
      "prompts": [
        "6",
        "4"
      ],
      "code": "const a = prompt(\"First number\")\nconst b = prompt(\"Second number\")\nconsole.log(a + b)\nconsole.log(parseInt(a) + parseInt(b))",
      "answer": [
        "64",
        "10"
      ],
      "why": "Both values are strings, so the first log joins them. The second converts first, then adds.",
      "id": "t1"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2 common trap",
      "prompts": [
        "17"
      ],
      "code": "const age = prompt(\"Age\")\nconsole.log(`In 3 years: ${age + 3}`)",
      "answer": [
        "In 3 years: 173"
      ],
      "why": "Template strings don't convert anything. <code>age</code> is <code>&quot;17&quot;</code>, so <code>&quot;17&quot; + 3</code> is <code>&quot;173&quot;</code>.",
      "id": "t2"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2",
      "prompts": [],
      "code": "console.log(parseInt(\"7\" + \"3\") + 1)",
      "answer": [
        "74"
      ],
      "why": "The join happens first (<code>&quot;73&quot;</code>), then it's converted to 73, then + 1 is real addition.",
      "id": "t3"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2",
      "prompts": [],
      "code": "const p = parseInt(\"19.99\")\nconst q = parseFloat(\"19.99\")\nconsole.log(p)\nconsole.log(q)",
      "answer": [
        "19",
        "19.99"
      ],
      "why": "<code>parseInt</code> cuts off the decimal (no rounding). <code>parseFloat</code> keeps it.",
      "id": "t4"
    },
    {
      "topic": "convert",
      "ref": "JS §5.2",
      "prompts": [],
      "code": "console.log(parseInt(\"ten\") + 5)",
      "answer": [
        "NaN"
      ],
      "why": "<code>parseInt(&quot;ten&quot;)</code> fails and gives <code>NaN</code> (Not a Number). Any maths with NaN gives NaN.",
      "id": "t5"
    },
    {
      "topic": "output",
      "ref": "JS §3",
      "prompts": [],
      "code": "const item = \"Pen\"\nconst price = 2\nconst qty = 3\nconsole.log(`${qty} x ${item} = $${price * qty}`)",
      "answer": [
        "3 x Pen = $6"
      ],
      "why": "The first <code>$</code> in <code>$${…}</code> is a plain dollar sign; <code>${price * qty}</code> is evaluated first, then inserted.",
      "id": "t6"
    },
    {
      "topic": "cond",
      "ref": "JS §6.2",
      "prompts": [],
      "code": "const score = 65\nif (score >= 50) {\n  console.log(\"Pass\")\n} else if (score >= 60) {\n  console.log(\"Good\")\n} else {\n  console.log(\"Fail\")\n}",
      "answer": [
        "Pass"
      ],
      "why": "65 >= 50 is true, so the first block runs and everything else is skipped, even though 65 >= 60 is also true.",
      "id": "t7"
    },
    {
      "topic": "cond",
      "ref": "JS §6.2",
      "prompts": [],
      "code": "const province = \"yukon\"\nlet tax = 0\nif (province === \"ontario\") {\n  tax = 0.13\n} else if (province === \"quebec\" || province === \"yukon\") {\n  tax = 0.15\n} else {\n  tax = 0.05\n}\nconsole.log(tax)",
      "answer": [
        "0.15"
      ],
      "why": "The second condition is true because the right-hand side of <code>||</code> matches.",
      "id": "t8"
    },
    {
      "topic": "cond",
      "ref": "JS §6.1",
      "prompts": [
        "5"
      ],
      "code": "const n = prompt(\"Number\")\nif (n === 5) {\n  console.log(\"five\")\n} else {\n  console.log(\"not five\")\n}",
      "answer": [
        "not five"
      ],
      "why": "<code>===</code> checks value <strong>and</strong> type. <code>n</code> is the string <code>&quot;5&quot;</code>, not the number 5. <code>parseInt</code> would fix it.",
      "id": "t9"
    },
    {
      "topic": "loops",
      "ref": "JS §7",
      "prompts": [],
      "code": "for (let i = 1; i < 10; i = i + 3) {\n  console.log(i)\n}",
      "answer": [
        "1",
        "4",
        "7"
      ],
      "why": "i goes 1, 4, 7, then 10, and 10 < 10 is false, so the loop stops.",
      "id": "t10"
    },
    {
      "topic": "loops",
      "ref": "JS §7",
      "prompts": [],
      "code": "let total = 0\nfor (let i = 1; i <= 4; i++) {\n  total = total + i\n}\nconsole.log(total)",
      "answer": [
        "10"
      ],
      "why": "1 + 2 + 3 + 4. The log is after the loop, so it prints once.",
      "id": "t11"
    },
    {
      "topic": "arrays",
      "ref": "JS §9",
      "prompts": [],
      "code": "const c = [\"red\", \"green\", \"blue\", \"pink\"]\nc.splice(1, 2)\nc.push(\"gold\")\nconsole.log(c.length)\nconsole.log(c[1])",
      "answer": [
        "3",
        "pink"
      ],
      "why": "splice(1, 2) removes green and blue → [red, pink]. push adds gold → [red, pink, gold].",
      "id": "t12"
    },
    {
      "topic": "arrays",
      "ref": "JS §7 common trap",
      "prompts": [],
      "code": "const nums = [3, 8, 1]\nconsole.log(nums[nums.length])",
      "answer": [
        "undefined"
      ],
      "why": "length is 3 but the last index is 2. Index 3 doesn't exist.",
      "id": "t13"
    },
    {
      "topic": "objects",
      "ref": "JS §8",
      "prompts": [],
      "code": "const s = { name: \"Peter\", courses: [\"Web Programming Principles\", \"IPC144\"] }\ns.courses.push(\"WEB222\")\nconsole.log(s.courses.length)\nconsole.log(s.courses[2])\nconsole.log(s.age)",
      "answer": [
        "3",
        "WEB222",
        "undefined"
      ],
      "why": "A property can hold an array; <code>s.courses[2]</code> is the third course. <code>age</code> was never defined.",
      "id": "t14"
    },
    {
      "topic": "vars",
      "ref": "JS §4.2",
      "prompts": [],
      "code": "console.log(typeof(3.14))\nconsole.log(typeof(true))\nconsole.log(typeof(\"false\"))",
      "answer": [
        "number",
        "boolean",
        "string"
      ],
      "why": "All numbers are <code>number</code>. The quotes make <code>&quot;false&quot;</code> a string.",
      "id": "t15"
    },
    {
      "topic": "aoo",
      "ref": "JS §10.1",
      "prompts": [],
      "code": "const cart = [\n  { name: \"Pen\", price: 2, qty: 3 },\n  { name: \"Book\", price: 10, qty: 1 },\n  { name: \"Bag\", price: 25, qty: 2 }\n]\nlet total = 0\nfor (let item of cart) {\n  if (item.qty > 1) {\n    total = total + item.price * item.qty\n  }\n}\nconsole.log(`Total: ${total}`)",
      "answer": [
        "Total: 56"
      ],
      "why": "Only Pen (2 × 3 = 6) and Bag (25 × 2 = 50) have qty > 1.",
      "id": "t16"
    },
    {
      "topic": "aoo",
      "ref": "JS §10.1 pattern 5",
      "prompts": [],
      "code": "const players = [\n  { name: \"Ana\", goals: 4 },\n  { name: \"Bo\", goals: 9 },\n  { name: \"Cy\", goals: 7 }\n]\nlet best = players[0]\nfor (let p of players) {\n  if (p.goals > best.goals) {\n    best = p\n  }\n}\nconsole.log(best.name)",
      "answer": [
        "Bo"
      ],
      "why": "This is the find-the-max pattern: start with the first object, replace it whenever you find a bigger one.",
      "id": "t17"
    },
    {
      "topic": "func",
      "ref": "JS §11.2",
      "prompts": [],
      "code": "const double = (x) => {\n  return x * 2\n}\nconst show = (x) => {\n  console.log(x * 2)\n}\nconst a = double(5)\nconst b = show(5)\nconsole.log(a)\nconsole.log(b)",
      "answer": [
        "10",
        "10",
        "undefined"
      ],
      "why": "<code>show(5)</code> logs 10 as it runs. Then <code>a</code> is 10 (returned), and <code>b</code> is <code>undefined</code> because show doesn't return anything.",
      "id": "t18"
    },
    {
      "topic": "func",
      "ref": "JS §11.2",
      "prompts": [],
      "code": "const firstBig = (arr) => {\n  for (let n of arr) {\n    if (n > 10) {\n      return n\n    }\n  }\n  return -1\n}\nconsole.log(firstBig([4, 15, 30]))\nconsole.log(firstBig([1, 2]))",
      "answer": [
        "15",
        "-1"
      ],
      "why": "<code>return</code> ends the function immediately, so 30 is never reached. With no match, the loop finishes and <code>return -1</code> runs.",
      "id": "t19"
    },
    {
      "topic": "scope",
      "ref": "JS §12",
      "prompts": [],
      "code": "let total = 0\nconst addFive = () => {\n  let bonus = 0\n  bonus = bonus + 5\n  total = total + 5\n  console.log(`${bonus} ${total}`)\n}\naddFive()\naddFive()",
      "answer": [
        "5 5",
        "5 10"
      ],
      "why": "<code>bonus</code> is local: recreated as 0 every call. <code>total</code> is global: it keeps its value between calls.",
      "id": "t20"
    }
  ],
  "fill": [
    {
      "topic": "convert",
      "ref": "JS §5",
      "title": "Price × quantity from prompt",
      "task": "Ask for a price (can have decimals) and a quantity (whole number), then log the total.",
      "tpl": "const price = ⟦0⟧(prompt(\"Enter the price\"))\nconst qty = ⟦1⟧(prompt(\"Enter the quantity\"))\nconsole.log(`Total: $⟦2⟧`)",
      "blanks": [
        [
          "parseFloat"
        ],
        [
          "parseInt"
        ],
        [
          "${price * qty}",
          "${qty * price}",
          "${price*qty}",
          "${qty*price}"
        ]
      ],
      "id": "f1"
    },
    {
      "topic": "cond",
      "ref": "JS §6",
      "title": "Teenager check",
      "task": "Log <samp>Teen</samp> when age is between 13 and 19 <em>inclusive</em>.",
      "tpl": "if (age ⟦0⟧ 13 ⟦1⟧ age ⟦2⟧ 19) {\n  console.log(\"Teen\")\n}",
      "blanks": [
        [
          ">="
        ],
        [
          "&&"
        ],
        [
          "<="
        ]
      ],
      "id": "f2"
    },
    {
      "topic": "loops",
      "ref": "JS §7, §9.1",
      "title": "Numbered list of cities",
      "task": "Log <samp>1. Tokyo</samp>, <samp>2. Paris</samp>, <samp>3. Rio</samp> using a C-style loop.",
      "tpl": "const cities = [\"Tokyo\", \"Paris\", \"Rio\"]\nfor (let i = ⟦0⟧; i ⟦1⟧ cities⟦2⟧; i⟦3⟧) {\n  console.log(`${i ⟦4⟧}. ${cities⟦5⟧}`)\n}",
      "blanks": [
        [
          "0"
        ],
        [
          "<"
        ],
        [
          ".length"
        ],
        [
          "++",
          "= i + 1",
          "+= 1"
        ],
        [
          "+ 1",
          "+1"
        ],
        [
          "[i]"
        ]
      ],
      "id": "f3"
    },
    {
      "topic": "aoo",
      "ref": "JS §10.1 pattern 2",
      "title": "Cart total",
      "task": "Add up price × qty for every item in the cart.",
      "tpl": "⟦0⟧ total = 0\nfor (let item ⟦1⟧ cart) {\n  total = total + ⟦2⟧ * ⟦3⟧\n}\nconsole.log(`Total: ${total}`)",
      "blanks": [
        [
          "let"
        ],
        [
          "of"
        ],
        [
          "item.price",
          "item.qty"
        ],
        [
          "item.qty",
          "item.price"
        ]
      ],
      "distinct": [
        2,
        3
      ],
      "id": "f4"
    },
    {
      "topic": "aoo",
      "ref": "JS §10.1 pattern 6",
      "title": "Delete by property",
      "task": "Remove the product named <samp>Bag</samp> from <code>products</code>.",
      "tpl": "for (let i = 0; i < products.length; i++) {\n  if (⟦0⟧ ⟦1⟧ \"Bag\") {\n    products.⟦2⟧(⟦3⟧, ⟦4⟧)\n  }\n}",
      "blanks": [
        [
          "products[i].name"
        ],
        [
          "==="
        ],
        [
          "splice"
        ],
        [
          "i"
        ],
        [
          "1"
        ]
      ],
      "id": "f5"
    },
    {
      "topic": "func",
      "ref": "JS §11.2",
      "title": "Function with parameters and return",
      "task": "Write a function that returns the area of a rectangle, then use it for a 3 × 4 rectangle.",
      "tpl": "const area = ⟦0⟧ => {\n  ⟦1⟧ w * h\n}\nconst a = ⟦2⟧\nconsole.log(a)   // 12",
      "blanks": [
        [
          "(w, h)",
          "(w,h)"
        ],
        [
          "return"
        ],
        [
          "area(3, 4)",
          "area(3,4)",
          "area(4, 3)",
          "area(4,3)"
        ]
      ],
      "id": "f6"
    },
    {
      "topic": "dom",
      "ref": "JS §13.2 memorize",
      "title": "Wire up a button",
      "task": "Run <code>sayHi</code> when <code>&lt;button id=\"btnHello\"&gt;</code> is clicked.",
      "tpl": "document.⟦0⟧(\"⟦1⟧\").⟦2⟧(\"⟦3⟧\", ⟦4⟧)",
      "blanks": [
        [
          "querySelector"
        ],
        [
          "#btnHello"
        ],
        [
          "addEventListener"
        ],
        [
          "click"
        ],
        [
          "sayHi"
        ]
      ],
      "id": "f7"
    },
    {
      "topic": "io",
      "ref": "JS §15.1",
      "title": "Read, convert, write, clear",
      "task": "Read a °C temperature from <code>#txtTemp</code>, show °F in <code>#result</code>, then clear the textbox.",
      "tpl": "const convert = () => {\n  const c = parseFloat(document.querySelector(\"#txtTemp\")⟦0⟧)\n  const f = c * 9 / 5 + 32\n  document.querySelector(\"#result\")⟦1⟧ = `${f} °F`\n  document.querySelector(\"#txtTemp\").value = ⟦2⟧\n}",
      "blanks": [
        [
          ".value"
        ],
        [
          ".innerText",
          ".textContent",
          ".innerHTML"
        ],
        [
          "\"\"",
          "''"
        ]
      ],
      "id": "f8"
    },
    {
      "topic": "io",
      "ref": "JS §14.1",
      "title": "Member discount from a checkbox",
      "task": "Members (checkbox <code>#cbMember</code>) get 20% off.",
      "tpl": "const isMember = document.querySelector(\"#cbMember\")⟦0⟧\nlet price = 100\nif (isMember ⟦1⟧ ⟦2⟧) {\n  price = price ⟦3⟧\n}",
      "blanks": [
        [
          ".checked"
        ],
        [
          "==="
        ],
        [
          "true"
        ],
        [
          "* 0.8",
          "*0.8",
          "* .8",
          "*.8",
          "* 0.80",
          "*0.80"
        ]
      ],
      "id": "f9"
    },
    {
      "topic": "io",
      "ref": "JS §14.3",
      "title": "Generate a list from an array",
      "task": "Show every student's name as an <code>&lt;li&gt;</code> in <code>#list</code>, clearing old results first.",
      "tpl": "const ul = document.querySelector(\"#list\")\nul.innerHTML = ⟦0⟧\nfor (let s of students) {\n  ul.innerHTML ⟦1⟧ `<li>${⟦2⟧}</li>`\n}",
      "blanks": [
        [
          "\"\"",
          "''"
        ],
        [
          "+="
        ],
        [
          "s.name"
        ]
      ],
      "id": "f10"
    },
    {
      "topic": "scope",
      "ref": "JS §12",
      "title": "A like counter that survives clicks",
      "task": "Count likes since the page loaded.",
      "tpl": "⟦0⟧ likes = 0   // declared outside the function\n\nconst like = () => {\n  likes = likes ⟦1⟧\n  document.querySelector(\"#likeCount\").innerText = `${likes} likes`\n}\ndocument.querySelector(\"#btnLike\").addEventListener(\"click\", ⟦2⟧)",
      "blanks": [
        [
          "let"
        ],
        [
          "+ 1",
          "+1"
        ],
        [
          "like"
        ]
      ],
      "id": "f11"
    },
    {
      "topic": "io",
      "ref": "JS §15.2",
      "title": "Read a dropdown",
      "task": "Add or subtract depending on the dropdown <code>#selOp</code>.",
      "tpl": "const op = document.querySelector(\"#selOp\")⟦0⟧\nlet result = 0\nif (op ⟦1⟧ \"Add\") {\n  result = num1 + num2\n} ⟦2⟧ (op === \"Subtract\") {\n  result = num1 - num2\n}",
      "blanks": [
        [
          ".value"
        ],
        [
          "==="
        ],
        [
          "else if"
        ]
      ],
      "id": "f12"
    }
  ],
  "explain": [
    {
      "topic": "web",
      "ref": "JS §1",
      "q": "Explain what it means that JavaScript runs <em>in response to user actions</em>. Give three examples: a user action, and the JavaScript that could run because of it.",
      "points": [
        {
          "t": "The action triggers a function, which runs its logic and updates the page",
          "kw": [
            "trigger",
            "event",
            "listen",
            "respon",
            "call",
            "run"
          ],
          "min": 1
        },
        {
          "t": "Three different user actions (click, type, select, tick, hover…)",
          "kw": [
            "click",
            "typ(e|ing)",
            "select|choos",
            "check|tick",
            "hover",
            "scroll",
            "submit",
            "press|key",
            "swip",
            "drag"
          ],
          "min": 3
        },
        {
          "t": "What the JavaScript does for each (calculate, show, filter, add to cart…)",
          "kw": [
            "calculat",
            "show|display",
            "filter",
            "add",
            "search|autocomplete|suggest",
            "updat",
            "chang",
            "remov|delet",
            "load|fetch"
          ],
          "min": 3
        }
      ],
      "model": "<p>Most JavaScript in a web app waits for the user. The user does something to an HTML element, that event triggers a function, the function runs its logic, and the page updates.</p><ul><li><strong>Typing</strong> an address → JS searches a database and suggests matching addresses.</li><li><strong>Selecting</strong> a province from a dropdown → JS calculates and shows the shipping cost.</li><li><strong>Clicking</strong> “Add to cart” → JS pushes the product object into the cart array and updates the total.</li></ul>",
      "id": "e1",
      "marks": 3
    },
    {
      "topic": "starter",
      "ref": "JS §2.1",
      "q": "You download the course's Vite starter project. What must be installed on your computer, which terminal commands do you run the first time (in order), and what does each one do? What changes when you come back the next day?",
      "points": [
        {
          "t": "Node.js must be installed (it includes npm)",
          "kw": [
            "node"
          ],
          "min": 1
        },
        {
          "t": "<code>npm install</code> downloads the packages / creates node_modules",
          "kw": [
            "npm install"
          ],
          "min": 1
        },
        {
          "t": "<code>npm run dev</code> starts the app and prints a URL to open",
          "kw": [
            "npm run dev"
          ],
          "min": 1
        },
        {
          "t": "Next day: skip npm install, only run npm run dev",
          "kw": [
            "next day|later|again|come back|second time|after that",
            "only|skip|don.t need|no need|just"
          ],
          "min": 2
        }
      ],
      "model": "<p>Install <strong>Node.js</strong>, which includes npm. Open the folder in VS Code and a terminal, then:</p><ol><li><code>npm install</code>: downloads the packages the project needs and creates the <code>node_modules</code> folder. First time only.</li><li><code>npm run dev</code>: starts the app on a local server and prints a URL such as <code>http://localhost:5173</code>, which you open in the browser.</li></ol><p>Next day, <code>node_modules</code> already exists, so skip <code>npm install</code> and only run <code>npm run dev</code>.</p>",
      "id": "e2",
      "marks": 4
    },
    {
      "topic": "starter",
      "ref": "JS §2.2",
      "q": "Give three advantages of using the starter project instead of creating the files yourself and double-clicking <code>index.html</code>.",
      "points": [
        {
          "t": "Hot reloading: save → code reruns and the browser refreshes itself",
          "kw": [
            "hot",
            "reload|refresh|automatic"
          ],
          "min": 1
        },
        {
          "t": "The structure is set up and the files are already connected",
          "kw": [
            "structure",
            "already",
            "connect",
            "set up|setup",
            "linked"
          ],
          "min": 1
        },
        {
          "t": "npm packages, or it runs on a real local server URL",
          "kw": [
            "packag",
            "librar",
            "server",
            "url",
            "localhost"
          ],
          "min": 1
        }
      ],
      "model": "<ul><li><strong>Hot reloading</strong>: when you save, Vite reruns the code and the browser refreshes by itself.</li><li><strong>Ready-made structure</strong>: <code>index.html</code>, <code>src/app.js</code> and <code>src/styles.css</code> already exist and are connected.</li><li>You can install <strong>npm packages</strong> (pre-built libraries), and the app runs on a <strong>real local web server</strong> URL like a real website.</li></ul>",
      "id": "e3",
      "marks": 3
    },
    {
      "topic": "vars",
      "ref": "JS §4.1",
      "q": "Explain the difference between <code>const</code> and <code>let</code>. When does the course say to use each? Why can an array declared with <code>const</code> still have items pushed into it?",
      "points": [
        {
          "t": "const can't be reassigned; let can",
          "kw": [
            "reassign|change|can.t be|cannot be|can be"
          ],
          "min": 1
        },
        {
          "t": "Use const by default",
          "kw": [
            "default|usually|most of the time|always start|unless"
          ],
          "min": 1
        },
        {
          "t": "Use let only when you reassign with = (counter, total, loop i, value set in an if)",
          "kw": [
            "counter|total|loop|\\bi\\b|if"
          ],
          "min": 1
        },
        {
          "t": "push changes the contents, not the variable itself",
          "kw": [
            "content|inside|doesn.t reassign|does not reassign|not reassign|same array|reference"
          ],
          "min": 1
        }
      ],
      "model": "<p><code>const</code> variables can't be reassigned with <code>=</code>; <code>let</code> variables can. Use <code>const</code> by default and switch to <code>let</code> only when you will reassign the variable later: a running total, a counter, a loop variable <code>i</code>, or a value set inside an if/else.</p><p><code>const cart = []</code> then <code>cart.push(…)</code> is fine, because <code>push</code> changes what is <em>inside</em> the array; it never reassigns <code>cart</code> to a different value.</p>",
      "id": "e4",
      "marks": 4
    },
    {
      "topic": "convert",
      "ref": "JS §5",
      "q": "A student writes <code>const a = prompt(\"A\")</code>, <code>const b = prompt(\"B\")</code>, <code>console.log(a + b)</code>. The user types 2 and 3 and sees <samp>23</samp>. Explain why, explain the fix, and explain the difference between <code>parseInt</code> and <code>parseFloat</code>.",
      "points": [
        {
          "t": "prompt() always returns a string",
          "kw": [
            "string|text"
          ],
          "min": 1
        },
        {
          "t": "+ with strings joins/concatenates instead of adding",
          "kw": [
            "join|concaten|glue|combin|stick"
          ],
          "min": 1
        },
        {
          "t": "Fix: convert immediately with parseInt/parseFloat",
          "kw": [
            "parseint|parsefloat"
          ],
          "min": 1
        },
        {
          "t": "parseInt = whole number (cuts decimals); parseFloat keeps decimals",
          "kw": [
            "whole|integer|cut|drop|decimal"
          ],
          "min": 1
        }
      ],
      "model": "<p><code>prompt()</code> always returns a <strong>string</strong>, so <code>a</code> is <code>\"2\"</code> and <code>b</code> is <code>\"3\"</code>. With a string, <code>+</code> joins text, so the result is <code>\"23\"</code>.</p><p>Fix: convert at the moment you read the input, e.g. <code>const a = parseInt(prompt(\"A\"))</code>. Then <code>a + b</code> is 5.</p><p><code>parseInt</code> gives a whole number and cuts off any decimal (<code>parseInt(\"3.9\")</code> is 3). <code>parseFloat</code> keeps decimals (3.9). Use parseInt for counts and ages, parseFloat for money and measurements.</p>",
      "id": "e5",
      "marks": 4
    },
    {
      "topic": "cond",
      "ref": "JS §6.1",
      "q": "Why does the course require <code>===</code> in conditions instead of <code>=</code> or <code>==</code>? What actually happens in <code>if (name = \"Peter\")</code>?",
      "points": [
        {
          "t": "= assigns a value; it doesn't compare",
          "kw": [
            "assign|sets|set"
          ],
          "min": 1
        },
        {
          "t": "=== compares value AND type",
          "kw": [
            "type"
          ],
          "min": 1
        },
        {
          "t": "== is avoided: it converts types and causes bugs",
          "kw": [
            "==|double|loose|convert|bug"
          ],
          "min": 1
        },
        {
          "t": "The if sets name to \"Peter\" (overwrites it) instead of checking",
          "kw": [
            "overwrite|always|becomes|changes|true|peter"
          ],
          "min": 1
        }
      ],
      "model": "<p><code>=</code> assigns, <code>===</code> compares, checking both value and type. <code>==</code> works sometimes but quietly converts types, which causes bugs later, so the course rule is always <code>===</code>.</p><p><code>if (name = \"Peter\")</code> doesn't check anything: it <strong>sets</strong> <code>name</code> to \"Peter\", overwriting the real value, and the if runs as if the condition were true.</p>",
      "id": "e6",
      "marks": 4
    },
    {
      "topic": "aoo",
      "ref": "JS §9.1, §10.1",
      "q": "Explain the difference between a <code>for…of</code> loop and a C-style <code>for (let i = 0; …)</code> loop. For each, describe a shopping-cart task where it's the right choice.",
      "points": [
        {
          "t": "for-of gives you each item (object) directly, no index",
          "kw": [
            "item|object|each|element|value"
          ],
          "min": 1
        },
        {
          "t": "C-style gives you the position/index i",
          "kw": [
            "index|position|\\bi\\b"
          ],
          "min": 1
        },
        {
          "t": "for-of task: print, sum a total, count, filter",
          "kw": [
            "print|log|sum|total|count|filter|display|show"
          ],
          "min": 1
        },
        {
          "t": "C-style task: delete with splice(i, 1), or replace arr[i]",
          "kw": [
            "splice|delete|remov|replac"
          ],
          "min": 1
        }
      ],
      "model": "<p><code>for (let item of cart)</code> gives you each object directly, with no index. Use it to <strong>read</strong>: print every item, add up a total, count or filter items.</p><p><code>for (let i = 0; i &lt; cart.length; i++)</code> gives you the <strong>position</strong> <code>i</code>. Use it when the index matters: deleting an item with <code>cart.splice(i, 1)</code>, replacing <code>cart[i] = …</code>, or printing the item number.</p>",
      "id": "e7",
      "marks": 4
    },
    {
      "topic": "func",
      "ref": "JS §11.2",
      "q": "What is the difference between ending a function with <code>return total</code> and with <code>console.log(total)</code>? Why must <code>return</code> come after a loop, not inside it?",
      "points": [
        {
          "t": "return sends the value back to the caller, who can store or use it",
          "kw": [
            "back|caller|store|use it|variable"
          ],
          "min": 1
        },
        {
          "t": "console.log only displays it",
          "kw": [
            "display|print|show|console"
          ],
          "min": 1
        },
        {
          "t": "Without return, the caller gets undefined",
          "kw": [
            "undefined"
          ],
          "min": 1
        },
        {
          "t": "return ends the function immediately, so inside a loop it exits on the first pass",
          "kw": [
            "first|immediately|stop|exit|end"
          ],
          "min": 1
        }
      ],
      "model": "<p><code>return total</code> sends the value back to whoever called the function, so they can store it: <code>const t = getTotal(cart)</code>. <code>console.log(total)</code> only displays it, and the caller gets <code>undefined</code>.</p><p><code>return</code> also ends the function immediately. Inside a loop it would exit on the first pass with only the first item counted, so return totals <strong>after</strong> the loop.</p>",
      "id": "e8",
      "marks": 4
    },
    {
      "topic": "scope",
      "ref": "JS §12",
      "q": "Explain global vs local scope using a click counter as your example. Where must the counter be declared, with which keyword, and why? What happens to it when the page reloads?",
      "points": [
        {
          "t": "Local = declared inside a function; recreated every time it runs",
          "kw": [
            "inside",
            "recreat|reset|every time|each time|start"
          ],
          "min": 2
        },
        {
          "t": "Global = declared outside all functions; shared and keeps its value between clicks",
          "kw": [
            "outside|top|global"
          ],
          "min": 1
        },
        {
          "t": "The counter must be global with let (inside, it would always show 1)",
          "kw": [
            "let"
          ],
          "min": 1
        },
        {
          "t": "Reloading reruns app.js, so it resets to 0",
          "kw": [
            "reload|refresh",
            "0|zero|reset|start"
          ],
          "min": 2
        }
      ],
      "model": "<p>A <strong>local</strong> variable is declared inside a function: only that function can see it, and it is recreated every time the function runs. A <strong>global</strong> variable is declared outside all functions: every function can read and change it, and it keeps its value between clicks.</p><p>The counter must be global, <code>let counter = 0</code> at the top of the file (<code>let</code> because it is reassigned). If it were inside the click function it would be reset to 0 on every click, so the user would always see 1.</p><p>Reloading the page reruns app.js from line 1, so the counter starts at 0 again.</p>",
      "id": "e9",
      "marks": 4
    },
    {
      "topic": "dom",
      "ref": "JS §13.1",
      "q": "What does <code>document.querySelector()</code> do? Show how to select an element by tag, by class and by id, and explain why the course recommends giving each button its own id.",
      "points": [
        {
          "t": "Finds an element on the page and returns a reference to it (to read, change or listen to)",
          "kw": [
            "find|search|select|get|return",
            "element|reference"
          ],
          "min": 2
        },
        {
          "t": "Tag: no symbol, e.g. \"button\"; class: \".name\"",
          "kw": [
            "\"button\"|'button'|\\(\"p\"\\)|tag",
            "\\.\\w|dot|period"
          ],
          "min": 2
        },
        {
          "t": "Id: \"#name\"",
          "kw": [
            "#|hash|pound"
          ],
          "min": 1
        },
        {
          "t": "It returns only the FIRST match, so several buttons need unique ids",
          "kw": [
            "first|only one"
          ],
          "min": 1
        }
      ],
      "model": "<p><code>document.querySelector()</code> finds one element on the page using CSS selector syntax and gives you a reference to it, so your code can read it, change it, or listen for events on it.</p><ul><li>Tag: <code>document.querySelector(\"button\")</code></li><li>Class: <code>document.querySelector(\".highlight\")</code></li><li>Id: <code>document.querySelector(\"#btnAdd\")</code></li></ul><p>It always returns the <strong>first</strong> match only. With four buttons, <code>\"button\"</code> can only ever reach the first, so give each button a unique id and select it with <code>#</code>.</p>",
      "id": "e10",
      "marks": 4
    },
    {
      "topic": "dom",
      "ref": "JS §13.2",
      "q": "Explain this line piece by piece: <code>document.querySelector(\"#btnAdd\").addEventListener(\"click\", addItem)</code>. What would change if it ended with <code>addItem()</code> instead?",
      "points": [
        {
          "t": "querySelector(\"#btnAdd\") finds the element with id btnAdd",
          "kw": [
            "btnadd|id"
          ],
          "min": 1
        },
        {
          "t": "addEventListener waits/listens for an event on it",
          "kw": [
            "listen|wait|watch|attach|event"
          ],
          "min": 1
        },
        {
          "t": "\"click\" is the event; addItem is the function that runs on each click",
          "kw": [
            "click",
            "addItem|function"
          ],
          "min": 2
        },
        {
          "t": "With () it runs once immediately when the page loads, not on click",
          "kw": [
            "immediately|right away|straight away|once|page load|load"
          ],
          "min": 1
        }
      ],
      "model": "<ol><li><code>document.querySelector(\"#btnAdd\")</code> finds the element with <code>id=\"btnAdd\"</code>.</li><li><code>.addEventListener(…)</code> tells it to wait for an event.</li><li><code>\"click\"</code> is the event name, as a string.</li><li><code>addItem</code> is the function to run every time the click happens: its name, with no <code>()</code>.</li></ol><p>With <code>addItem()</code>, the function would run <strong>immediately, once, as the page loads</strong>, and its result (<code>undefined</code>) would be passed as the listener, so clicking would do nothing.</p>",
      "id": "e11",
      "marks": 4
    },
    {
      "topic": "io",
      "ref": "JS §14",
      "q": "Compare <code>.value</code>, <code>.checked</code>, <code>.innerText</code> and <code>.innerHTML</code>. For each, say which elements it's used on, whether you read or write with it, and what kind of data is involved.",
      "points": [
        {
          "t": ".value: read (or clear) a textbox or dropdown; always a string",
          "kw": [
            "value"
          ],
          "min": 1
        },
        {
          "t": ".checked: read a checkbox; boolean true/false",
          "kw": [
            "checked|checkbox",
            "boolean|true|false"
          ],
          "min": 2
        },
        {
          "t": ".innerText: write text into p, h1, li, span…",
          "kw": [
            "innertext"
          ],
          "min": 1
        },
        {
          "t": ".innerHTML: write HTML tags into a container (+= appends)",
          "kw": [
            "innerhtml",
            "tag|html|li|element"
          ],
          "min": 2
        }
      ],
      "model": "<ul><li><code>.value</code>: <strong>read</strong> (or clear with <code>= \"\"</code>) what's in a textbox or a dropdown. Always a <strong>string</strong>, so convert numbers.</li><li><code>.checked</code>: <strong>read</strong> a checkbox. Gives a <strong>boolean</strong>.</li><li><code>.innerText</code>: <strong>write</strong> text into a <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>, <code>&lt;li&gt;</code>, <code>&lt;span&gt;</code>…</li><li><code>.innerHTML</code>: <strong>write HTML tags</strong> into a container to generate elements; <code>=</code> replaces, <code>+=</code> appends, <code>= \"\"</code> clears.</li></ul><p>An <code>&lt;input/&gt;</code> has no inner text, and a <code>&lt;p&gt;</code> has no <code>.value</code>.</p>",
      "id": "e12",
      "marks": 4
    },
    {
      "topic": "io",
      "ref": "JS §2.3",
      "q": "Why is the <code>&lt;script&gt;</code> tag placed at the end of <code>&lt;body&gt;</code>? What would go wrong if it were in the <code>&lt;head&gt;</code> and the code used <code>querySelector</code>?",
      "points": [
        {
          "t": "The page is read top to bottom; JS runs when it is reached",
          "kw": [
            "top|order|reached|read|load"
          ],
          "min": 1
        },
        {
          "t": "At the end, the HTML elements already exist when JS looks for them",
          "kw": [
            "exist|already|loaded|created"
          ],
          "min": 1
        },
        {
          "t": "In the head, querySelector finds nothing (null) → error",
          "kw": [
            "null|nothing|error|can.t find|cannot find|not found|undefined"
          ],
          "min": 1
        }
      ],
      "model": "<p>The browser builds the page top to bottom and runs a script as soon as it reaches it. At the end of <code>&lt;body&gt;</code>, every element above it already exists, so <code>querySelector</code> can find them.</p><p>In the <code>&lt;head&gt;</code>, the body hasn't been built yet: <code>querySelector(\"#btnAdd\")</code> returns <code>null</code>, and <code>.addEventListener</code> on null throws an error.</p>",
      "id": "e13",
      "marks": 3
    }
  ],
  "code": [
    {
      "id": "c-greet",
      "topic": [
        "dom",
        "io"
      ],
      "level": "Warm-up",
      "title": "Greeting",
      "task": "<p>When the user clicks <strong>Greet</strong>, show <samp>Welcome, NAME!</samp> in the paragraph, then clear the textbox.</p>",
      "html": "<label>Your name</label>\n<input type=\"text\" id=\"txtName\"/>\n<button id=\"btnGreet\">Greet</button>\n<p id=\"greeting\"></p>",
      "hints": [
        "Recipe steps 2, 3, 6, 7, 8: write a function, read <code>.value</code>, write <code>.innerText</code>, clear with <code>.value = \"\"</code>, then <code>addEventListener</code>.",
        "<pre>const greet = () =&gt; {\n  const name = …\n  document.querySelector(\"#greeting\").innerText = `…`\n  …\n}\ndocument.querySelector(…).addEventListener(\"click\", greet)</pre>"
      ],
      "rubric": [
        "Reads the textbox with .value",
        "Writes the message with .innerText and a template string",
        "Clears the textbox",
        "addEventListener(\"click\", greet) with no ()"
      ],
      "model": "const greet = () => {\n  const name = document.querySelector(\"#txtName\").value\n  document.querySelector(\"#greeting\").innerText = `Welcome, ${name}!`\n  document.querySelector(\"#txtName\").value = \"\"\n}\ndocument.querySelector(\"#btnGreet\").addEventListener(\"click\", greet)",
      "tests": [
        {
          "name": "Priya clicks Greet",
          "steps": [
            {
              "set": "#txtName",
              "v": "Priya"
            },
            {
              "click": "#btnGreet"
            },
            {
              "exp": [
                {
                  "text": "#greeting",
                  "has": [
                    "welcome, priya!"
                  ]
                },
                {
                  "value": "#txtName",
                  "eq": ""
                }
              ]
            }
          ]
        },
        {
          "name": "Marco clicks Greet",
          "steps": [
            {
              "set": "#txtName",
              "v": "Marco"
            },
            {
              "click": "#btnGreet"
            },
            {
              "exp": [
                {
                  "text": "#greeting",
                  "has": [
                    "welcome, marco!"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-tip",
      "topic": [
        "convert",
        "output",
        "func"
      ],
      "level": "Warm-up",
      "title": "Tip calculator (prompt)",
      "task": "<p>Write a function <code>main</code> that uses <code>prompt()</code> to ask for the <strong>bill amount</strong> (it can have decimals) and the <strong>tip percentage</strong> (e.g. 15). Log two lines:</p><pre>Tip: $X\nTotal: $Y</pre><p>Call <code>main</code> at the end.</p>",
      "html": "",
      "prompts": [
        "80",
        "15"
      ],
      "numeric": true,
      "hints": [
        "Convert at the moment you read: money → <code>parseFloat</code>. Tip = bill × percent ÷ 100.",
        "<pre>const main = () =&gt; {\n  const bill = parseFloat(prompt(…))\n  const percent = …\n  const tip = …\n  const total = …\n  console.log(`Tip: $${tip}`)\n  …\n}\nmain()</pre>"
      ],
      "rubric": [
        "Two prompts, both converted with parseFloat",
        "Tip = bill × percent / 100",
        "Total = bill + tip (real addition)",
        "Both lines logged with template strings",
        "Function declared, then called with main()"
      ],
      "model": "const main = () => {\n  const bill = parseFloat(prompt(\"Enter the bill amount\"))\n  const percent = parseFloat(prompt(\"Enter the tip percentage\"))\n  const tip = bill * percent / 100\n  const total = bill + tip\n  console.log(`Tip: $${tip}`)\n  console.log(`Total: $${total}`)\n}\nmain()",
      "tests": [
        {
          "name": "Bill 80, tip 15%",
          "prompts": [
            "80",
            "15"
          ],
          "steps": [
            {
              "exp": [
                {
                  "logNum": [
                    "tip",
                    12
                  ]
                },
                {
                  "logNum": [
                    "total",
                    92
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Bill 45.50, tip 20%",
          "prompts": [
            "45.5",
            "20"
          ],
          "steps": [
            {
              "exp": [
                {
                  "logNum": [
                    "tip",
                    9.1
                  ]
                },
                {
                  "logNum": [
                    "total",
                    54.6
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-ticket",
      "topic": [
        "cond",
        "convert"
      ],
      "level": "Warm-up",
      "title": "Movie ticket price (prompt)",
      "task": "<p>Write a function <code>ticketPrice</code> that uses <code>prompt()</code> to ask for the customer's age, then logs exactly one line:</p><ul><li>under 13: <samp>Child ticket: $8</samp></li><li>65 or older: <samp>Senior ticket: $9</samp></li><li>everyone else: <samp>Adult ticket: $14</samp></li></ul><p>Call it.</p>",
      "html": "",
      "prompts": [
        "10"
      ],
      "numeric": true,
      "hints": [
        "Age is a count → <code>parseInt</code>. Use <code>if / else if / else</code>; only the first true branch runs.",
        "<pre>const ticketPrice = () =&gt; {\n  const age = parseInt(prompt(…))\n  if (age &lt; 13) {\n    …\n  } else if (…) {\n    …\n  } else {\n    …\n  }\n}\nticketPrice()</pre>"
      ],
      "rubric": [
        "Age read with prompt and parseInt",
        "if / else if / else with the right boundaries (< 13, >= 65)",
        "Logs the right line in each branch",
        "Function declared and called"
      ],
      "model": "const ticketPrice = () => {\n  const age = parseInt(prompt(\"Enter your age\"))\n  if (age < 13) {\n    console.log(\"Child ticket: $8\")\n  } else if (age >= 65) {\n    console.log(\"Senior ticket: $9\")\n  } else {\n    console.log(\"Adult ticket: $14\")\n  }\n}\nticketPrice()",
      "tests": [
        {
          "name": "Age 8",
          "prompts": [
            "8"
          ],
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "child",
                      "8"
                    ]
                  ]
                },
                {
                  "logNot": [
                    "adult",
                    "senior"
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Age 13 (boundary)",
          "prompts": [
            "13"
          ],
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "adult",
                      "14"
                    ]
                  ]
                },
                {
                  "logNot": [
                    "child",
                    "senior"
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Age 65 (boundary)",
          "prompts": [
            "65"
          ],
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "senior",
                      "9"
                    ]
                  ]
                },
                {
                  "logNot": [
                    "adult",
                    "child"
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Age 40",
          "prompts": [
            "40"
          ],
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "adult",
                      "14"
                    ]
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-times",
      "topic": [
        "loops",
        "func"
      ],
      "level": "Core",
      "title": "Times table (loop + parameter)",
      "task": "<p>Write a function <code>timesTable</code> that takes a number <code>n</code> as a parameter and logs <code>n × 1</code> through <code>n × 10</code> in this format:</p><pre>7 x 1 = 7\n7 x 2 = 14\n…\n7 x 10 = 70</pre><p>Call it with 7.</p>",
      "html": "",
      "exports": [
        "timesTable"
      ],
      "hints": [
        "A loop from 1 to 10 <em>inclusive</em> (so <code>&lt;=</code> is right here: you aren't indexing an array).",
        "<pre>const timesTable = (n) =&gt; {\n  for (let i = 1; i &lt;= 10; i++) {\n    console.log(`…`)\n  }\n}\ntimesTable(7)</pre>"
      ],
      "rubric": [
        "Function with a parameter n",
        "Loop runs exactly 10 times (1 to 10)",
        "Template string uses n, i and n * i",
        "Called with timesTable(7)"
      ],
      "model": "const timesTable = (n) => {\n  for (let i = 1; i <= 10; i++) {\n    console.log(`${n} x ${i} = ${n * i}`)\n  }\n}\ntimesTable(7)",
      "tests": [
        {
          "name": "timesTable(7)",
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "7 x 1 = 7"
                    ],
                    [
                      "7 x 10 = 70"
                    ]
                  ]
                },
                {
                  "logCount": [
                    "7 x ",
                    10
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Works for any n: timesTable(3)",
          "steps": [
            {
              "call": "timesTable",
              "args": [
                3
              ]
            },
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "3 x 4 = 12"
                    ],
                    [
                      "3 x 10 = 30"
                    ]
                  ]
                },
                {
                  "logCount": [
                    "3 x ",
                    10
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-songs",
      "topic": [
        "aoo",
        "func"
      ],
      "level": "Core",
      "title": "Playlist report (array of objects)",
      "task": "<p>Write a function <code>songReport</code> that:</p><ol><li>logs the title of every <strong>liked</strong> song,</li><li>logs <samp>Total length: X seconds</samp> for the whole playlist,</li><li>logs <samp>Longest: TITLE</samp>.</li></ol><p>Call <code>songReport()</code>. The array below is already declared; don't copy it.</p>",
      "html": "",
      "exports": [
        "songs"
      ],
      "setup": {
        "name": "songs",
        "code": "const songs = [\n  { title: \"Levitating\", artist: \"Dua Lipa\", seconds: 203, liked: true },\n  { title: \"Bad Habits\", artist: \"Ed Sheeran\", seconds: 231, liked: false },\n  { title: \"Blinding Lights\", artist: \"The Weeknd\", seconds: 200, liked: true },\n  { title: \"Bohemian Rhapsody\", artist: \"Queen\", seconds: 354, liked: false }\n]"
      },
      "hints": [
        "Three patterns in one loop: FILTER (if liked), TOTAL (let total = 0 before the loop), FIND THE MAX (start with songs[0]).",
        "<pre>const songReport = () =&gt; {\n  let total = 0\n  let longest = songs[0]\n  for (let song of songs) {\n    if (…) { … }\n    total = …\n    if (song.seconds &gt; longest.seconds) { … }\n  }\n  console.log(…)\n  console.log(…)\n}\nsongReport()</pre>"
      ],
      "rubric": [
        "for-of over songs",
        "Filter: if (song.liked === true) logs the title",
        "Total: let total = 0 before the loop, logged after",
        "Max: tracks the longest song object",
        "Function declared and called"
      ],
      "model": "const songReport = () => {\n  let total = 0\n  let longest = songs[0]\n  for (let song of songs) {\n    if (song.liked === true) {\n      console.log(song.title)\n    }\n    total = total + song.seconds\n    if (song.seconds > longest.seconds) {\n      longest = song\n    }\n  }\n  console.log(`Total length: ${total} seconds`)\n  console.log(`Longest: ${longest.title}`)\n}\nsongReport()",
      "tests": [
        {
          "name": "Given playlist",
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "levitating"
                    ],
                    [
                      "blinding lights"
                    ],
                    [
                      "longest",
                      "bohemian rhapsody"
                    ]
                  ]
                },
                {
                  "logNum": [
                    "total",
                    988
                  ]
                },
                {
                  "logNot": [
                    "bad habits"
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Different playlist (checks nothing is hard-coded)",
          "setup": "const songs = [\n  { title: \"Alpha Song\", seconds: 100, liked: false },\n  { title: \"Beta Song\", seconds: 300, liked: true },\n  { title: \"Gamma Song\", seconds: 50, liked: true }\n]",
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "beta song"
                    ],
                    [
                      "gamma song"
                    ],
                    [
                      "longest",
                      "beta song"
                    ]
                  ]
                },
                {
                  "logNum": [
                    "total",
                    450
                  ]
                },
                {
                  "logNot": [
                    "alpha song"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-stock",
      "topic": [
        "aoo",
        "arrays"
      ],
      "level": "Core",
      "title": "Clean up the inventory (delete + update)",
      "task": "<p>Write a function <code>restock</code> that:</p><ol><li>removes every product whose <code>qty</code> is 0 from the array,</li><li>changes the Drill's price to 99,</li><li>logs each remaining product as <samp>Hammer: 12 in stock at $15.5</samp>.</li></ol><p>Call <code>restock()</code>. The array is already declared.</p>",
      "html": "",
      "exports": [
        "inventory"
      ],
      "setup": {
        "name": "inventory",
        "code": "const inventory = [\n  { item: \"Hammer\", qty: 12, price: 15.5 },\n  { item: \"Wrench\", qty: 0, price: 22 },\n  { item: \"Drill\", qty: 4, price: 89 },\n  { item: \"Saw\", qty: 0, price: 30 }\n]"
      },
      "hints": [
        "Deleting needs the index → C-style loop + <code>splice(i, 1)</code>. Updating and printing only need each object → for-of.",
        "<pre>for (let i = 0; i &lt; inventory.length; i++) {\n  if (inventory[i].qty === 0) {\n    inventory.splice(i, 1)\n  }\n}\nfor (let p of inventory) {\n  if (p.item === \"Drill\") { … }\n}\nfor (let p of inventory) { console.log(…) }</pre>"
      ],
      "rubric": [
        "C-style loop with inventory[i].qty === 0",
        "splice(i, 1) to delete",
        "Finds the Drill with === and sets price = 99",
        "Logs each product with a template string",
        "Function declared and called"
      ],
      "model": "const restock = () => {\n  for (let i = 0; i < inventory.length; i++) {\n    if (inventory[i].qty === 0) {\n      inventory.splice(i, 1)\n    }\n  }\n  for (let p of inventory) {\n    if (p.item === \"Drill\") {\n      p.price = 99\n    }\n  }\n  for (let p of inventory) {\n    console.log(`${p.item}: ${p.qty} in stock at $${p.price}`)\n  }\n}\nrestock()",
      "note": "One subtlety the course doesn't test: after <code>splice(i, 1)</code> everything shifts left, so if two zero-stock items were <em>next to each other</em> the loop would skip the second. Looping backwards (<code>for (let i = inventory.length - 1; i &gt;= 0; i--)</code>) avoids that.",
      "tests": [
        {
          "name": "Given inventory",
          "steps": [
            {
              "exp": [
                {
                  "logHas": [
                    [
                      "hammer: 12 in stock at $15.5"
                    ],
                    [
                      "drill: 4 in stock at $99"
                    ]
                  ]
                },
                {
                  "logNot": [
                    "wrench",
                    "saw"
                  ]
                },
                {
                  "path": "inventory.length",
                  "eq": 2
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-bulk",
      "topic": [
        "io",
        "convert",
        "cond"
      ],
      "level": "Core",
      "title": "Bulk discount (textbox + checkbox)",
      "task": "<p>On click: subtotal = price × quantity. If the quantity is 10 or more, take 10% off. Then, if <strong>Student</strong> is ticked, take a further $5 off. Show <samp>Total: $X</samp> in <code>#total</code> and clear both textboxes.</p>",
      "html": "<label>Price per item</label>\n<input type=\"text\" id=\"txtPrice\"/>\n<label>Quantity</label>\n<input type=\"text\" id=\"txtQty\"/>\n<label>Student?</label>\n<input type=\"checkbox\" id=\"cbStudent\"/>\n<button id=\"btnTotal\">Calculate</button>\n<p id=\"total\"></p>",
      "numeric": true,
      "hints": [
        "Follow the recipe: READ (.value, .checked) → CONVERT (price parseFloat, qty parseInt) → CALCULATE with <code>let total</code> → OUTPUT → CLEAR → addEventListener.",
        "<pre>const calcTotal = () =&gt; {\n  const price = parseFloat(…)\n  const qty = parseInt(…)\n  const isStudent = ….checked\n  let total = price * qty\n  if (qty &gt;= 10) { … }\n  if (isStudent === true) { … }\n  …\n}\n…addEventListener(\"click\", calcTotal)</pre>"
      ],
      "rubric": [
        "Reads both textboxes with .value and converts (parseFloat / parseInt)",
        "Reads the checkbox with .checked",
        "let total, 10% off when qty >= 10",
        "$5 off when the student box is ticked",
        "Shows the total with .innerText and a template string",
        "Clears both textboxes",
        "addEventListener(\"click\", calcTotal) with no ()"
      ],
      "model": "const calcTotal = () => {\n  const price = parseFloat(document.querySelector(\"#txtPrice\").value)\n  const qty = parseInt(document.querySelector(\"#txtQty\").value)\n  const isStudent = document.querySelector(\"#cbStudent\").checked\n  let total = price * qty\n  if (qty >= 10) {\n    total = total * 0.9\n  }\n  if (isStudent === true) {\n    total = total - 5\n  }\n  document.querySelector(\"#total\").innerText = `Total: $${total}`\n  document.querySelector(\"#txtPrice\").value = \"\"\n  document.querySelector(\"#txtQty\").value = \"\"\n}\ndocument.querySelector(\"#btnTotal\").addEventListener(\"click\", calcTotal)",
      "tests": [
        {
          "name": "4 × 5, not a student",
          "steps": [
            {
              "set": "#txtPrice",
              "v": "4"
            },
            {
              "set": "#txtQty",
              "v": "5"
            },
            {
              "click": "#btnTotal"
            },
            {
              "exp": [
                {
                  "num": "#total",
                  "eq": 20
                },
                {
                  "value": "#txtPrice",
                  "eq": ""
                },
                {
                  "value": "#txtQty",
                  "eq": ""
                }
              ]
            }
          ]
        },
        {
          "name": "4 × 10 (bulk)",
          "steps": [
            {
              "set": "#txtPrice",
              "v": "4"
            },
            {
              "set": "#txtQty",
              "v": "10"
            },
            {
              "click": "#btnTotal"
            },
            {
              "exp": [
                {
                  "num": "#total",
                  "eq": 36
                }
              ]
            }
          ]
        },
        {
          "name": "4 × 10, student",
          "steps": [
            {
              "set": "#txtPrice",
              "v": "4"
            },
            {
              "set": "#txtQty",
              "v": "10"
            },
            {
              "tick": "#cbStudent",
              "v": true
            },
            {
              "click": "#btnTotal"
            },
            {
              "exp": [
                {
                  "num": "#total",
                  "eq": 31
                }
              ]
            }
          ]
        },
        {
          "name": "12.50 × 2, student (decimal price)",
          "steps": [
            {
              "set": "#txtPrice",
              "v": "12.5"
            },
            {
              "set": "#txtQty",
              "v": "2"
            },
            {
              "tick": "#cbStudent",
              "v": true
            },
            {
              "click": "#btnTotal"
            },
            {
              "exp": [
                {
                  "num": "#total",
                  "eq": 20
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-units",
      "topic": [
        "io",
        "cond"
      ],
      "level": "Core",
      "title": "Unit converter (dropdown)",
      "task": "<p>Multiply by <strong>0.621</strong> for km → miles, <strong>1.609</strong> for miles → km, and <strong>2.2</strong> for kg → lb. Show e.g. <samp>10 km to miles = 6.21</samp> in <code>#out</code>.</p>",
      "html": "<input type=\"text\" id=\"txtAmount\"/>\n<select id=\"selUnit\">\n  <option>km to miles</option>\n  <option>miles to km</option>\n  <option>kg to lb</option>\n</select>\n<button id=\"btnConvert\">Convert</button>\n<p id=\"out\"></p>",
      "numeric": true,
      "hints": [
        "A dropdown is read with <code>.value</code>, which gives the chosen option's text. Compare it with <code>===</code> in an if / else if / else.",
        "<pre>const unit = document.querySelector(\"#selUnit\").value\nlet result = 0\nif (unit === \"km to miles\") {\n  result = amount * 0.621\n} else if (…) { … } else { … }</pre>"
      ],
      "rubric": [
        "Amount read with .value and parseFloat",
        "Dropdown read with .value",
        "if / else if / else comparing the option text with ===",
        "Output with .innerText",
        "addEventListener with no ()"
      ],
      "model": "const convert = () => {\n  const amount = parseFloat(document.querySelector(\"#txtAmount\").value)\n  const unit = document.querySelector(\"#selUnit\").value\n  let result = 0\n  if (unit === \"km to miles\") {\n    result = amount * 0.621\n  } else if (unit === \"miles to km\") {\n    result = amount * 1.609\n  } else {\n    result = amount * 2.2\n  }\n  document.querySelector(\"#out\").innerText = `${amount} ${unit} = ${result}`\n}\ndocument.querySelector(\"#btnConvert\").addEventListener(\"click\", convert)",
      "tests": [
        {
          "name": "10 km to miles",
          "steps": [
            {
              "set": "#txtAmount",
              "v": "10"
            },
            {
              "choose": "#selUnit",
              "v": "km to miles"
            },
            {
              "click": "#btnConvert"
            },
            {
              "exp": [
                {
                  "num": "#out",
                  "eq": 6.21
                }
              ]
            }
          ]
        },
        {
          "name": "5 miles to km",
          "steps": [
            {
              "set": "#txtAmount",
              "v": "5"
            },
            {
              "choose": "#selUnit",
              "v": "miles to km"
            },
            {
              "click": "#btnConvert"
            },
            {
              "exp": [
                {
                  "num": "#out",
                  "eq": 8.045
                }
              ]
            }
          ]
        },
        {
          "name": "2.5 kg to lb",
          "steps": [
            {
              "set": "#txtAmount",
              "v": "2.5"
            },
            {
              "choose": "#selUnit",
              "v": "kg to lb"
            },
            {
              "click": "#btnConvert"
            },
            {
              "exp": [
                {
                  "num": "#out",
                  "eq": 5.5
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-steps",
      "topic": [
        "scope",
        "dom",
        "convert"
      ],
      "level": "Core",
      "title": "Step counter (global variable)",
      "task": "<p>Keep a count that starts at 0. <strong>+</strong> adds the step size typed in the box, <strong>−</strong> subtracts it, and <strong>Reset</strong> sets the count back to 0. After every click, show <samp>Count: N</samp> in <code>#display</code>. Don't clear the step box.</p>",
      "html": "<label>Step size</label>\n<input type=\"text\" id=\"txtStep\"/>\n<button id=\"btnUp\">+</button>\n<button id=\"btnDown\">-</button>\n<button id=\"btnReset\">Reset</button>\n<p id=\"display\">Count: 0</p>",
      "numeric": true,
      "hints": [
        "Three functions share the count, and it must survive between clicks → declare it <strong>globally</strong> with <code>let</code>. Three buttons → three listeners, selected by id.",
        "<pre>let count = 0\nconst up = () =&gt; {\n  const step = parseInt(…)\n  count = count + step\n  document.querySelector(\"#display\").innerText = `Count: ${count}`\n}\nconst down = …\nconst reset = …\n…three addEventListener lines…</pre>"
      ],
      "rubric": [
        "let count = 0 declared globally (outside the functions)",
        "Step read with .value and parseInt inside the functions",
        "up / down / reset change count correctly",
        "Display updated after every click",
        "Three addEventListener lines, by id, with no ()"
      ],
      "model": "let count = 0\n\nconst showCount = () => {\n  document.querySelector(\"#display\").innerText = `Count: ${count}`\n}\nconst up = () => {\n  const step = parseInt(document.querySelector(\"#txtStep\").value)\n  count = count + step\n  showCount()\n}\nconst down = () => {\n  const step = parseInt(document.querySelector(\"#txtStep\").value)\n  count = count - step\n  showCount()\n}\nconst reset = () => {\n  count = 0\n  showCount()\n}\ndocument.querySelector(\"#btnUp\").addEventListener(\"click\", up)\ndocument.querySelector(\"#btnDown\").addEventListener(\"click\", down)\ndocument.querySelector(\"#btnReset\").addEventListener(\"click\", reset)",
      "tests": [
        {
          "name": "Step 5: + + − then step 2: − then Reset",
          "steps": [
            {
              "set": "#txtStep",
              "v": "5"
            },
            {
              "click": "#btnUp"
            },
            {
              "click": "#btnUp"
            },
            {
              "exp": [
                {
                  "text": "#display",
                  "has": [
                    "count: 10"
                  ]
                }
              ]
            },
            {
              "click": "#btnDown"
            },
            {
              "exp": [
                {
                  "text": "#display",
                  "has": [
                    "count: 5"
                  ]
                }
              ]
            },
            {
              "set": "#txtStep",
              "v": "2"
            },
            {
              "click": "#btnDown"
            },
            {
              "exp": [
                {
                  "text": "#display",
                  "has": [
                    "count: 3"
                  ]
                }
              ]
            },
            {
              "click": "#btnReset"
            },
            {
              "exp": [
                {
                  "text": "#display",
                  "has": [
                    "count: 0"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-todo",
      "topic": [
        "io",
        "arrays",
        "scope",
        "cond"
      ],
      "level": "Stretch",
      "title": "To-do list with validation",
      "task": "<p>Keep a global array of tasks. On each click:</p><ul><li>if the textbox is empty, show <samp>Please type a task</samp> in <code>#count</code> and don't add anything;</li><li>otherwise push the task into the array, add an <code>&lt;li&gt;</code> for it to <code>#tasks</code>, show <samp>N tasks</samp> in <code>#count</code> (N = the array's length), and clear the textbox.</li></ul>",
      "html": "<input type=\"text\" id=\"txtTask\"/>\n<button id=\"btnAdd\">Add task</button>\n<ul id=\"tasks\"></ul>\n<p id=\"count\"></p>",
      "hints": [
        "Empty textbox → <code>.value</code> is <code>\"\"</code>, so check <code>if (task === \"\")</code>. The array must be global so it keeps every task.",
        "<pre>const tasks = []\nconst addTask = () =&gt; {\n  const task = ….value\n  if (task === \"\") {\n    …\n  } else {\n    tasks.push(task)\n    ….innerHTML += `&lt;li&gt;${task}&lt;/li&gt;`\n    …\n  }\n}</pre>"
      ],
      "rubric": [
        "Global const array",
        "Checks for an empty textbox with === \"\"",
        "push into the array",
        "innerHTML += adds an <li> with a template string",
        "Shows tasks.length",
        "Clears the textbox",
        "addEventListener with no ()"
      ],
      "model": "const tasks = []\n\nconst addTask = () => {\n  const task = document.querySelector(\"#txtTask\").value\n  if (task === \"\") {\n    document.querySelector(\"#count\").innerText = \"Please type a task\"\n  } else {\n    tasks.push(task)\n    document.querySelector(\"#tasks\").innerHTML += `<li>${task}</li>`\n    document.querySelector(\"#count\").innerText = `${tasks.length} tasks`\n    document.querySelector(\"#txtTask\").value = \"\"\n  }\n}\ndocument.querySelector(\"#btnAdd\").addEventListener(\"click\", addTask)",
      "tests": [
        {
          "name": "Add two tasks, then click with an empty box",
          "steps": [
            {
              "set": "#txtTask",
              "v": "Laundry"
            },
            {
              "click": "#btnAdd"
            },
            {
              "exp": [
                {
                  "li": "#tasks",
                  "n": 1
                },
                {
                  "num": "#count",
                  "eq": 1
                },
                {
                  "value": "#txtTask",
                  "eq": ""
                }
              ]
            },
            {
              "set": "#txtTask",
              "v": "Study JS"
            },
            {
              "click": "#btnAdd"
            },
            {
              "exp": [
                {
                  "li": "#tasks",
                  "n": 2
                },
                {
                  "text": "#count",
                  "has": [
                    "2 tasks"
                  ]
                }
              ]
            },
            {
              "set": "#txtTask",
              "v": ""
            },
            {
              "click": "#btnAdd"
            },
            {
              "exp": [
                {
                  "li": "#tasks",
                  "n": 2
                },
                {
                  "text": "#count",
                  "has": [
                    "please type a task"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "c-filter",
      "topic": [
        "aoo",
        "io",
        "cond"
      ],
      "level": "Stretch",
      "title": "Product filter (Assignment 1 style)",
      "task": "<p>On click, show every product that matches the chosen category (<strong>All</strong> means every category) and, if the checkbox is ticked, costs <strong>less than $30</strong>. Show each as <samp>&lt;li&gt;Hoodie - $45&lt;/li&gt;</samp> in <code>#results</code> (clear old results first). Then show <samp>N products, total $T</samp> in <code>#summary</code>. The array is already declared.</p>",
      "html": "<select id=\"selCategory\">\n  <option>All</option>\n  <option>Clothing</option>\n  <option>Home</option>\n</select>\n<label>Under $30 only</label>\n<input type=\"checkbox\" id=\"cbCheap\"/>\n<button id=\"btnFilter\">Show products</button>\n<ul id=\"results\"></ul>\n<p id=\"summary\"></p>",
      "setup": {
        "name": "products",
        "code": "const products = [\n  { name: \"Hoodie\", price: 45, category: \"Clothing\" },\n  { name: \"Mug\", price: 12, category: \"Home\" },\n  { name: \"T-Shirt\", price: 20, category: \"Clothing\" },\n  { name: \"Lamp\", price: 35, category: \"Home\" },\n  { name: \"Cap\", price: 15, category: \"Clothing\" }\n]"
      },
      "hints": [
        "Start each product as matching, then rule it out: wrong category (and the choice isn't All), or the box is ticked and price >= 30. Count and total only the matches.",
        "<pre>ul.innerHTML = \"\"\nlet count = 0\nlet total = 0\nfor (let p of products) {\n  let matches = true\n  if (category !== \"All\" &amp;&amp; p.category !== category) { matches = false }\n  if (cheapOnly === true &amp;&amp; p.price &gt;= 30) { matches = false }\n  if (matches === true) { … }\n}</pre>"
      ],
      "rubric": [
        "Reads the dropdown (.value) and checkbox (.checked)",
        "Clears old results with innerHTML = \"\"",
        "Category rule handles All",
        "Under-$30 rule only applies when ticked",
        "innerHTML += one <li> per match",
        "Counts and totals only the matches",
        "Summary written after the loop; addEventListener with no ()"
      ],
      "model": "const showProducts = () => {\n  const category = document.querySelector(\"#selCategory\").value\n  const cheapOnly = document.querySelector(\"#cbCheap\").checked\n  const ul = document.querySelector(\"#results\")\n  ul.innerHTML = \"\"\n  let count = 0\n  let total = 0\n  for (let p of products) {\n    let matches = true\n    if (category !== \"All\" && p.category !== category) {\n      matches = false\n    }\n    if (cheapOnly === true && p.price >= 30) {\n      matches = false\n    }\n    if (matches === true) {\n      ul.innerHTML += `<li>${p.name} - $${p.price}</li>`\n      count = count + 1\n      total = total + p.price\n    }\n  }\n  document.querySelector(\"#summary\").innerText = `${count} products, total $${total}`\n}\ndocument.querySelector(\"#btnFilter\").addEventListener(\"click\", showProducts)",
      "tests": [
        {
          "name": "All, any price",
          "steps": [
            {
              "choose": "#selCategory",
              "v": "All"
            },
            {
              "click": "#btnFilter"
            },
            {
              "exp": [
                {
                  "li": "#results",
                  "n": 5
                },
                {
                  "num": "#summary",
                  "eq": 5
                },
                {
                  "num": "#summary",
                  "eq": 127
                }
              ]
            }
          ]
        },
        {
          "name": "Clothing",
          "steps": [
            {
              "choose": "#selCategory",
              "v": "Clothing"
            },
            {
              "click": "#btnFilter"
            },
            {
              "exp": [
                {
                  "li": "#results",
                  "n": 3
                },
                {
                  "text": "#results",
                  "has": [
                    "hoodie",
                    "t-shirt",
                    "cap"
                  ]
                },
                {
                  "num": "#summary",
                  "eq": 80
                }
              ]
            }
          ]
        },
        {
          "name": "Home, under $30",
          "steps": [
            {
              "choose": "#selCategory",
              "v": "Home"
            },
            {
              "tick": "#cbCheap",
              "v": true
            },
            {
              "click": "#btnFilter"
            },
            {
              "exp": [
                {
                  "li": "#results",
                  "n": 1
                },
                {
                  "text": "#results",
                  "has": [
                    "mug"
                  ]
                },
                {
                  "num": "#summary",
                  "eq": 12
                }
              ]
            }
          ]
        },
        {
          "name": "All, under $30, clicked twice (old results cleared)",
          "steps": [
            {
              "choose": "#selCategory",
              "v": "All"
            },
            {
              "tick": "#cbCheap",
              "v": true
            },
            {
              "click": "#btnFilter"
            },
            {
              "click": "#btnFilter"
            },
            {
              "exp": [
                {
                  "li": "#results",
                  "n": 3
                },
                {
                  "num": "#summary",
                  "eq": 47
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "mock": [
    {
      "id": "A",
      "title": "Mock Test A",
      "theory": [
        {
          "topic": "starter",
          "marks": 3,
          "q": "A classmate sends you a Vite project as a zip. Explain what software must be installed, which two terminal commands you run the first time, and what each command does.",
          "points": [
            {
              "t": "Node.js installed (includes npm)",
              "kw": [
                "node"
              ],
              "min": 1
            },
            {
              "t": "npm install: downloads packages, creates node_modules, first time only",
              "kw": [
                "npm install"
              ],
              "min": 1
            },
            {
              "t": "npm run dev: starts the app on a local server and prints a URL to open",
              "kw": [
                "npm run dev"
              ],
              "min": 1
            }
          ],
          "model": "<p>Node.js (which includes npm). Then <code>npm install</code> downloads the project's packages and creates <code>node_modules</code> (first time only), and <code>npm run dev</code> starts the app and prints a local URL such as <code>http://localhost:5173</code> to open in the browser.</p>",
          "id": "mA-t1"
        },
        {
          "topic": "convert",
          "marks": 3,
          "q": "The user types 5. What is logged, and why? Rewrite the code so it logs 6.",
          "code": "const n = prompt(\"Number?\")\nconsole.log(n + 1)",
          "points": [
            {
              "t": "Logs 51",
              "kw": [
                "51"
              ],
              "min": 1
            },
            {
              "t": "prompt returns a string, so + joins instead of adding",
              "kw": [
                "string|text",
                "join|concaten|combin|glue"
              ],
              "min": 2
            },
            {
              "t": "Fix: const n = parseInt(prompt(\"Number?\"))",
              "kw": [
                "parseint|parsefloat"
              ],
              "min": 1
            }
          ],
          "model": "<p>It logs <samp>51</samp>. <code>prompt()</code> always returns a string, so <code>n</code> is <code>\"5\"</code>, and <code>+</code> with a string joins text. Fix: <code>const n = parseInt(prompt(\"Number?\"))</code>, then <code>console.log(n + 1)</code> logs 6.</p>",
          "id": "mA-t2"
        },
        {
          "topic": "dom",
          "marks": 4,
          "q": "Explain what each part of this line does. The page has three elements with <code>class=\"btn-buy\"</code>: which of them does it work on, and how would you fix that?",
          "code": "document.querySelector(\".btn-buy\").addEventListener(\"click\", buy)",
          "points": [
            {
              "t": "querySelector finds an element using a CSS selector; \".btn-buy\" is a class selector",
              "kw": [
                "class|dot|\\.btn"
              ],
              "min": 1
            },
            {
              "t": "addEventListener waits for the \"click\" event",
              "kw": [
                "listen|wait|event"
              ],
              "min": 1
            },
            {
              "t": "buy is the function to run on each click (name, no ())",
              "kw": [
                "buy|function"
              ],
              "min": 1
            },
            {
              "t": "Only the FIRST .btn-buy; give each its own id and add a listener for each",
              "kw": [
                "first",
                "\\bid|#"
              ],
              "min": 2
            }
          ],
          "model": "<p><code>document.querySelector(\".btn-buy\")</code> finds an element using a CSS selector; the dot means class. <code>.addEventListener(\"click\", buy)</code> waits for a click on it and runs the function <code>buy</code> each time (passed by name, no <code>()</code>).</p><p>querySelector returns only the <strong>first</strong> match, so only the first of the three buttons works. Give each button a unique id and attach a listener to each <code>#id</code>.</p>",
          "id": "mA-t3"
        },
        {
          "topic": "vars",
          "marks": 3,
          "q": "Choose <code>const</code> or <code>let</code> for each and justify: (a) an array of names you will remove items from with <code>splice</code>; (b) the loop variable <code>i</code> in a C-style for loop; (c) the user's name, read once from a textbox.",
          "points": [
            {
              "t": "(a) const: splice changes the contents, not the variable",
              "kw": [
                "const"
              ],
              "min": 1
            },
            {
              "t": "(b) let: i is reassigned on every pass",
              "kw": [
                "let"
              ],
              "min": 1
            },
            {
              "t": "(c) const: it's never reassigned",
              "kw": [
                "never|once|not reassign|isn.t reassign|doesn.t change|does not change"
              ],
              "min": 1
            }
          ],
          "model": "<p>(a) <code>const</code>: <code>splice</code> changes what's inside the array but never reassigns the variable. (b) <code>let</code>: <code>i++</code> reassigns it on every pass. (c) <code>const</code>: it's read once and never reassigned. Rule: const by default, let only when you reassign with <code>=</code>.</p>",
          "id": "mA-t4"
        },
        {
          "topic": "scope",
          "marks": 3,
          "q": "A page has a + button. The programmer writes <code>let clicks = 0</code> as the <em>first line inside</em> the button's function, then adds 1 and displays it. What does the user see after clicking three times, why, and how do you fix it?",
          "points": [
            {
              "t": "The display always shows 1",
              "kw": [
                "\\b1\\b|one"
              ],
              "min": 1
            },
            {
              "t": "A local variable is recreated (reset to 0) every time the function runs",
              "kw": [
                "local|inside",
                "every time|each time|reset|recreat|again"
              ],
              "min": 2
            },
            {
              "t": "Fix: declare let clicks = 0 globally, outside the function",
              "kw": [
                "global|outside|top"
              ],
              "min": 1
            }
          ],
          "model": "<p>It always shows <samp>1</samp>. <code>clicks</code> is local, so it's recreated as 0 every time the function runs, then becomes 1. Fix: declare <code>let clicks = 0</code> globally (outside the function, at the top of the file) so it keeps its value between clicks.</p>",
          "id": "mA-t5"
        }
      ],
      "coding": [
        {
          "id": "mA-1",
          "marks": 6,
          "topic": [
            "convert",
            "cond",
            "func"
          ],
          "title": "Average of three marks (prompt)",
          "task": "<p>Write a function <code>main</code> that uses <code>prompt()</code> three times to ask for three test marks (whole numbers). Log <samp>Average: X</samp>. Then log <samp>Honours</samp> if the average is 80 or more, <samp>Pass</samp> if it's 50 or more, otherwise <samp>Fail</samp>. Call <code>main</code>.</p>",
          "html": "",
          "prompts": [
            "90",
            "80",
            "85"
          ],
          "numeric": true,
          "rubric": [
            {
              "t": "Three prompts, each converted with parseInt",
              "m": 2
            },
            {
              "t": "Average = (m1 + m2 + m3) / 3, with brackets",
              "m": 1
            },
            {
              "t": "Logs the average with a template string",
              "m": 1
            },
            {
              "t": "if / else if / else with >= 80 and >= 50",
              "m": 1
            },
            {
              "t": "Function declared and called",
              "m": 1
            }
          ],
          "model": "const main = () => {\n  const m1 = parseInt(prompt(\"Enter mark 1\"))\n  const m2 = parseInt(prompt(\"Enter mark 2\"))\n  const m3 = parseInt(prompt(\"Enter mark 3\"))\n  const average = (m1 + m2 + m3) / 3\n  console.log(`Average: ${average}`)\n  if (average >= 80) {\n    console.log(\"Honours\")\n  } else if (average >= 50) {\n    console.log(\"Pass\")\n  } else {\n    console.log(\"Fail\")\n  }\n}\nmain()",
          "tests": [
            {
              "name": "90, 80, 85",
              "prompts": [
                "90",
                "80",
                "85"
              ],
              "steps": [
                {
                  "exp": [
                    {
                      "logNum": [
                        "average",
                        85
                      ]
                    },
                    {
                      "logHas": [
                        [
                          "honours"
                        ]
                      ]
                    },
                    {
                      "logNot": [
                        "pass",
                        "fail"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "60, 50, 55",
              "prompts": [
                "60",
                "50",
                "55"
              ],
              "steps": [
                {
                  "exp": [
                    {
                      "logNum": [
                        "average",
                        55
                      ]
                    },
                    {
                      "logHas": [
                        [
                          "pass"
                        ]
                      ]
                    },
                    {
                      "logNot": [
                        "honours",
                        "fail"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "30, 40, 50",
              "prompts": [
                "30",
                "40",
                "50"
              ],
              "steps": [
                {
                  "exp": [
                    {
                      "logNum": [
                        "average",
                        40
                      ]
                    },
                    {
                      "logHas": [
                        [
                          "fail"
                        ]
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "80, 80, 80 (boundary)",
              "prompts": [
                "80",
                "80",
                "80"
              ],
              "steps": [
                {
                  "exp": [
                    {
                      "logHas": [
                        [
                          "honours"
                        ]
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "mA-2",
          "marks": 8,
          "topic": [
            "aoo",
            "func"
          ],
          "title": "Unshipped orders (array of objects)",
          "task": "<p>Write a function <code>orderReport</code> that:</p><ol><li>logs the customer name of every order that has <strong>not</strong> shipped,</li><li>logs <samp>Unshipped value: $X</samp> (the total of the unshipped orders),</li><li>then marks order <strong>103</strong> as shipped.</li></ol><p>Call <code>orderReport()</code>. The array is already declared.</p>",
          "html": "",
          "exports": [
            "orders"
          ],
          "setup": {
            "name": "orders",
            "code": "const orders = [\n  { id: 101, customer: \"Lee\", total: 58.5, shipped: true },\n  { id: 102, customer: \"Kim\", total: 120, shipped: false },\n  { id: 103, customer: \"Raj\", total: 34, shipped: false },\n  { id: 104, customer: \"Ava\", total: 89.5, shipped: true }\n]"
          },
          "rubric": [
            {
              "t": "for-of over orders",
              "m": 1
            },
            {
              "t": "if (order.shipped === false)",
              "m": 1
            },
            {
              "t": "Logs the customer",
              "m": 1
            },
            {
              "t": "let total = 0 before the loop, adds order.total inside the if",
              "m": 2
            },
            {
              "t": "Logs the total after the loop with a template string",
              "m": 1
            },
            {
              "t": "Finds id === 103 and sets shipped = true",
              "m": 1
            },
            {
              "t": "Function declared and called",
              "m": 1
            }
          ],
          "model": "const orderReport = () => {\n  let unshippedTotal = 0\n  for (let order of orders) {\n    if (order.shipped === false) {\n      console.log(order.customer)\n      unshippedTotal = unshippedTotal + order.total\n    }\n  }\n  console.log(`Unshipped value: $${unshippedTotal}`)\n  for (let order of orders) {\n    if (order.id === 103) {\n      order.shipped = true\n    }\n  }\n}\norderReport()",
          "tests": [
            {
              "name": "Given orders",
              "steps": [
                {
                  "exp": [
                    {
                      "logHas": [
                        [
                          "kim"
                        ],
                        [
                          "raj"
                        ]
                      ]
                    },
                    {
                      "logNum": [
                        "unshipped",
                        154
                      ]
                    },
                    {
                      "logNot": [
                        "lee",
                        "ava"
                      ]
                    },
                    {
                      "path": "orders.2.shipped",
                      "eq": true
                    },
                    {
                      "path": "orders.1.shipped",
                      "eq": false
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "mA-3",
          "marks": 10,
          "topic": [
            "io",
            "cond",
            "convert"
          ],
          "title": "Gym membership quote (page)",
          "task": "<p>Basic costs <strong>$30/month</strong>, Premium <strong>$50/month</strong>. If the customer signs up for <strong>12 months or more</strong>, the first month is free (they pay for one month less). Students get <strong>15% off</strong> the final price. On click, show <samp>Your quote is $X for N months.</samp> in <code>#quote</code> and clear the months textbox.</p>",
          "html": "<label>Number of months</label>\n<input type=\"text\" id=\"txtMonths\"/>\n<select id=\"selPlan\">\n  <option>Basic</option>\n  <option>Premium</option>\n</select>\n<label>Student?</label>\n<input type=\"checkbox\" id=\"cbStudent\"/>\n<button id=\"btnQuote\">Get quote</button>\n<p id=\"quote\"></p>",
          "numeric": true,
          "rubric": [
            {
              "t": "Months read with .value and parseInt",
              "m": 1
            },
            {
              "t": "Plan read with .value",
              "m": 1
            },
            {
              "t": "Student read with .checked",
              "m": 1
            },
            {
              "t": "Monthly price chosen with if and ===",
              "m": 1
            },
            {
              "t": "12+ months: pays months − 1",
              "m": 1
            },
            {
              "t": "Student: × 0.85",
              "m": 1
            },
            {
              "t": "Output with .innerText and a template string",
              "m": 1
            },
            {
              "t": "Clears the months textbox",
              "m": 1
            },
            {
              "t": "Function declared; addEventListener(\"click\", fn) with no ()",
              "m": 2
            }
          ],
          "model": "const getQuote = () => {\n  const months = parseInt(document.querySelector(\"#txtMonths\").value)\n  const plan = document.querySelector(\"#selPlan\").value\n  const isStudent = document.querySelector(\"#cbStudent\").checked\n  let monthly = 30\n  if (plan === \"Premium\") {\n    monthly = 50\n  }\n  let paidMonths = months\n  if (months >= 12) {\n    paidMonths = months - 1\n  }\n  let price = monthly * paidMonths\n  if (isStudent === true) {\n    price = price * 0.85\n  }\n  document.querySelector(\"#quote\").innerText = `Your quote is $${price} for ${months} months.`\n  document.querySelector(\"#txtMonths\").value = \"\"\n}\ndocument.querySelector(\"#btnQuote\").addEventListener(\"click\", getQuote)",
          "tests": [
            {
              "name": "Basic, 3 months",
              "steps": [
                {
                  "set": "#txtMonths",
                  "v": "3"
                },
                {
                  "choose": "#selPlan",
                  "v": "Basic"
                },
                {
                  "click": "#btnQuote"
                },
                {
                  "exp": [
                    {
                      "num": "#quote",
                      "eq": 90
                    },
                    {
                      "value": "#txtMonths",
                      "eq": ""
                    }
                  ]
                }
              ]
            },
            {
              "name": "Premium, 12 months",
              "steps": [
                {
                  "set": "#txtMonths",
                  "v": "12"
                },
                {
                  "choose": "#selPlan",
                  "v": "Premium"
                },
                {
                  "click": "#btnQuote"
                },
                {
                  "exp": [
                    {
                      "num": "#quote",
                      "eq": 550
                    },
                    {
                      "num": "#quote",
                      "eq": 12
                    }
                  ]
                }
              ]
            },
            {
              "name": "Basic, 12 months, student",
              "steps": [
                {
                  "set": "#txtMonths",
                  "v": "12"
                },
                {
                  "choose": "#selPlan",
                  "v": "Basic"
                },
                {
                  "tick": "#cbStudent",
                  "v": true
                },
                {
                  "click": "#btnQuote"
                },
                {
                  "exp": [
                    {
                      "num": "#quote",
                      "eq": 280.5
                    }
                  ]
                }
              ]
            },
            {
              "name": "Premium, 1 month, student",
              "steps": [
                {
                  "set": "#txtMonths",
                  "v": "1"
                },
                {
                  "choose": "#selPlan",
                  "v": "Premium"
                },
                {
                  "tick": "#cbStudent",
                  "v": true
                },
                {
                  "click": "#btnQuote"
                },
                {
                  "exp": [
                    {
                      "num": "#quote",
                      "eq": 42.5
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "B",
      "title": "Mock Test B",
      "theory": [
        {
          "topic": "web",
          "marks": 3,
          "q": "Give three different user actions on a web page and, for each one, describe JavaScript that could run in response.",
          "points": [
            {
              "t": "First action + response",
              "kw": [
                "click",
                "typ(e|ing)",
                "select|choos",
                "check|tick",
                "hover",
                "scroll",
                "submit",
                "press|key",
                "swip",
                "drag"
              ],
              "min": 1
            },
            {
              "t": "Second action + response",
              "kw": [
                "click",
                "typ(e|ing)",
                "select|choos",
                "check|tick",
                "hover",
                "scroll",
                "submit",
                "press|key",
                "swip",
                "drag"
              ],
              "min": 2
            },
            {
              "t": "Third action + response",
              "kw": [
                "click",
                "typ(e|ing)",
                "select|choos",
                "check|tick",
                "hover",
                "scroll",
                "submit",
                "press|key",
                "swip",
                "drag"
              ],
              "min": 3
            }
          ],
          "model": "<p>Any three, for example: <strong>clicking</strong> “Add to cart” → push the product into the cart array and update the total; <strong>typing</strong> in a search box → show matching suggestions; <strong>ticking</strong> a filter checkbox → show only the matching products; <strong>choosing</strong> a province → calculate shipping.</p>",
          "id": "mB-t1"
        },
        {
          "topic": "starter",
          "marks": 3,
          "q": "What is hot reloading? Give two <em>other</em> advantages of the starter project over creating files by hand and double-clicking <code>index.html</code>.",
          "points": [
            {
              "t": "Hot reloading: save → Vite reruns the code and the browser refreshes itself",
              "kw": [
                "save|change",
                "refresh|rerun|reload|automatic"
              ],
              "min": 2
            },
            {
              "t": "One other advantage (structure set up / npm packages / local server URL)",
              "kw": [
                "structure|already|connect|set up|setup",
                "packag|librar",
                "server|url|localhost"
              ],
              "min": 1
            },
            {
              "t": "A second other advantage",
              "kw": [
                "structure|already|connect|set up|setup",
                "packag|librar",
                "server|url|localhost"
              ],
              "min": 2
            }
          ],
          "model": "<p>Hot reloading: when you save a change, Vite detects it, reruns your code and the browser refreshes by itself. Other advantages (any two): the files are already created and connected; you can use npm packages; it runs on a real local server URL like a real website.</p>",
          "id": "mB-t2"
        },
        {
          "topic": "io",
          "marks": 4,
          "q": "Compare <code>.value</code>, <code>.checked</code>, <code>.innerText</code> and <code>.innerHTML</code>: the element each is used on, and its job or data type.",
          "points": [
            {
              "t": ".value: textbox/dropdown, read (or clear), string",
              "kw": [
                "value",
                "string|text|textbox|input|dropdown|select"
              ],
              "min": 2
            },
            {
              "t": ".checked: checkbox, boolean",
              "kw": [
                "checked",
                "boolean|true|false"
              ],
              "min": 2
            },
            {
              "t": ".innerText: write text into p, h1, li, span",
              "kw": [
                "innertext",
                "text|p\\b|paragraph|heading|span|li"
              ],
              "min": 2
            },
            {
              "t": ".innerHTML: write HTML tags into a container",
              "kw": [
                "innerhtml",
                "tag|html|element|li|container"
              ],
              "min": 2
            }
          ],
          "model": "<p><code>.value</code> reads (or clears) a textbox or dropdown, always a string. <code>.checked</code> reads a checkbox, a boolean. <code>.innerText</code> writes text into a p, h1, li or span. <code>.innerHTML</code> writes HTML tags into a container (<code>+=</code> appends, <code>= \"\"</code> clears).</p>",
          "id": "mB-t3"
        },
        {
          "topic": "cond",
          "marks": 3,
          "q": "Each line has one mistake. Explain it and write the corrected line.",
          "code": "(a) if (city = \"Ottawa\") { … }\n(b) for (let i = 0; i <= scores.length; i++) { … }\n(c) console.log(\"Hello ${name}\")",
          "points": [
            {
              "t": "(a) = assigns; use === to compare",
              "kw": [
                "==="
              ],
              "min": 1
            },
            {
              "t": "(b) <= goes one past the last index; use <",
              "kw": [
                "one|past|last|length - 1|length-1|undefined|extra",
                "<(?!=)|less than"
              ],
              "min": 1
            },
            {
              "t": "(c) ${} only works inside backticks",
              "kw": [
                "backtick|`"
              ],
              "min": 1
            }
          ],
          "model": "<p>(a) <code>=</code> assigns instead of comparing: <code>if (city === \"Ottawa\")</code>. (b) <code>&lt;=</code> goes one past the last index (<code>length - 1</code>), reading <code>undefined</code>: <code>i &lt; scores.length</code>. (c) <code>${}</code> only works in a template string with backticks: <code>console.log(`Hello ${name}`)</code>.</p>",
          "id": "mB-t4"
        },
        {
          "topic": "aoo",
          "marks": 3,
          "q": "When do you use a <code>for…of</code> loop and when do you need a C-style <code>for (let i = 0; …)</code> loop? Give one array-of-objects task for each.",
          "points": [
            {
              "t": "for-of gives each item directly",
              "kw": [
                "item|object|each|element|value"
              ],
              "min": 1
            },
            {
              "t": "C-style gives the index i",
              "kw": [
                "index|position|\\bi\\b"
              ],
              "min": 1
            },
            {
              "t": "Tasks: read/sum/print/filter with for-of; delete with splice(i, 1) or replace with C-style",
              "kw": [
                "splice|delete|remov|replac",
                "sum|total|print|log|filter|count|show"
              ],
              "min": 2
            }
          ],
          "model": "<p><code>for (let p of products)</code> gives each object directly: use it to read, e.g. log every product name or total the prices. A C-style loop gives the index <code>i</code>: use it when you need the position, e.g. delete a product with <code>products.splice(i, 1)</code>.</p>",
          "id": "mB-t5"
        }
      ],
      "coding": [
        {
          "id": "mB-1",
          "marks": 6,
          "topic": [
            "func",
            "convert"
          ],
          "title": "Fuel cost (function with return)",
          "task": "<p>Write a function <code>fuelCost</code> that takes three parameters (km driven, litres used per 100 km, price per litre) and <strong>returns</strong> the trip cost:</p><pre>cost = km / 100 × litresPer100 × pricePerLitre</pre><p>Then write code that uses <code>prompt()</code> to ask for the three values (they can have decimals), calls <code>fuelCost</code>, and logs <samp>Trip cost: $X</samp>.</p>",
          "html": "",
          "prompts": [
            "250",
            "8",
            "1.5"
          ],
          "numeric": true,
          "exports": [
            "fuelCost"
          ],
          "rubric": [
            {
              "t": "Function with three parameters",
              "m": 1
            },
            {
              "t": "Correct calculation",
              "m": 1
            },
            {
              "t": "return (not console.log) inside the function",
              "m": 1
            },
            {
              "t": "Three prompts converted with parseFloat",
              "m": 1
            },
            {
              "t": "Calls the function and stores the result",
              "m": 1
            },
            {
              "t": "Logs with a template string",
              "m": 1
            }
          ],
          "model": "const fuelCost = (km, litresPer100, pricePerLitre) => {\n  const litres = km / 100 * litresPer100\n  return litres * pricePerLitre\n}\n\nconst km = parseFloat(prompt(\"How many km?\"))\nconst rate = parseFloat(prompt(\"Litres per 100 km?\"))\nconst price = parseFloat(prompt(\"Price per litre?\"))\nconst cost = fuelCost(km, rate, price)\nconsole.log(`Trip cost: $${cost}`)",
          "tests": [
            {
              "name": "250 km, 8 L/100, $1.50",
              "prompts": [
                "250",
                "8",
                "1.5"
              ],
              "steps": [
                {
                  "exp": [
                    {
                      "logNum": [
                        "trip",
                        30
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "120 km, 7.5 L/100, $1.60 (decimals)",
              "prompts": [
                "120",
                "7.5",
                "1.6"
              ],
              "steps": [
                {
                  "exp": [
                    {
                      "logNum": [
                        "trip",
                        14.4
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "fuelCost(500, 6, 2) returns 60",
              "prompts": [
                "1",
                "1",
                "1"
              ],
              "steps": [
                {
                  "call": "fuelCost",
                  "args": [
                    500,
                    6,
                    2
                  ],
                  "ret": 60
                }
              ]
            }
          ]
        },
        {
          "id": "mB-2",
          "marks": 8,
          "topic": [
            "aoo",
            "func"
          ],
          "title": "IT department report (array of objects)",
          "task": "<p>Write a function <code>itReport</code> that:</p><ol><li>logs the name of every employee in the <strong>IT</strong> department,</li><li>logs <samp>IT staff: N</samp>,</li><li>logs <samp>Top IT salary: NAME</samp> (the IT employee with the highest salary),</li><li>finally removes <strong>Tim</strong> from the array.</li></ol><p>Call <code>itReport()</code>. The array is already declared.</p>",
          "html": "",
          "exports": [
            "employees"
          ],
          "setup": {
            "name": "employees",
            "code": "const employees = [\n  { name: \"Jo\", dept: \"Sales\", salary: 52000 },\n  { name: \"Max\", dept: \"IT\", salary: 78000 },\n  { name: \"Sue\", dept: \"IT\", salary: 91000 },\n  { name: \"Tim\", dept: \"Sales\", salary: 47000 },\n  { name: \"Ana\", dept: \"HR\", salary: 60000 }\n]"
          },
          "rubric": [
            {
              "t": "for-of with if (e.dept === \"IT\")",
              "m": 1
            },
            {
              "t": "Logs each IT name",
              "m": 1
            },
            {
              "t": "Counter: let count = 0, +1 for each IT employee",
              "m": 1
            },
            {
              "t": "Tracks the highest IT salary and that employee's name",
              "m": 2
            },
            {
              "t": "Logs count and top name after the loop",
              "m": 1
            },
            {
              "t": "C-style loop + splice(i, 1) removes Tim",
              "m": 1
            },
            {
              "t": "Function declared and called",
              "m": 1
            }
          ],
          "model": "const itReport = () => {\n  let count = 0\n  let topSalary = 0\n  let topName = \"\"\n  for (let e of employees) {\n    if (e.dept === \"IT\") {\n      console.log(e.name)\n      count = count + 1\n      if (e.salary > topSalary) {\n        topSalary = e.salary\n        topName = e.name\n      }\n    }\n  }\n  console.log(`IT staff: ${count}`)\n  console.log(`Top IT salary: ${topName}`)\n  for (let i = 0; i < employees.length; i++) {\n    if (employees[i].name === \"Tim\") {\n      employees.splice(i, 1)\n    }\n  }\n}\nitReport()",
          "tests": [
            {
              "name": "Given employees",
              "steps": [
                {
                  "exp": [
                    {
                      "logHas": [
                        [
                          "max"
                        ],
                        [
                          "sue"
                        ],
                        [
                          "top it salary",
                          "sue"
                        ]
                      ]
                    },
                    {
                      "logNum": [
                        "it staff",
                        2
                      ]
                    },
                    {
                      "logNot": [
                        "jo",
                        "tim",
                        "ana"
                      ]
                    },
                    {
                      "path": "employees.length",
                      "eq": 4
                    },
                    {
                      "none": [
                        "employees",
                        "name",
                        "Tim"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "Different data (first employee isn't in IT)",
              "setup": "const employees = [\n  { name: \"Kai\", dept: \"Sales\", salary: 99000 },\n  { name: \"Zed\", dept: \"IT\", salary: 40000 },\n  { name: \"Tim\", dept: \"IT\", salary: 45000 }\n]",
              "steps": [
                {
                  "exp": [
                    {
                      "logHas": [
                        [
                          "zed"
                        ],
                        [
                          "top it salary",
                          "tim"
                        ]
                      ]
                    },
                    {
                      "logNum": [
                        "it staff",
                        2
                      ]
                    },
                    {
                      "logNot": [
                        "kai"
                      ]
                    },
                    {
                      "path": "employees.length",
                      "eq": 2
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "mB-3",
          "marks": 10,
          "topic": [
            "io",
            "scope",
            "cond"
          ],
          "title": "Pizza orders (page + global total)",
          "task": "<p>Small <strong>$10</strong>, Medium <strong>$14</strong>, Large <strong>$18</strong>; each topping <strong>$1.50</strong>; delivery adds <strong>$5</strong>. Each click adds <samp>&lt;li&gt;Small pizza, 2 toppings: $13&lt;/li&gt;</samp> to <code>#orders</code> (earlier orders stay on the list), shows <samp>Grand total: $T</samp> in <code>#grandTotal</code> (the sum of every order since the page loaded), and clears the toppings box.</p>",
          "html": "<select id=\"selSize\">\n  <option>Small</option>\n  <option>Medium</option>\n  <option>Large</option>\n</select>\n<label>Number of toppings</label>\n<input type=\"text\" id=\"txtToppings\"/>\n<label>Delivery?</label>\n<input type=\"checkbox\" id=\"cbDelivery\"/>\n<button id=\"btnOrder\">Add order</button>\n<ul id=\"orders\"></ul>\n<p id=\"grandTotal\"></p>",
          "numeric": true,
          "rubric": [
            {
              "t": "Size read with .value",
              "m": 1
            },
            {
              "t": "Toppings read with .value and parseInt",
              "m": 1
            },
            {
              "t": "Delivery read with .checked",
              "m": 1
            },
            {
              "t": "Base price with if / else if and ===",
              "m": 1
            },
            {
              "t": "Adds toppings × 1.5 and $5 delivery",
              "m": 1
            },
            {
              "t": "Grand total declared globally with let",
              "m": 1
            },
            {
              "t": "innerHTML += an <li> with a template string",
              "m": 1
            },
            {
              "t": "Grand total shown with .innerText",
              "m": 1
            },
            {
              "t": "Clears the toppings box",
              "m": 1
            },
            {
              "t": "addEventListener(\"click\", fn) with no ()",
              "m": 1
            }
          ],
          "model": "let grandTotal = 0\n\nconst addOrder = () => {\n  const size = document.querySelector(\"#selSize\").value\n  const toppings = parseInt(document.querySelector(\"#txtToppings\").value)\n  const delivery = document.querySelector(\"#cbDelivery\").checked\n  let price = 10\n  if (size === \"Medium\") {\n    price = 14\n  } else if (size === \"Large\") {\n    price = 18\n  }\n  price = price + toppings * 1.5\n  if (delivery === true) {\n    price = price + 5\n  }\n  grandTotal = grandTotal + price\n  document.querySelector(\"#orders\").innerHTML += `<li>${size} pizza, ${toppings} toppings: $${price}</li>`\n  document.querySelector(\"#grandTotal\").innerText = `Grand total: $${grandTotal}`\n  document.querySelector(\"#txtToppings\").value = \"\"\n}\ndocument.querySelector(\"#btnOrder\").addEventListener(\"click\", addOrder)",
          "tests": [
            {
              "name": "Three orders in a row",
              "steps": [
                {
                  "choose": "#selSize",
                  "v": "Small"
                },
                {
                  "set": "#txtToppings",
                  "v": "2"
                },
                {
                  "click": "#btnOrder"
                },
                {
                  "exp": [
                    {
                      "li": "#orders",
                      "n": 1
                    },
                    {
                      "liNum": [
                        "#orders",
                        0,
                        13
                      ]
                    },
                    {
                      "num": "#grandTotal",
                      "eq": 13
                    },
                    {
                      "value": "#txtToppings",
                      "eq": ""
                    }
                  ]
                },
                {
                  "choose": "#selSize",
                  "v": "Large"
                },
                {
                  "set": "#txtToppings",
                  "v": "0"
                },
                {
                  "tick": "#cbDelivery",
                  "v": true
                },
                {
                  "click": "#btnOrder"
                },
                {
                  "exp": [
                    {
                      "li": "#orders",
                      "n": 2
                    },
                    {
                      "liNum": [
                        "#orders",
                        1,
                        23
                      ]
                    },
                    {
                      "num": "#grandTotal",
                      "eq": 36
                    }
                  ]
                },
                {
                  "choose": "#selSize",
                  "v": "Medium"
                },
                {
                  "set": "#txtToppings",
                  "v": "3"
                },
                {
                  "tick": "#cbDelivery",
                  "v": false
                },
                {
                  "click": "#btnOrder"
                },
                {
                  "exp": [
                    {
                      "li": "#orders",
                      "n": 3
                    },
                    {
                      "liNum": [
                        "#orders",
                        2,
                        18.5
                      ]
                    },
                    {
                      "num": "#grandTotal",
                      "eq": 54.5
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
});
