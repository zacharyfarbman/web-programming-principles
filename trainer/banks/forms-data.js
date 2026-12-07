/*
 * Question bank: Forms & Data (tab "Forms & Data" in trainer/index.html).
 * Covers HTML forms and CSS for forms, client-side validation (HTML5 + JavaScript), and AJAX & JSON.
 * Guides: 04-forms (ref FORMS), 05-validation (ref VAL), 06-ajax-json (ref AJAX).
 *
 * Plain data, registered with WPP.addBank(id, data). Code is written in template literals, so a
 * template string inside model code is escaped as \` and \${ (and a regex \d as \\d).
 * Formats: see CONTRIBUTING.md ("Question formats"). After editing, run __selfTest() in the console.
 */
(function () {
  // ---- shared data for the AJAX problems ---------------------------------------------------
  const BREEDS_URL = "https://dog.ceo/api/breeds/list/all";
  const breeds4 = { status: "success", message: { affenpinscher: [], african: [], airedale: [], akita: [] } };
  const breeds2 = { status: "success", message: { beagle: [], boxer: [] } };
  const imgs = (breed, n) => ({ status: "success", message: Array.from({ length: n }, (_, i) => `https://images.dog.ceo/breeds/${breed}/n0208${i}_10${i}.jpg`) });
  const USERS_URL = "https://jsonplaceholder.typicode.com/users";
  const users3 = [
    { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", address: { street: "Kulas Light", city: "Gwenborough" }, phone: "1-770-736-8031", company: { name: "Romaguera-Crona" } },
    { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv", address: { street: "Victor Plains", city: "Wisokyburgh" }, phone: "010-692-6593", company: { name: "Deckow-Crist" } },
    { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net", address: { street: "Douglas Extension", city: "McKenziehaven" }, phone: "1-463-123-4447", company: { name: "Romaguera-Jacobson" } },
  ];
  const users2 = [
    { id: 7, name: "Ana Silva", username: "ana", email: "ana@example.com", address: { street: "King St", city: "Toronto" }, phone: "416-555-0101", company: { name: "Maple" } },
    { id: 8, name: "Bo Chen", username: "bo", email: "bo@example.com", address: { street: "Main St", city: "Ottawa" }, phone: "613-555-0102", company: { name: "Birch" } },
  ];
  const COURSES_URL = "https://api.example.com/courses";
  const courses = [{ code: "WEB222", title: "Web Programming", seats: 12 }, { code: "DBS211", title: "Databases", seats: 0 }];

  WPP.addBank("forms", {
    tab: "Forms & Data",
    short: "Forms · validation · AJAX",
    title: "Forms, validation, AJAX & JSON",
    blurb: "HTML forms and every control, styling forms with CSS (box-sizing, attribute selectors), HTML5 and JavaScript validation with error messages, and dynamic pages built with XMLHttpRequest and JSON.",
    format: [
      ["Time", "60 minutes"],
      ["Covers", "Forms & CSS · validation · AJAX & JSON"],
      ["Questions", "Terms & definitions + “show the correct code”: HTML, CSS and JavaScript"],
    ],
    guides: [["04-forms", "Forms & CSS"], ["05-validation", "Validation"], ["06-ajax-json", "AJAX & JSON"]],
    levels: {
      trace: { desc: "Write exactly what the console shows, one line per console.log. The traps here: form values are always strings, what JSON.stringify produces, and the order asynchronous code runs in. When a question includes a server reply, it arrives after all the other code has run." },
      build: { desc: "Write the HTML form or the CSS from memory. It's rendered in a real browser and checked: the right controls, names, labels, validation rules and computed styles. Use “Preview my page” to try your form, including the browser's own validation." },
      code: { desc: "Validation and AJAX problems. Your code runs against a real page: tests type into the form, submit it, and answer your XMLHttpRequests from a simulated server. Write on paper first if you can." },
    },
    recipes: {
      build: [{ title: "The form checklist (Forms guide §10)", steps: ["<form action method>", "type for each control", "name on every control", "id + <label for>", "value on radio / checkbox / option", "same name across a group", "validation attributes", "submit button"] }],
      code: [
        { title: "Validation recipe (Validation guide §9)", steps: ["Get the form", "Listen for submit", "READ each value (.value / .checked)", "trim / convert", "One if per rule + message", "Invalid: show messages, return false / preventDefault()", "Valid: hide messages"] },
        { title: "AJAX recipe (AJAX guide §12)", steps: ["Container with an id", "window.onload or a click", "new XMLHttpRequest()", "onload: JSON.parse in try", "onerror: message", "open(\"GET\", url)", "send()", "Loop → createElement → appendChild"] },
      ],
    },
    topics: [
      ["form", "The form element: action, method, GET vs POST"],
      ["inputs", "Input types & attributes"],
      ["controls", "select, textarea, button, datalist"],
      ["labels", "Labels, fieldset & legend"],
      ["css", "Styling forms: box-sizing & selectors"],
      ["html5val", "HTML5 validation: types & attributes"],
      ["jsfields", "Reading form fields in JavaScript"],
      ["submit", "The submit event & error messages"],
      ["ajax", "AJAX & asynchronous code"],
      ["xhr", "XMLHttpRequest & event handlers"],
      ["json", "JSON & data formats"],
      ["dom", "Building the page from data"],
      ["cors", "Origins, CORS & beyond XHR"],
    ],

    /* ================================================================ Level: Recognize */
    mcq: [
      { id: "fd-m1", topic: "form", ref: "FORMS §2.2", q: "A form has no <code>method</code> attribute. How does the browser send its data?",
        opts: ["With GET, as a query string on the URL", "With POST, in the request body", "It doesn't send anything until a method is set", "With POST, but only over HTTPS"], a: 0,
        why: "GET is the default. The fields are appended to the URL as <code>?name=value&amp;name=value</code>." },
      { id: "fd-m2", topic: "form", ref: "FORMS §2.2", q: "Which is the best reason to use <code>method=\"post\"</code> for a login form?",
        opts: ["POST encrypts the password", "The data goes in the request body instead of the URL, so it isn't in the address bar, history or bookmarks", "POST is faster than GET", "GET can't send text fields"], a: 1,
        why: "POST keeps the data out of the URL and can send more. It does <strong>not</strong> encrypt anything: only HTTPS does." },
      { id: "fd-m3", topic: "form", ref: "FORMS §2.2", q: "A search form has <code>action=\"/search\"</code>, the default method, and a textbox <code>name=\"q\"</code>. The user types <samp>red shoes</samp>. Which URL is requested?",
        opts: ["<code>/search/red shoes</code>", "<code>/search?q=red+shoes</code>", "<code>/search#q=red+shoes</code>", "<code>/search</code> with <code>q=red+shoes</code> in the body"], a: 1,
        why: "GET puts <code>name=value</code> pairs after a <code>?</code>; spaces become <code>+</code>." },
      { id: "fd-m4", topic: "form", ref: "FORMS §2.1", q: "What does <code>action=\"#\"</code> on a form mean?",
        opts: ["Submit to the home page", "The form is processed in the browser; it isn't sent to a server URL", "Submit to a random server", "The form is disabled"], a: 1,
        why: "<code>#</code> means “this page”. It's used for front-end apps where JavaScript handles the data." },
      { id: "fd-m5", topic: "form", ref: "FORMS §2.3", q: "A form contains <code>&lt;input type=\"file\"&gt;</code>. Which attributes must the <code>&lt;form&gt;</code> have?",
        opts: ["<code>method=\"get\"</code> and <code>enctype=\"text/plain\"</code>", "<code>method=\"post\"</code> and <code>enctype=\"multipart/form-data\"</code>", "<code>action=\"#\"</code> only", "<code>upload=\"true\"</code>"], a: 1,
        why: "Whole files are sent along with the other values, so the form needs POST and the multipart encoding." },
      { id: "fd-m6", topic: "inputs", ref: "FORMS §3", q: "A textbox has <code>id=\"email\"</code> but no <code>name</code>. What does the server receive for it when the form is submitted?",
        opts: ["<code>email=…</code>, using the id", "Nothing: a field without a name isn't sent", "An error", "<code>undefined=…</code>"], a: 1,
        why: "Data is sent as <code>name=value</code> pairs. The <code>id</code> is for the page (labels, CSS, JavaScript); the <code>name</code> is for the data." },
      { id: "fd-m7", topic: "inputs", ref: "FORMS §3.3", q: "What makes three radio buttons behave as one group where only one can be chosen?",
        opts: ["They are inside the same <code>&lt;div&gt;</code>", "They have the same <code>id</code>", "They have the same <code>name</code>", "They have the same <code>value</code>"], a: 2,
        why: "Same <code>name</code> = one group. Each one needs its own <code>id</code> and its own <code>value</code>." },
      { id: "fd-m8", topic: "inputs", ref: "FORMS §3.4", q: "Checkboxes named <code>os</code> with values <code>W11</code>, <code>MCO</code>, <code>LNX</code>; the user ticks the last two. What's sent?",
        opts: ["<code>os=MCO,LNX</code>", "<code>os=MCO&amp;os=LNX</code>", "<code>os=on&amp;os=on</code>", "<code>os=false&amp;os=true&amp;os=true</code>"], a: 1,
        why: "Every ticked box sends its own <code>name=value</code> pair. Unticked boxes send nothing." },
      { id: "fd-m9", topic: "inputs", ref: "FORMS §3.2", q: "What does the <code>value</code> attribute do on <code>&lt;input type=\"submit\"&gt;</code>?",
        opts: ["Sets the text shown on the button", "Sets the URL the form is sent to", "Makes the button required", "Nothing"], a: 0,
        why: "On buttons, <code>value</code> is the label. (If the button has a <code>name</code>, the pair is also sent, which tells the server which button was clicked.)" },
      { id: "fd-m10", topic: "inputs", ref: "FORMS §3.1", q: "What is <code>&lt;input type=\"hidden\" name=\"source\" value=\"hp\"&gt;</code> for?",
        opts: ["It hides the whole form", "It stores data the user doesn't see, which is still sent with the form", "It's a password field", "It's ignored when submitting"], a: 1,
        why: "Hidden inputs are like variables the page sends along. Google sends <code>source=hp</code> to record that the search came from the home page." },
      { id: "fd-m11", topic: "inputs", ref: "FORMS §5", q: "Two fields can't be edited: one is <code>disabled</code>, the other <code>readonly</code>. Which values are submitted?",
        opts: ["Both", "Neither", "Only the readonly one", "Only the disabled one"], a: 2,
        why: "<strong>disabled: not sent</strong> (and not validated). <strong>readonly: sent</strong>." },
      { id: "fd-m12", topic: "inputs", ref: "FORMS §5", q: "Which statement about <code>placeholder=\"dd-mm-yyyy\"</code> is true?",
        opts: ["It's the default value and is sent if the user types nothing", "It's a hint shown while the field is empty; it isn't part of the value", "It makes the field required", "It validates the format"], a: 1,
        why: "Placeholder text disappears when the user types and is never sent." },
      { id: "fd-m13", topic: "inputs", ref: "FORMS §4", q: "Which input type would show a slider?",
        opts: ["<code>number</code>", "<code>range</code>", "<code>slider</code>", "<code>scroll</code>"], a: 1,
        why: "<code>type=\"range\"</code> is a number between <code>min</code> and <code>max</code>, displayed as a slider." },
      { id: "fd-m14", topic: "inputs", ref: "FORMS §4", q: "<code>&lt;input type=\"number\" id=\"qty\"&gt;</code> holds 7. What is <code>typeof document.querySelector(\"#qty\").value</code>?",
        opts: ["<code>\"number\"</code>", "<code>\"string\"</code>", "<code>\"integer\"</code>", "<code>\"object\"</code>"], a: 1,
        why: "Whatever the input type, <code>.value</code> is always a string. Convert with <code>parseInt</code> or <code>parseFloat</code> before doing maths." },
      { id: "fd-m15", topic: "inputs", ref: "FORMS §5.1", q: "How is an <code>&lt;input&gt;</code> connected to a <code>&lt;datalist&gt;</code> of suggestions?",
        opts: ["The input's <code>list</code> equals the datalist's <code>id</code>", "The datalist's <code>for</code> equals the input's <code>id</code>", "The datalist goes inside the input", "They share a <code>name</code>"], a: 0,
        why: "<code>&lt;input list=\"subjects\"&gt;</code> + <code>&lt;datalist id=\"subjects\"&gt;</code>." },
      { id: "fd-m16", topic: "inputs", ref: "FORMS §5", q: "Which attribute sets the order controls receive focus when the user presses Tab?",
        opts: ["<code>order</code>", "<code>tabindex</code>", "<code>autofocus</code>", "<code>focus</code>"], a: 1,
        why: "<code>tabindex</code> (lowest first). It's a global attribute: any element can have it." },
      { id: "fd-m17", topic: "controls", ref: "FORMS §6.1", q: "In a drop-down list, where do <code>name</code> and <code>value</code> go?",
        opts: ["Both on <code>&lt;select&gt;</code>", "<code>name</code> on <code>&lt;select&gt;</code>, <code>value</code> on each <code>&lt;option&gt;</code>", "<code>name</code> on each <code>&lt;option&gt;</code>, <code>value</code> on <code>&lt;select&gt;</code>", "Both on each <code>&lt;option&gt;</code>"], a: 1,
        why: "The select is the one field (one name); each option says what to send if it's chosen." },
      { id: "fd-m18", topic: "controls", ref: "FORMS §6.1", q: "<code>&lt;option&gt;Toronto&lt;/option&gt;</code> has no <code>value</code>. What's sent if it's chosen?",
        opts: ["Nothing", "<code>on</code>", "Its text, <code>Toronto</code>", "Its index"], a: 2,
        why: "With no value attribute, the option's text becomes its value." },
      { id: "fd-m19", topic: "controls", ref: "FORMS §6.2", q: "How do you give a <code>&lt;textarea&gt;</code> default text?",
        opts: ["<code>value=\"…\"</code>", "Between its opening and closing tags", "<code>text=\"…\"</code>", "<code>placeholder</code> is the only way"], a: 1,
        why: "A textarea has no <code>value</code> attribute. (JavaScript still reads it with <code>.value</code>.)" },
      { id: "fd-m20", topic: "controls", ref: "FORMS §6.3", q: "Inside a form, <code>&lt;button&gt;Check&lt;/button&gt;</code> (no type) is clicked. What happens?",
        opts: ["Nothing, unless JavaScript listens", "It submits the form", "It resets the form", "It's an error: buttons need a type"], a: 1,
        why: "A <code>&lt;button&gt;</code> with no type inside a form is a submit button. Use <code>type=\"button\"</code> for JavaScript-only buttons." },
      { id: "fd-m21", topic: "controls", ref: "FORMS §6.1", q: "Which attributes turn a <code>&lt;select&gt;</code> into a scrolling list where several options can be chosen?",
        opts: ["<code>multiple</code> and <code>size</code>", "<code>list</code> and <code>rows</code>", "<code>checked</code> and <code>size</code>", "<code>optgroup</code>"], a: 0,
        why: "<code>multiple</code> allows several choices; <code>size=\"5\"</code> shows 5 lines. <code>&lt;optgroup label&gt;</code> only groups options under a heading." },
      { id: "fd-m22", topic: "labels", ref: "FORMS §7.1", q: "A label is <code>&lt;label for=\"email\"&gt;</code> and the input is <code>&lt;input name=\"email\" id=\"mail\"&gt;</code>. Why doesn't clicking the label focus the input?",
        opts: ["Labels never do that", "<code>for</code> must match the input's <code>id</code> (<code>mail</code>), not its name", "The label must come after the input", "The input needs a <code>type</code>"], a: 1,
        why: "<code>for</code> = the control's <code>id</code>." },
      { id: "fd-m23", topic: "labels", ref: "FORMS §7.2", q: "Which pair of elements groups related controls with a caption?",
        opts: ["<code>&lt;div&gt;</code> and <code>&lt;h3&gt;</code>", "<code>&lt;fieldset&gt;</code> and <code>&lt;legend&gt;</code>", "<code>&lt;group&gt;</code> and <code>&lt;caption&gt;</code>", "<code>&lt;optgroup&gt;</code> and <code>&lt;label&gt;</code>"], a: 1,
        why: "<code>&lt;fieldset&gt;</code> draws the group's box; <code>&lt;legend&gt;</code> is its caption." },
      { id: "fd-m24", topic: "css", ref: "FORMS §8.1", q: "What does <code>box-sizing: border-box</code> do?",
        opts: ["Adds a border to the box", "Makes <code>width</code> include the padding and border, so controls given the same width are exactly that wide", "Removes the margin", "Puts the controls in a flex box"], a: 1,
        why: "With the default <code>content-box</code>, padding and border are added on top of the width, and different controls end up different sizes." },
      { id: "fd-m25", topic: "css", ref: "FORMS §8.2", q: "<code>label { width: 120px; }</code> has no effect. Why?",
        opts: ["Labels can't be styled", "<code>&lt;label&gt;</code> is inline, and inline elements ignore width: add <code>display: inline-block</code>", "It needs <code>!important</code>", "Width must be in <code>em</code>"], a: 1,
        why: "<code>inline-block</code> keeps the label on the same line as its control but lets it take a width, so labels line up." },
      { id: "fd-m26", topic: "css", ref: "FORMS §9.2", q: "Which selector matches only submit buttons made with <code>&lt;input&gt;</code>?",
        opts: ["<code>input.submit</code>", "<code>input[type=\"submit\"]</code>", "<code>input [type=\"submit\"]</code>", "<code>#submit</code>"], a: 1,
        why: "An attribute selector, with <strong>no space</strong>. With a space it's a descendant selector (something inside an input), which never matches." },
      { id: "fd-m27", topic: "css", ref: "FORMS §9.2", q: "What does <code>a[href$=\".pdf\"]</code> select?",
        opts: ["Links whose href starts with .pdf", "Links whose href ends with .pdf", "Links whose href contains .pdf", "Every link to a PDF or image"], a: 1,
        why: "<code>^=</code> starts with, <code>$=</code> ends with, <code>*=</code> contains." },
      { id: "fd-m28", topic: "css", ref: "FORMS §9.3", q: "Which selector matches an input that comes <em>immediately</em> after a label?",
        opts: ["<code>label input</code>", "<code>label &gt; input</code>", "<code>label + input</code>", "<code>label ~ input</code>"], a: 2,
        why: "<code>+</code> is the adjacent sibling selector. <code>~</code> matches every later sibling; a space means descendant; <code>&gt;</code> means child." },
      { id: "fd-m29", topic: ["css", "html5val"], ref: "FORMS §9.4", q: "Which pseudo-class styles a field whose value breaks one of its validation rules?",
        opts: ["<code>:required</code>", "<code>:invalid</code>", "<code>:error</code>", "<code>:wrong</code>"], a: 1,
        why: "<code>:valid</code> / <code>:invalid</code>. Also <code>:required</code> / <code>:optional</code> and <code>:in-range</code> / <code>:out-of-range</code>." },
      { id: "fd-m30", topic: "html5val", ref: "VAL §1", q: "Which is <strong>not</strong> an advantage of client-side validation?",
        opts: ["It saves bandwidth and server load", "Users get immediate feedback", "Users get feedback while they're still on the field", "The server no longer has to validate the data"], a: 3,
        why: "The server must always re-validate: client-side checks can be switched off or bypassed." },
      { id: "fd-m31", topic: "html5val", ref: "VAL §2", q: "Which input type has <strong>no</strong> built-in validation?",
        opts: ["<code>email</code>", "<code>url</code>", "<code>tel</code>", "<code>number</code>"], a: 2,
        why: "Phone formats differ too much around the world. Add a <code>pattern</code> if you need one." },
      { id: "fd-m32", topic: "html5val", ref: "VAL §3.3", q: "A field has <code>pattern=\"\\d{3}\"</code>. Which value is accepted?",
        opts: ["<code>12345</code>", "<code>abc123</code>", "<code>123</code>", "<code>12</code>"], a: 2,
        why: "The pattern must match the <strong>whole</strong> value: exactly three digits." },
      { id: "fd-m33", topic: "html5val", ref: "VAL §3.1", q: "How do you make a <code>&lt;select&gt;</code> fail <code>required</code> until the user picks a real option?",
        opts: ["Put <code>required</code> on every option", "Make the first option a placeholder with <code>value=\"\"</code> and put <code>required</code> on the select", "Use <code>pattern</code>", "Selects can't be required"], a: 1,
        why: "An empty value counts as “no answer”." },
      { id: "fd-m34", topic: "html5val", ref: "VAL §2", q: "<code>&lt;input type=\"number\" min=\"0\" max=\"10\" step=\"2\"&gt;</code>. Which value is <strong>invalid</strong>?",
        opts: ["<code>0</code>", "<code>4</code>", "<code>7</code>", "<code>10</code>"], a: 2,
        why: "Steps of 2 counted from <code>min</code> 0: only 0, 2, 4, 6, 8, 10 are allowed." },
      { id: "fd-m35", topic: "jsfields", ref: "VAL §6.2", q: "A form field is <code>&lt;input name=\"post-code\"&gt;</code>. Which line reads its value?",
        opts: ["<code>form.post-code.value</code>", "<code>form[\"post-code\"].value</code>", "<code>form.postCode.value</code>", "<code>form(\"post-code\").value</code>"], a: 1,
        why: "A hyphen would be read as subtraction, so use bracket notation." },
      { id: "fd-m36", topic: "jsfields", ref: "VAL §6.3", q: "How do you find out whether the checkbox <code>#agree</code> is ticked?",
        opts: ["<code>.value</code> is <code>\"yes\"</code>", "<code>.checked</code> is <code>true</code>", "<code>.selected</code> is <code>true</code>", "<code>.innerText</code> is <code>\"on\"</code>"], a: 1,
        why: "<code>.checked</code> is a boolean. A checkbox's <code>.value</code> is just <code>\"on\"</code> unless you set one." },
      { id: "fd-m37", topic: "jsfields", ref: "VAL §6.3", q: "What does <code>select.selectedIndex</code> equal when no option is chosen?",
        opts: ["<code>0</code>", "<code>null</code>", "<code>-1</code>", "<code>undefined</code>"], a: 2,
        why: "<code>-1</code> = nothing selected. Otherwise it's the index into <code>select.options</code>." },
      { id: "fd-m38", topic: "submit", ref: "VAL §7.1", q: "Inside <code>form.addEventListener(\"submit\", function (event) { … })</code>, which line stops the form from being sent?",
        opts: ["<code>return false</code>", "<code>event.preventDefault()</code>", "<code>form.stop()</code>", "<code>event.cancel = true</code>"], a: 1,
        why: "<code>return false</code> only works with the <code>form.onsubmit = function () {…}</code> property. In an <code>addEventListener</code> handler it does nothing." },
      { id: "fd-m39", topic: "submit", ref: "VAL §7.1", q: "Why listen for <code>submit</code> on the form instead of <code>click</code> on the Submit button?",
        opts: ["Click events don't work on buttons", "Pressing Enter in a field also submits the form without clicking the button", "Submit events are faster", "There's no difference"], a: 1,
        why: "The submit event catches every way of submitting." },
      { id: "fd-m40", topic: "submit", ref: "VAL §7", q: "A field is <code>required</code> and empty. The user clicks Submit. When does your <code>submit</code> handler run?",
        opts: ["Before the browser checks the field", "It doesn't: the browser's validation blocks the submission first, so the event never fires", "After the data has been sent", "Twice"], a: 1,
        why: "HTML5 validation runs first. The submit event only fires once the built-in checks pass." },
      { id: "fd-m41", topic: "submit", ref: "VAL §7.2", q: "An error box is hidden with the class <code>hidden</code>. Which line shows it?",
        opts: ["<code>box.classList.add(\"hidden\")</code>", "<code>box.classList.remove(\"hidden\")</code>", "<code>box.hidden = \"remove\"</code>", "<code>box.style = \"show\"</code>"], a: 1,
        why: "Remove the hiding class to show it; add it back to hide it." },
      { id: "fd-m42", topic: "ajax", ref: "AJAX §1", q: "What does AJAX stand for?",
        opts: ["Asynchronous JavaScript and XML", "Advanced JSON and XHTML", "Application JavaScript Access eXtension", "Automatic JavaScript and XHR"], a: 0,
        why: "Coined by Jesse James Garrett in 2005." },
      { id: "fd-m43", topic: "ajax", ref: "AJAX §2.1", q: "What does “asynchronous” mean for an XHR request?",
        opts: ["The page reloads when the reply comes", "The request runs in the background; the code keeps going, and a handler runs later when the reply arrives", "The browser freezes until the reply arrives", "The request is sent twice"], a: 1,
        why: "It doesn't block the page. That's why code that uses the data goes inside <code>onload</code>." },
      { id: "fd-m44", topic: "xhr", ref: "AJAX §3", q: "Which order of XHR steps is correct?",
        opts: ["open → send → new → onload", "new → onload → open → send", "send → open → onload → new", "new → send → open → onload"], a: 1,
        why: "Create it, set the handlers, open the request, send it." },
      { id: "fd-m45", topic: "xhr", ref: "AJAX §3.1", q: "The server replies <code>404 Not Found</code>. Which handler runs?",
        opts: ["<code>onerror</code>", "<code>onload</code>, so check <code>this.status</code>", "Neither", "Both"], a: 1,
        why: "The server did reply, so it's a load. <code>onerror</code> is for network-level failures: offline, unreachable, or blocked by CORS." },
      { id: "fd-m46", topic: "xhr", ref: "AJAX §3.1", q: "What type is <code>this.responseText</code> when the server sends JSON?",
        opts: ["Object", "Array", "String", "It depends on the data"], a: 2,
        why: "Always a string. <code>JSON.parse(this.responseText)</code> turns it into an object or array." },
      { id: "fd-m47", topic: "xhr", ref: "AJAX §4", q: "Which line starts <code>loadData</code> once the page has finished loading?",
        opts: ["<code>window.onload = loadData()</code>", "<code>window.onload = loadData</code>", "<code>window.load(loadData)</code>", "<code>document.onload = \"loadData\"</code>"], a: 1,
        why: "Assign the function itself. With <code>()</code> it runs right away and its return value becomes the handler. The modern form is <code>window.addEventListener(\"load\", loadData)</code>." },
      { id: "fd-m48", topic: "json", ref: "AJAX §5.1", q: "Which of these is valid JSON?",
        opts: ["<code>{ name: \"Apple\" }</code>", "<code>{ 'name': 'Apple' }</code>", "<code>{ \"name\": \"Apple\" }</code>", "<code>{ \"name\": \"Apple\", }</code>"], a: 2,
        why: "Keys and strings must use double quotes, with no trailing comma." },
      { id: "fd-m49", topic: "json", ref: "AJAX §5.1", q: "Which value can't appear in JSON?",
        opts: ["<code>null</code>", "<code>true</code>", "A function", "An array"], a: 2,
        why: "JSON is data only: string, number, object, array, boolean, null." },
      { id: "fd-m50", topic: "json", ref: "AJAX §6", q: "What does <code>JSON.stringify({ a: 1 })</code> return?",
        opts: ["An object <code>{ a: 1 }</code>", "The string <code>'{\"a\":1}'</code>", "The string <code>'{a:1}'</code>", "<code>1</code>"], a: 1,
        why: "<code>stringify</code> serializes an object to a JSON string; <code>parse</code> goes the other way." },
      { id: "fd-m51", topic: "json", ref: "AJAX §6", q: "Why is <code>JSON.parse</code> often wrapped in <code>try…catch</code>?",
        opts: ["It's slow", "It throws an error when the text isn't valid JSON", "It returns a Promise", "It needs the network"], a: 1,
        why: "An error page or empty reply would crash the handler. <code>catch</code> lets you show a message instead." },
      { id: "fd-m52", topic: "json", ref: "AJAX §5", q: "How is XML different from HTML?",
        opts: ["XML can't have attributes", "In XML you create your own tags and structure", "XML is only for images", "XML uses curly braces"], a: 1,
        why: "Both are markup languages; HTML's tags are fixed, XML's are whatever you define. Most of the web now uses JSON instead." },
      { id: "fd-m53", topic: "dom", ref: "AJAX §8.2", q: "The Dog API returns <code>{\"status\":\"success\",\"message\":{\"beagle\":[],\"boxer\":[]}}</code>, parsed into <code>response</code>. Which line gives <code>[\"beagle\", \"boxer\"]</code>?",
        opts: ["<code>Object.keys(response)</code>", "<code>Object.keys(response.message)</code>", "<code>response.message.keys</code>", "<code>response.breeds</code>"], a: 1,
        why: "The breeds are the <em>keys</em> of the <code>message</code> object. <code>Object.keys(response)</code> would give <code>[\"status\", \"message\"]</code>." },
      { id: "fd-m54", topic: "dom", ref: "AJAX §7", q: "Which sequence puts a new <code>&lt;img&gt;</code> on the page?",
        opts: ["<code>new Image(url).show()</code>", "<code>document.createElement(\"img\")</code>, set <code>.src</code>, then <code>container.appendChild(img)</code>", "<code>container.src = url</code>", "<code>document.img = url</code>"], a: 1,
        why: "Create it, set its properties, then append it to an element that's on the page." },
      { id: "fd-m55", topic: "cors", ref: "AJAX §10", q: "Which pair of URLs has the <strong>same origin</strong>?",
        opts: ["<code>https://a.com/x</code> and <code>http://a.com/x</code>", "<code>https://a.com/x</code> and <code>https://a.com/y/z</code>", "<code>https://a.com</code> and <code>https://api.a.com</code>", "<code>https://a.com</code> and <code>https://a.com:8080</code>"], a: 1,
        why: "Origin = protocol + host + port. Only the path differs in that pair." },
      { id: "fd-m56", topic: "cors", ref: "AJAX §10", q: "An XHR request to another website fails with a console error, but the URL opens fine in the address bar. Most likely cause?",
        opts: ["The URL is misspelled", "CORS: the other server doesn't send <code>Access-Control-Allow-Origin</code>", "XHR only works with POST", "JSON.parse failed"], a: 1,
        why: "The same-origin policy blocks it unless that server opts in with a CORS header such as <code>Access-Control-Allow-Origin: *</code>." },
      { id: "fd-m57", topic: "cors", ref: "AJAX §11", q: "Which technology gives a two-way, long-running connection, as a chat app needs?",
        opts: ["Polling with setTimeout", "Server-Sent Events", "WebSockets", "XMLHttpRequest"], a: 2,
        why: "Server-Sent Events are one-way (server → browser). WebSockets are bi-directional." },
      { id: "fd-m58", topic: "cors", ref: "AJAX §11", q: "What does <code>fetch()</code> use to deliver its result?",
        opts: ["An <code>onload</code> property", "Promises: <code>.then()</code> and <code>.catch()</code>", "A callback named <code>done</code>", "It's synchronous"], a: 1,
        why: "fetch is the modern, Promise-based request API, covered in later courses." },
    ],

    /* ================================================================ Level: Trace */
    trace: [
      { id: "fd-t1", topic: ["inputs", "jsfields"], ref: "FORMS §4", prompts: [],
        html: `<input type="number" id="qty" value="5" />`,
        code: `const qty = document.querySelector("#qty").value
console.log(typeof qty)
console.log(qty + 1)
console.log(parseInt(qty) + 1)`,
        answer: ["string", "51", "6"],
        why: "A number input's <code>.value</code> is still the string <code>\"5\"</code>, so <code>+ 1</code> joins text. Convert it first." },
      { id: "fd-t2", topic: "jsfields", ref: "VAL §6.3", prompts: [],
        html: `<input type="checkbox" id="agree" checked />`,
        code: `const box = document.querySelector("#agree")
console.log(box.checked)
console.log(box.value)`,
        answer: ["true", "on"],
        why: "Read a checkbox with <code>.checked</code>. With no value attribute, its <code>.value</code> is just <code>\"on\"</code>." },
      { id: "fd-t3", topic: ["jsfields", "controls"], ref: "VAL §6.3", prompts: [],
        html: `<select id="size">
  <option value="S">Small</option>
  <option value="M" selected>Medium</option>
  <option value="L">Large</option>
</select>`,
        code: `const sel = document.querySelector("#size")
console.log(sel.value)
console.log(sel.selectedIndex)
console.log(sel.options[2].innerText)`,
        answer: ["M", "1", "Large"],
        why: "<code>.value</code> is the chosen option's <em>value</em>; <code>selectedIndex</code> counts from 0; <code>options[2]</code> is the third option." },
      { id: "fd-t4", topic: "jsfields", ref: "VAL §6.3", prompts: [],
        html: `<form id="f">
  <input type="radio" name="colour" value="red" />
  <input type="radio" name="colour" value="green" checked />
  <input type="radio" name="colour" value="blue" />
</form>`,
        code: `const form = document.forms["f"]
let chosen = "none"
Array.from(form.colour).forEach(function (r) {
  if (r.checked) {
    chosen = r.value
  }
})
console.log(form.colour.length)
console.log(chosen)`,
        answer: ["3", "green"],
        why: "<code>form.colour</code> is the list of all three radios sharing that name; the loop keeps the checked one's value." },
      { id: "fd-t5", topic: "jsfields", ref: "VAL §6.3", prompts: [],
        html: `<input type="checkbox" name="os" value="W11" />
<input type="checkbox" name="os" value="MCO" checked />
<input type="checkbox" name="os" value="LNX" checked />`,
        code: `const ticked = document.querySelectorAll('input[name="os"]:checked')
const values = []
for (const box of ticked) {
  values.push(box.value)
}
console.log(ticked.length)
console.log(values.join(", "))`,
        answer: ["2", "MCO, LNX"],
        why: "<code>:checked</code> selects only the ticked boxes." },
      { id: "fd-t6", topic: "jsfields", ref: "VAL §6.2", prompts: [],
        html: `<form id="info">
  <input name="number-list" value=" 4 , 5,6 " />
</form>`,
        code: `const form = document.forms["info"]
const raw = form["number-list"].value
const list = raw.trim().split(/[ ,]+/)
console.log(list.length)
console.log(list.join("|"))`,
        answer: ["3", "4|5|6"],
        why: "<code>trim()</code> removes the outer spaces, then <code>split(/[ ,]+/)</code> splits on every run of spaces and commas." },
      { id: "fd-t7", topic: "submit", ref: "VAL §8", prompts: [],
        code: `const isNumber = function (n) {
  return !isNaN(n)
}
console.log(["1", "22", "3"].every(isNumber))
console.log(["1", "x", "3"].every(isNumber))
console.log(["1", "x", "3"].some(isNumber))`,
        answer: ["true", "false", "true"],
        why: "<code>every</code> needs all items to pass; <code>some</code> needs at least one." },
      { id: "fd-t8", topic: "json", ref: "AJAX §6", prompts: [],
        code: `const apple = { name: "Apple", price: 1.29 }
console.log(JSON.stringify(apple))
console.log(JSON.stringify([1, "two", true, null]))`,
        answer: ["{\"name\":\"Apple\",\"price\":1.29}", "[1,\"two\",true,null]"],
        why: "stringify double-quotes every key and string and adds no spaces." },
      { id: "fd-t9", topic: "json", ref: "AJAX §6", prompts: [],
        code: `const data = { a: 1, b: undefined, c: NaN, d: function () { return 1 } }
console.log(JSON.stringify(data))`,
        answer: ["{\"a\":1,\"c\":null}"],
        why: "JSON has no undefined or functions, so those keys are left out. NaN becomes null." },
      { id: "fd-t10", topic: "json", ref: "AJAX §8.2", prompts: [],
        code: `const text = '{"status":"success","message":{"beagle":[],"boxer":["french"]}}'
const data = JSON.parse(text)
console.log(typeof text)
console.log(typeof data)
console.log(Object.keys(data.message).length)
console.log(data.message.boxer[0])`,
        answer: ["string", "object", "2", "french"],
        why: "Before parsing it's a string; after, an object you can walk with dots and brackets." },
      { id: "fd-t11", topic: "json", ref: "AJAX §6", prompts: [],
        code: `try {
  JSON.parse("{'a': 1}")
  console.log("parsed")
} catch (e) {
  console.log("invalid JSON")
}
console.log("done")`,
        answer: ["invalid JSON", "done"],
        why: "Single quotes aren't valid JSON, so parse throws and the catch block runs. The code carries on afterwards." },
      { id: "fd-t12", topic: ["ajax", "xhr"], ref: "AJAX §2.1", prompts: [],
        xhr: { "https://api.example.com/data": { body: "hi" } },
        code: `console.log("1: before")
const xhr = new XMLHttpRequest()
xhr.onload = function () {
  console.log(\`3: got \${this.responseText}\`)
}
xhr.open("GET", "https://api.example.com/data")
xhr.send()
console.log("2: after send")`,
        answer: ["1: before", "2: after send", "3: got hi"],
        why: "Asynchronous: <code>send()</code> returns straight away, and <code>onload</code> runs later, when the reply arrives." },
      { id: "fd-t13", topic: "xhr", ref: "AJAX §3.1", prompts: [],
        xhr: { "https://api.example.com/missing": { status: 404, body: "Not Found" } },
        code: `const xhr = new XMLHttpRequest()
xhr.onload = function () {
  console.log(\`load: \${this.status}\`)
}
xhr.onerror = function () {
  console.log("error")
}
xhr.open("GET", "https://api.example.com/missing")
xhr.send()`,
        answer: ["load: 404"],
        why: "A 404 is still a reply, so <code>onload</code> runs. Check <code>this.status</code>." },
      { id: "fd-t14", topic: "xhr", ref: "AJAX §3.1", prompts: [],
        xhr: { "https://api.example.com/data": { error: true } },
        code: `const xhr = new XMLHttpRequest()
xhr.onload = function () {
  console.log("loaded")
}
xhr.onerror = function () {
  console.log("error: no connection")
}
xhr.open("GET", "https://api.example.com/data")
xhr.send()
console.log("sent")`,
        answer: ["sent", "error: no connection"],
        why: "The request fails at the network level, so <code>onerror</code> runs (later) and <code>onload</code> never does." },
      { id: "fd-t15", topic: ["xhr", "json"], ref: "AJAX §9", prompts: [],
        xhr: { [USERS_URL]: { body: users3, preview: "[\n  { \"id\": 1, \"name\": \"Leanne Graham\", \"address\": { \"city\": \"Gwenborough\" }, … },\n  { \"id\": 2, \"name\": \"Ervin Howell\", \"address\": { \"city\": \"Wisokyburgh\" }, … },\n  { \"id\": 3, \"name\": \"Clementine Bauch\", \"address\": { \"city\": \"McKenziehaven\" }, … }\n]" } },
        code: `const xhr = new XMLHttpRequest()
xhr.onload = function () {
  console.log(typeof this.responseText)
  const users = JSON.parse(this.responseText)
  console.log(users.length)
  console.log(users[1].address.city)
}
xhr.open("GET", "${USERS_URL}")
xhr.send()`,
        answer: ["string", "3", "Wisokyburgh"],
        why: "responseText is a string; after parsing it's an array of 3 user objects. <code>users[1]</code> is the second user." },
      { id: "fd-t16", topic: "xhr", ref: "AJAX §4", prompts: [],
        code: `console.log("script runs")
window.onload = function () {
  console.log("page loaded")
}
console.log("handler set")`,
        answer: ["script runs", "handler set", "page loaded"],
        why: "Setting <code>onload</code> doesn't run it. The browser calls it after the page finishes loading, after the script." },
      { id: "fd-t17", topic: ["xhr", "dom"], ref: "AJAX §8.2", prompts: [],
        xhr: { [BREEDS_URL]: { body: breeds2 } },
        html: `<select id="breeds"></select>`,
        code: `window.onload = function () {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    const response = JSON.parse(this.responseText)
    const breeds = Object.keys(response.message)
    breeds.forEach(function (b) {
      const option = document.createElement("option")
      option.value = b
      option.innerHTML = b
      document.querySelector("#breeds").appendChild(option)
    })
    console.log(document.querySelector("#breeds").options.length)
  }
  xhr.open("GET", "${BREEDS_URL}")
  xhr.send()
  console.log("requested")
}`,
        answer: ["requested", "2"],
        why: "The load handler sends the request and logs straight away; the options are only added when the reply arrives." },
    ],

    /* ================================================================ Level: Complete */
    fill: [
      { id: "fd-f1", topic: "inputs", ref: "FORMS §3.3", lang: "html", title: "A radio group",
        task: "Three sizes; only one can be chosen; Medium starts chosen; clicking a label picks its button.",
        tpl: `<input type="⟦0⟧" id="s-s" name="size" value="S" />
<label ⟦1⟧="s-s">Small</label>
<input type="radio" id="s-m" ⟦2⟧="size" value="M" ⟦3⟧ />
<label for="s-m">Medium</label>
<input type="radio" id="s-l" name="⟦4⟧" value="L" />
<label for="s-l">Large</label>`,
        blanks: [["radio"], ["for"], ["name"], ["checked", "checked=\"checked\""], ["size"]] },
      { id: "fd-f2", topic: "form", ref: "FORMS §2.3", lang: "html", title: "An upload form",
        task: "Send a name and a résumé file to httpbin's POST test URL.",
        tpl: `<form action="https://httpbin.org/post" ⟦0⟧="post" ⟦1⟧="multipart/form-data">
  <label for="nm">Name</label>
  <input type="text" id="nm" ⟦2⟧="applicant" />
  <input type="⟦3⟧" name="resume" />
  <input type="⟦4⟧" value="Apply" />
</form>`,
        blanks: [["method"], ["enctype"], ["name"], ["file"], ["submit"]] },
      { id: "fd-f3", topic: "controls", ref: "FORMS §6", lang: "html", title: "Drop-down and text area",
        task: "A required province list whose first option means “nothing chosen”, then a comments box 4 lines high.",
        tpl: `<⟦0⟧ name="province" required>
  <option ⟦1⟧="">-- choose --</option>
  <option value="ON">Ontario</option>
  <option value="QC">Quebec</option>
</select>
<textarea name="comments" ⟦2⟧="4" cols="40">Type here...</⟦3⟧>`,
        blanks: [["select"], ["value"], ["rows"], ["textarea"]] },
      { id: "fd-f4", topic: "css", ref: "FORMS §8", lang: "css", title: "Styling a form",
        task: "Equal widths that include padding and border; labels that take a width; a green submit button; red borders on invalid fields.",
        tpl: `input, select, textarea {
  width: 200px;
  ⟦0⟧: border-box;
}
label {
  display: ⟦1⟧;
  width: 120px;
  text-align: right;
}
input⟦2⟧ {
  background-color: green;
}
input⟦3⟧ {
  border: 2px solid red;
}`,
        blanks: [["box-sizing"], ["inline-block"], ["[type=\"submit\"]", "[type=submit]"], [":invalid"]] },
      { id: "fd-f5", topic: "html5val", ref: "VAL §3", lang: "html", title: "Validation attributes",
        task: "A compulsory email; an age from 18 to 65; a postal code like <code>M5W 1E6</code> with a tooltip explaining the format.",
        tpl: `<input type="⟦0⟧" name="email" ⟦1⟧ />
<input type="number" name="age" ⟦2⟧="18" max="65" />
<input type="text" name="postal"
       ⟦3⟧="[A-Za-z]\\d[A-Za-z] ?\\d[A-Za-z]\\d"
       ⟦4⟧="Format: A1A 1A1" />`,
        blanks: [["email"], ["required", "required=\"required\""], ["min"], ["pattern"], ["title"]] },
      { id: "fd-f6", topic: "jsfields", ref: "VAL §6", title: "Reading the fields",
        task: "Get the form by its id through <code>document.forms</code>, read a trimmed text value, a field whose name has a hyphen, and whether a checkbox is ticked.",
        tpl: `const form = document.⟦0⟧["info-form"]
const fname = form.fname.⟦1⟧.trim()
const list = form⟦2⟧.value
const agreed = document.querySelector("#agree").⟦3⟧`,
        blanks: [["forms"], ["value"], ["[\"number-list\"]"], ["checked"]] },
      { id: "fd-f7", topic: "jsfields", ref: "VAL §6.3", title: "Radio group and select",
        task: "Find the chosen colour in a radio group, and whether anything is chosen in the food list.",
        tpl: `let colour
Array.⟦0⟧(form.colour).forEach(function (option) {
  if (option.⟦1⟧) {
    colour = option.⟦2⟧
  }
})
if (form.food.⟦3⟧ === -1) {
  console.log("Nothing chosen")
}`,
        blanks: [["from"], ["checked"], ["value"], ["selectedIndex"]] },
      { id: "fd-f8", topic: "submit", ref: "VAL §7.1", title: "onsubmit: block mismatched passwords",
        task: "Use the form's <code>onsubmit</code> property. If the passwords differ, show the error box and stop the form.",
        tpl: `const form = document.querySelector("#signup")
form.⟦0⟧ = function () {
  if (form.pw.value ⟦1⟧ form.pw2.value) {
    document.querySelector("#err").classList.⟦2⟧("hidden")
    return ⟦3⟧
  }
  return true
}`,
        blanks: [["onsubmit"], ["!=="], ["remove"], ["false"]] },
      { id: "fd-f9", topic: "submit", ref: "VAL §7.1", title: "addEventListener: cancel the submit",
        task: "Same idea, modern style.",
        tpl: `form.addEventListener("⟦0⟧", function (⟦1⟧) {
  if (!isValid()) {
    event.⟦2⟧()
  }
})`,
        blanks: [["submit"], ["event"], ["preventDefault"]] },
      { id: "fd-f10", topic: "xhr", ref: "AJAX §3", title: "The XHR steps",
        task: "Request JSON, show it when it arrives, and handle a network failure.",
        tpl: `const xhr = ⟦0⟧ XMLHttpRequest()
xhr.⟦1⟧ = function () {
  const data = JSON.⟦2⟧(this.⟦3⟧)
  showData(data)
}
xhr.⟦4⟧ = function () {
  showError("Network error")
}
xhr.⟦5⟧("GET", url)
xhr.⟦6⟧()`,
        blanks: [["new"], ["onload"], ["parse"], ["responseText"], ["onerror"], ["open"], ["send"]] },
      { id: "fd-f11", topic: ["dom", "json"], ref: "AJAX §8.2", title: "Dog breeds into a drop-down",
        task: "The reply is <code>{\"status\":\"success\",\"message\":{\"beagle\":[],…}}</code>. Make one option per breed.",
        tpl: `const response = JSON.parse(this.responseText)
const breeds = Object.⟦0⟧(response.⟦1⟧)
const select = document.querySelector("#breeds")
breeds.forEach(function (breed) {
  const option = document.⟦2⟧("option")
  option.value = breed
  option.innerHTML = breed
  select.⟦3⟧(option)
})`,
        blanks: [["keys"], ["message"], ["createElement"], ["appendChild", "append"]] },
      { id: "fd-f12", topic: "xhr", ref: "AJAX §4", title: "Load on start, then poll",
        task: "Start when the page loads (modern syntax), then ask again every minute.",
        tpl: `window.⟦0⟧("load", function () {
  getCurrentValue()
})
function updateValue(v) {
  document.querySelector("#price").innerHTML = v
  ⟦1⟧(getCurrentValue, ⟦2⟧)
}`,
        blanks: [["addEventListener"], ["setTimeout"], ["60000", "60*1000", "1000*60"]] },
      { id: "fd-f13", topic: "json", ref: "AJAX §6", title: "stringify, parse, try",
        task: "Serialize an object, then parse text safely.",
        tpl: `const text = JSON.⟦0⟧({ name: "Apple", price: 1.29 })
⟦1⟧ {
  const obj = JSON.⟦2⟧(text)
  console.log(obj.name)
} ⟦3⟧ (e) {
  console.log("Bad JSON")
}`,
        blanks: [["stringify"], ["try"], ["parse"], ["catch"]] },
    ],

    /* ================================================================ Level: Explain */
    explain: [
      { id: "fd-e1", topic: "form", ref: "FORMS §2.2", marks: 4,
        q: "Explain the difference between <code>method=\"get\"</code> and <code>method=\"post\"</code>, and say when you'd use each.",
        points: [
          { t: "GET (the default) appends the data to the URL as a query string <code>?name=value&amp;…</code>", kw: ["url|query", "get"], min: 2 },
          { t: "POST puts the data in the body of the HTTP request", kw: ["body"], min: 1 },
          { t: "GET is visible and limited in length; POST can send large data and files", kw: ["visible|bookmark|history|address bar|length|limit|large|file"], min: 1 },
          { t: "GET for searches/filters; POST for logins and sensitive data (but only HTTPS encrypts it)", kw: ["search|filter|login|password|sensitive", "https|encrypt"], min: 1 },
        ],
        model: "<p><strong>GET</strong> is the default. The browser appends the form's <code>name=value</code> pairs to the URL as a query string (<code>/search?q=red+shoes</code>). The data is visible in the address bar, history and bookmarks, and limited by the URL's maximum length, so use GET for searches and filters.</p><p><strong>POST</strong> encodes the data in the <strong>body</strong> of the HTTP request (<code>Content-Type: application/x-www-form-urlencoded</code>). It can send large amounts, including files (with <code>enctype=\"multipart/form-data\"</code>), so use it for logins, sign-ups and anything sensitive. Neither is encrypted: only HTTPS protects the data.</p>" },
      { id: "fd-e2", topic: "html5val", ref: "VAL §1", marks: 4,
        q: "Give three advantages of client-side validation, and explain why the server must still validate the data.",
        points: [
          { t: "Saves bandwidth / server load: bad data isn't sent", kw: ["bandwidth|network|server load|load on"], min: 1 },
          { t: "Immediate feedback: no round trip or page reload", kw: ["immediate|instant|fast|reload|round trip|wait"], min: 1 },
          { t: "Contextual feedback while the user is still entering that field", kw: ["context|while|as they|field|enter"], min: 1 },
          { t: "Server must re-validate: client-side checks can be bypassed or turned off", kw: ["bypass|disable|turn off|turned off|switch|can't trust|cannot trust|malicious|tamper"], min: 1 },
        ],
        model: "<ol><li><strong>Saves bandwidth and server load</strong>: incomplete or badly formatted data is never sent over the network.</li><li><strong>Immediate feedback</strong>: no waiting for a round trip to the server and a page reload.</li><li><strong>Contextual feedback</strong>: the user is told about a mistake while still on that field, not at the end.</li></ol><p>The server must still re-validate because the user controls the browser: JavaScript can be turned off and requests can be sent directly, so client-side checks can always be bypassed.</p>" },
      { id: "fd-e3", topic: "inputs", ref: "FORMS §5", marks: 3,
        q: "Compare <code>disabled</code>, <code>readonly</code> and <code>type=\"hidden\"</code>: can the user see or change the field, and is its value submitted?",
        points: [
          { t: "disabled: visible (dimmed), can't be used, NOT submitted (and not validated)", kw: ["disabled", "not (be )?(sent|submitted)|isn't (sent|submitted)|is not (sent|submitted)"], min: 2 },
          { t: "readonly: visible, can't be changed, IS submitted", kw: ["readonly|read-only|read only", "submitted|sent"], min: 2 },
          { t: "hidden: not shown at all, but its name=value IS submitted", kw: ["hidden", "not (shown|visible)|invisible|can't see|cannot see"], min: 2 },
        ],
        model: "<ul><li><strong>disabled</strong>: shown dimmed; the user can't interact with it; its value is <strong>not</strong> submitted (and it isn't validated).</li><li><strong>readonly</strong>: shown; the user can't change it; its value <strong>is</strong> submitted.</li><li><strong>hidden</strong>: not shown at all, but its <code>name=value</code> <strong>is</strong> submitted, like a variable the page sends along.</li></ul>" },
      { id: "fd-e4", topic: ["inputs", "labels"], ref: "FORMS §3", marks: 3,
        q: "Explain what <code>name</code>, <code>id</code> and <code>value</code> each do on a form control, and how a <code>&lt;label&gt;</code> is connected to a control.",
        points: [
          { t: "name = the key the value is sent under; no name → not sent", kw: ["name", "sent|server|submit|key"], min: 2 },
          { t: "value = default text, or what's sent for a radio/checkbox/option, or a button's label", kw: ["value", "default|checked|radio|checkbox|button|text"], min: 2 },
          { t: "id identifies it on the page; label for= must equal the id (clicking the label focuses it)", kw: ["id", "for"], min: 2 },
        ],
        model: "<p><code>name</code> is the key the data is sent under (<code>email=ana@x.com</code>); a control without a name is not submitted. <code>value</code> is the default text of a text field, the data sent when a radio button, checkbox or option is chosen, and the text on a button. <code>id</code> uniquely identifies the element on the page for CSS and JavaScript, and labels use it: <code>&lt;label for=\"email\"&gt;</code> connects to the control with <code>id=\"email\"</code>, so clicking the label focuses the control and screen readers read the label.</p>" },
      { id: "fd-e5", topic: "css", ref: "FORMS §8", marks: 3,
        q: "Why do forms often use <code>box-sizing: border-box</code> and <code>label { display: inline-block; }</code>? Write the CSS.",
        points: [
          { t: "Controls apply the box model differently; by default padding and border are added to the width", kw: ["padding|border", "add|extra|outside|different|differ"], min: 2 },
          { t: "border-box makes the width include padding and border, so every control is the same size", kw: ["border-box", "include|same|equal"], min: 2 },
          { t: "Labels are inline and ignore width; inline-block lets them take a width so they line up", kw: ["inline-block", "width"], min: 2 },
        ],
        model: "<p>Form controls each apply the box model differently, and by default (<code>content-box</code>) padding and border are added on top of the width, so a textbox and a select with the same <code>width</code> come out different sizes. <code>box-sizing: border-box</code> makes the width include content, padding and border, so they match. Labels are inline, and inline elements ignore <code>width</code>; <code>inline-block</code> keeps them on the line but lets them take a width, so all the labels line up in a column.</p><pre>input, select, textarea { width: 200px; box-sizing: border-box; }\nlabel { display: inline-block; width: 120px; text-align: right; }</pre>" },
      { id: "fd-e6", topic: "css", ref: "FORMS §9.2", marks: 3,
        q: "What is an attribute selector? Give three examples with different kinds of matching.",
        points: [
          { t: "Matches elements by the presence of an attribute or its (exact/partial) value", kw: ["attribute", "value|presence|has"], min: 2 },
          { t: "An exact-match example, e.g. <code>input[type=\"submit\"]</code>", kw: ["\\[\\w+\\s*=\\s*[\"']?\\w"], min: 1 },
          { t: "A presence or partial example: <code>[href]</code>, <code>^=</code>, <code>$=</code>, <code>*=</code>", kw: ["\\[\\w+\\]|\\^=|\\$=|\\*="], min: 1 },
        ],
        model: "<p>An attribute selector matches elements based on an attribute: whether it's present, or an exact or partial match of its value.</p><ul><li><code>[href]</code>: has an href at all.</li><li><code>input[type=\"submit\"]</code>: type is exactly submit.</li><li><code>a[href$=\".pdf\"]</code>: href ends with .pdf (<code>^=</code> starts with, <code>*=</code> contains).</li></ul>" },
      { id: "fd-e7", topic: ["html5val", "submit"], ref: "VAL §5", marks: 3,
        q: "What is the difference between static (HTML5) and dynamic (JavaScript) validation? Give an example of a rule that needs JavaScript.",
        points: [
          { t: "Static: fixed rules in the HTML (type, required, min/max, pattern)", kw: ["static|html", "required|pattern|type|min"], min: 2 },
          { t: "Dynamic: JavaScript at runtime: custom rules, fields checked together, custom messages anywhere", kw: ["javascript|js|dynamic|runtime", "custom|together|message|complex"], min: 2 },
          { t: "Example: passwords match / at least one checkbox / end date after start / 2–4 numbers", kw: ["match|at least one|after|2 to 4|2-4|exist|confirm"], min: 1 },
        ],
        model: "<p>Static checks are written into the HTML and never change: the input <code>type</code>, <code>required</code>, <code>min</code>/<code>max</code>/<code>step</code>, <code>maxlength</code>, <code>pattern</code>. Dynamic checks are JavaScript that runs at runtime, usually in the form's <code>submit</code> event, so they can express custom and complex rules, check several fields together, and show meaningful messages anywhere in the page. Example: the password and confirm-password fields must match, or at least one checkbox must be ticked.</p>" },
      { id: "fd-e8", topic: "submit", ref: "VAL §7.1", marks: 3,
        q: "Explain two ways to stop a form being submitted when JavaScript finds invalid data, and the common mistake.",
        points: [
          { t: "<code>form.onsubmit = function () { … return false }</code>", kw: ["onsubmit", "return false"], min: 2 },
          { t: "<code>addEventListener(\"submit\", function (event) { event.preventDefault() })</code>", kw: ["addEventListener|add event listener", "preventDefault|prevent default"], min: 2 },
          { t: "Mistake: return false inside addEventListener does nothing (or: listening for the button's click instead of the form's submit)", kw: ["does nothing|doesn't work|does not work|won't work|no effect|click"], min: 1 },
        ],
        model: "<p>1. Assign the form's <code>onsubmit</code> property and <code>return false</code> to cancel (or <code>return true</code> to send). 2. Use <code>form.addEventListener(\"submit\", function (event) { … })</code> and call <code>event.preventDefault()</code> to cancel. The common mistake is <code>return false</code> inside an <code>addEventListener</code> handler: it does nothing, so the form is still sent. (Also: listen for <code>submit</code> on the form, not <code>click</code> on the button, because pressing Enter submits without a click.)</p>" },
      { id: "fd-e9", topic: "jsfields", ref: "VAL §6.3", marks: 3,
        q: "How do you read the user's choice from (a) a radio button group, (b) a single checkbox, (c) a drop-down list, in JavaScript?",
        points: [
          { t: "Radio group: loop over the radios with that name; the one with <code>.checked</code> true has the <code>.value</code> (or <code>:checked</code>)", kw: ["radio", "checked"], min: 2 },
          { t: "Checkbox: <code>.checked</code> is true/false", kw: ["checkbox", "checked|true"], min: 2 },
          { t: "Select: <code>.value</code>, or <code>selectedIndex</code> (−1 = none) / <code>options[n]</code>", kw: ["select|drop", "value|selectedIndex|selected"], min: 2 },
        ],
        model: "<p>(a) All radios share one name: loop over them (<code>Array.from(form.colour)</code>) and take the <code>.value</code> of the one whose <code>.checked</code> is true, or use <code>document.querySelector('input[name=\"colour\"]:checked').value</code>. (b) <code>checkbox.checked</code> is <code>true</code> or <code>false</code>. (c) <code>select.value</code> is the chosen option's value; <code>select.selectedIndex</code> is its position (<code>-1</code> = nothing chosen), used with <code>select.options[n]</code>; for <code>multiple</code>, loop over the options and check <code>.selected</code>.</p>" },
      { id: "fd-e10", topic: "ajax", ref: "AJAX §1", marks: 4,
        q: "What is AJAX? Explain what “asynchronous” means and how AJAX changed web pages.",
        points: [
          { t: "Asynchronous JavaScript and XML (Garrett, 2005)", kw: ["asynchronous javascript and xml"], min: 1 },
          { t: "Requests data from a server in the background (XMLHttpRequest)", kw: ["background|xhr|xmlhttprequest|request"], min: 1 },
          { t: "Updates part of the page via the DOM without reloading the whole page", kw: ["reload|refresh|part|portion|dom"], min: 1 },
          { t: "Asynchronous: doesn't block; code continues and a handler runs when the reply arrives", kw: ["block|wait|continue|handler|callback|later|onload"], min: 1 },
        ],
        model: "<p>AJAX (Asynchronous JavaScript and XML, named by Jesse James Garrett in 2005) is a way of building pages that request data from a server in the background, using the XMLHttpRequest object, and then update just part of the page through the DOM, without reloading the whole page (like Gmail or Google Maps). Before AJAX, any change needed a full round trip and page reload. <em>Asynchronous</em> means the request doesn't block the page: the code carries on and the user keeps working, and an event handler (<code>onload</code>) runs later when the reply arrives.</p>" },
      { id: "fd-e11", topic: "xhr", ref: "AJAX §3", marks: 4,
        q: "List the steps to request data with XMLHttpRequest, and explain the handlers for loading the page, loading the data, and errors.",
        points: [
          { t: "new XMLHttpRequest() → onload → open(\"GET\", url) → send()", kw: ["new xmlhttprequest|new XMLHttpRequest", "open", "send"], min: 3 },
          { t: "window.onload / load event starts it once the page has loaded", kw: ["window\\.onload|addEventListener\\(\\s*[\"']load|page load"], min: 1 },
          { t: "xhr.onload runs when the data arrives; read this.responseText (JSON.parse)", kw: ["onload", "responseText|parse"], min: 2 },
          { t: "xhr.onerror for network failure; a 404 still runs onload, so check status (try/catch for bad JSON)", kw: ["onerror", "status|404|network|try|catch"], min: 2 },
        ],
        model: "<pre>const xhr = new XMLHttpRequest()\nxhr.onload = function () { const data = JSON.parse(this.responseText) … }\nxhr.onerror = function () { showError(…) }\nxhr.open(\"GET\", url)\nxhr.send()</pre><p><code>window.onload</code> (or <code>window.addEventListener(\"load\", …)</code>) runs once the page has finished loading and starts the first request. <code>xhr.onload</code> runs when the reply arrives: read <code>this.responseText</code> (a string) and parse it. <code>xhr.onerror</code> runs on a network-level failure (offline, CORS). A 404 still runs <code>onload</code>, so check <code>this.status</code>; wrap <code>JSON.parse</code> in <code>try…catch</code> for invalid data.</p>" },
      { id: "fd-e12", topic: "json", ref: "AJAX §5", marks: 4,
        q: "How is JSON different from a JavaScript object literal? What do <code>JSON.stringify</code> and <code>JSON.parse</code> do?",
        points: [
          { t: "Keys and strings must use double quotes", kw: ["double quote|double-quote|\"key\"|quoted"], min: 1 },
          { t: "No comments, no functions (data only: string, number, object, array, boolean, null)", kw: ["comment|function|null|boolean"], min: 1 },
          { t: "stringify: object → JSON string (serialize)", kw: ["stringify", "string|serial"], min: 2 },
          { t: "parse: JSON string → object (throws on invalid JSON)", kw: ["parse", "object|deserial|throw|error"], min: 2 },
        ],
        model: "<p>JSON is a stricter subset of object-literal notation: every key and every string must be in double quotes, there are no comments, no functions, no trailing commas, and the only values are string, number, object, array, <code>true</code>/<code>false</code> and <code>null</code>. <code>JSON.stringify(value)</code> serializes a JavaScript value into a JSON string to send or store. <code>JSON.parse(text)</code> turns a JSON string back into objects and arrays; it throws an error on invalid JSON, so wrap it in <code>try…catch</code>.</p>" },
      { id: "fd-e13", topic: "cors", ref: "AJAX §10", marks: 3,
        q: "What is an origin, what does the same-origin policy do, and how does CORS relate to it?",
        points: [
          { t: "Origin = protocol + domain/host + port", kw: ["protocol|scheme", "domain|host", "port"], min: 2 },
          { t: "Same-origin policy: by default the browser blocks requests for data from other origins (security)", kw: ["same.origin|sop", "block|only|security|not allow|other"], min: 2 },
          { t: "CORS: the server allows cross-origin requests with Access-Control-Allow-Origin", kw: ["access-control-allow-origin|cors"], min: 1 },
        ],
        model: "<p>An origin is the combination of protocol, domain (host) and port: <code>https://a.com:443</code>. For security, browsers enforce the same-origin policy: a page's scripts may only load data from their own origin. Cross-Origin Resource Sharing (CORS) lets a server opt in by sending a header such as <code>Access-Control-Allow-Origin: *</code>. If an XHR to another server won't work, it's almost always CORS.</p>" },
      { id: "fd-e14", topic: "cors", ref: "AJAX §11", marks: 3,
        q: "Compare polling, Server-Sent Events and WebSockets.",
        points: [
          { t: "Polling: the page repeatedly re-requests (e.g. setTimeout every minute)", kw: ["poll|repeat|again|settimeout|every"], min: 1 },
          { t: "Server-Sent Events: one-way, long-running connection; the server pushes updates (EventSource)", kw: ["server.sent|sse|eventsource", "one.way|push|server to"], min: 2 },
          { t: "WebSockets: two-way (bi-directional) long-running connection, e.g. chat", kw: ["websocket", "two.way|bi.?directional|both|chat"], min: 2 },
        ],
        model: "<p><strong>Polling</strong>: the browser asks again and again (the Bitcoin page uses <code>setTimeout</code> to re-request every minute). <strong>Server-Sent Events</strong>: a one-way, long-running connection where the server pushes new data when it has some; the browser uses an <code>EventSource</code>. <strong>WebSockets</strong>: a two-way, long-running connection, so both sides can send at any time, as in a chat app.</p>" },
    ],

    /* ================================================================ Level: Build (HTML / CSS) */
    build: [
      { id: "fd-b-login", topic: ["form", "inputs", "labels"], ref: "FORMS §10", level: "Warm-up", lang: "html", title: "Login form",
        task: "<p>Write a form that sends its data with <strong>POST</strong> to <code>/login</code>. It has:</p><ul><li>a required username textbox</li><li>a required password field</li><li>a submit button that says <strong>Log in</strong></li></ul><p>Every field needs a <code>name</code> and a connected <code>&lt;label&gt;</code>.</p>",
        hints: ["Start with <code>&lt;form action=\"/login\" method=\"post\"&gt;</code>.", "<pre>&lt;label for=\"user\"&gt;Username&lt;/label&gt;\n&lt;input type=\"text\" id=\"user\" name=\"username\" required /&gt;</pre>"],
        rubric: ["action=\"/login\" and method=\"post\"", "Text and password inputs, both required, both named", "Labels connected with for = id", "Submit button with the right text"],
        model: `<form action="/login" method="post">
  <label for="user">Username</label>
  <input type="text" id="user" name="username" required />
  <label for="pw">Password</label>
  <input type="password" id="pw" name="password" required />
  <input type="submit" value="Log in" />
</form>`,
        checks: [
          { t: "The form POSTs to /login", q: "form[action=\"/login\"][method=\"post\" i]", n: 1, msg: "Expected <code>&lt;form action=\"/login\" method=\"post\"&gt;</code>." },
          { t: "A required textbox", q: "input:is([type=text i], :not([type]))[required]", msg: "Add a textbox (<code>type=\"text\"</code>) with <code>required</code>." },
          { t: "A required password field", q: "input[type=password i][required]", msg: "Add <code>&lt;input type=\"password\" … required&gt;</code>." },
          { t: "Every field has a name", names: true },
          { t: "Every field has a label", labels: true },
          { t: "A submit button that says “Log in”", q: "input[type=submit i][value=\"Log in\" i], button[type=submit i], form button:not([type])", msg: "Add <code>&lt;input type=\"submit\" value=\"Log in\"&gt;</code> (or a <code>&lt;button type=\"submit\"&gt;</code>)." },
          { t: "An empty password is rejected", valid: ["input[type=password i]", ""], eq: false },
        ] },
      { id: "fd-b-choices", topic: ["inputs", "labels"], ref: "FORMS §3.3", level: "Core", lang: "html", title: "Radio buttons and checkboxes",
        task: "<p>Write the controls (no <code>&lt;form&gt;</code> needed) for a T-shirt order:</p><ul><li><strong>Size</strong>: S, M or L. Only one can be chosen, and M starts chosen.</li><li><strong>Extras</strong>: any of <em>gift wrap</em>, <em>express shipping</em>, <em>name print</em>.</li></ul><p>Put each group in a <code>&lt;fieldset&gt;</code> with a <code>&lt;legend&gt;</code>. Every button and box needs a label and a value.</p>",
        hints: ["Radio buttons in one group share the <strong>same name</strong>; each has its own id and value.", "<pre>&lt;input type=\"radio\" name=\"size\" id=\"sz-m\" value=\"M\" checked /&gt;\n&lt;label for=\"sz-m\"&gt;M&lt;/label&gt;</pre>"],
        rubric: ["Three radios with one shared name and different values", "M has checked", "Three checkboxes, each with a value", "Fieldset + legend around each group", "Every control has a label"],
        model: `<fieldset>
  <legend>Size</legend>
  <input type="radio" name="size" id="sz-s" value="S" /> <label for="sz-s">S</label>
  <input type="radio" name="size" id="sz-m" value="M" checked /> <label for="sz-m">M</label>
  <input type="radio" name="size" id="sz-l" value="L" /> <label for="sz-l">L</label>
</fieldset>
<fieldset>
  <legend>Extras</legend>
  <input type="checkbox" name="extras" id="ex-gift" value="gift" /> <label for="ex-gift">Gift wrap</label>
  <input type="checkbox" name="extras" id="ex-express" value="express" /> <label for="ex-express">Express shipping</label>
  <input type="checkbox" name="extras" id="ex-print" value="print" /> <label for="ex-print">Name print</label>
</fieldset>`,
        checks: [
          { t: "Three radio buttons acting as one group", group: "input[type=radio i]", min: 3 },
          { t: "M starts chosen", q: "input[type=radio i][value=\"M\" i][checked]", n: 1, msg: "The radio with value <code>M</code> needs <code>checked</code>." },
          { t: "Three checkboxes, each with its own value", group: "input[type=checkbox i]", min: 3 },
          { t: "Two fieldsets, each with a legend", q: "fieldset > legend", min: 2, msg: "Wrap each group in <code>&lt;fieldset&gt;</code> with a <code>&lt;legend&gt;</code> inside." },
          { t: "Every button and box has a label", labels: true },
        ] },
      { id: "fd-b-select", topic: ["controls", "html5val"], ref: "FORMS §6", level: "Core", lang: "html", title: "Drop-down and comments",
        task: "<p>Write the controls for:</p><ul><li>a <strong>required</strong> province drop-down named <code>province</code>: a first option <em>-- choose --</em> that counts as “nothing chosen”, then Ontario, Quebec and British Columbia, sending <code>ON</code>, <code>QC</code>, <code>BC</code></li><li>a comments box named <code>comments</code>, 4 rows by 40 columns</li></ul><p>Both need labels.</p>",
        hints: ["For <code>required</code> to work, the first option needs <code>value=\"\"</code>.", "A textarea's size: <code>rows=\"4\" cols=\"40\"</code>. It needs a closing tag."],
        rubric: ["name on select, value on each option", "Placeholder option with empty value + required", "Textarea with rows, cols, name", "Labels"],
        model: `<label for="prov">Province</label>
<select id="prov" name="province" required>
  <option value="">-- choose --</option>
  <option value="ON">Ontario</option>
  <option value="QC">Quebec</option>
  <option value="BC">British Columbia</option>
</select>
<label for="cmt">Comments</label>
<textarea id="cmt" name="comments" rows="4" cols="40"></textarea>`,
        checks: [
          { t: "A required select named province", q: "select[name=\"province\"][required]", n: 1, msg: "Expected <code>&lt;select name=\"province\" required&gt;</code>." },
          { t: "A first option with an empty value", q: "select[name=\"province\"] option:first-child[value=\"\"]", n: 1, msg: "The first option needs <code>value=\"\"</code> so that choosing nothing fails <code>required</code>." },
          { t: "Options sending ON, QC and BC", q: "option[value=\"ON\"], option[value=\"QC\"], option[value=\"BC\"]", n: 3, msg: "Each option needs <code>value=\"ON\"</code> / <code>\"QC\"</code> / <code>\"BC\"</code>." },
          { t: "Leaving it on “-- choose --” is rejected", valid: ["select[name=\"province\"]", ""], eq: false },
          { t: "Choosing Quebec is accepted", valid: ["select[name=\"province\"]", "QC"], eq: true },
          { t: "A 4 × 40 textarea named comments", q: "textarea[name=\"comments\"][rows=\"4\"][cols=\"40\"]", n: 1 },
          { t: "Both have labels", labels: true },
        ] },
      { id: "fd-b-types", topic: ["inputs", "html5val"], ref: "VAL §2", level: "Core", lang: "html", title: "Let the browser validate",
        task: "<p>Write one input for each, each with a <code>name</code> and a label, using the most specific HTML5 type:</p><ul><li>a <strong>required</strong> email address</li><li>a personal website</li><li>a phone number</li><li>an age from <strong>18 to 65</strong></li><li>a start date</li><li>a favourite colour</li></ul>",
        hints: ["Types: <code>email</code>, <code>url</code>, <code>tel</code>, <code>number</code>, <code>date</code>, <code>color</code>.", "The age range is <code>min=\"18\" max=\"65\"</code>."],
        rubric: ["email + required", "url, tel, date, color types", "number with min 18, max 65", "names and labels"],
        model: `<label for="em">Email</label> <input type="email" id="em" name="email" required />
<label for="web">Website</label> <input type="url" id="web" name="website" />
<label for="ph">Phone</label> <input type="tel" id="ph" name="phone" />
<label for="age">Age</label> <input type="number" id="age" name="age" min="18" max="65" />
<label for="sd">Start date</label> <input type="date" id="sd" name="start" />
<label for="col">Favourite colour</label> <input type="color" id="col" name="colour" />`,
        checks: [
          { t: "Email: “ana” is rejected", valid: ["input[type=email i]", "ana"], eq: false },
          { t: "Email: empty is rejected (required)", valid: ["input[type=email i]", ""], eq: false },
          { t: "Email: ana@example.com is accepted", valid: ["input[type=email i]", "ana@example.com"], eq: true },
          { t: "Website: “www.site.com” is rejected (no http://)", valid: ["input[type=url i]", "www.site.com"], eq: false },
          { t: "A tel input for the phone", q: "input[type=tel i]", n: 1 },
          { t: "Age: 17 is rejected", valid: ["input[type=number i]", "17"], eq: false },
          { t: "Age: 66 is rejected", valid: ["input[type=number i]", "66"], eq: false },
          { t: "Age: 40 is accepted", valid: ["input[type=number i]", "40"], eq: true },
          { t: "A date and a color input", q: "input[type=date i], input[type=color i]", n: 2 },
          { t: "Every input has a name", names: true },
          { t: "Every input has a label", labels: true },
        ] },
      { id: "fd-b-pattern", topic: "html5val", ref: "VAL §3.3", level: "Stretch", lang: "html", title: "Patterns",
        task: "<p>Write two required textboxes, each with a <code>pattern</code>, a <code>title</code> that explains the format, and a label:</p><ul><li><code>postal</code>: a Canadian postal code such as <samp>M5W 1E6</samp>, upper or lower case, with or without the middle space</li><li><code>course</code>: a course code of 3 letters then 3 digits, such as <samp>WEB222</samp> or <samp>ipc144</samp></li></ul>",
        hints: ["The pattern must match the <strong>whole</strong> value. Letter: <code>[A-Za-z]</code>. Digit: <code>\\d</code>. Optional space: <code> ?</code>", "<pre>pattern=\"[A-Za-z]\\d[A-Za-z] ?\\d[A-Za-z]\\d\"</pre>"],
        rubric: ["Postal pattern: letter-digit-letter, optional space, digit-letter-digit", "Course pattern: [A-Za-z]{3}\\d{3}", "required + title on both", "Labels and names"],
        model: `<label for="postal">Postal code</label>
<input type="text" id="postal" name="postal" required
       pattern="[A-Za-z]\\d[A-Za-z] ?\\d[A-Za-z]\\d" title="Format: A1A 1A1" />
<label for="course">Course code</label>
<input type="text" id="course" name="course" required
       pattern="[A-Za-z]{3}\\d{3}" title="3 letters then 3 digits, e.g. WEB222" />`,
        checks: [
          { t: "Postal: M5W 1E6 accepted", valid: ["[name=\"postal\"]", "M5W 1E6"], eq: true },
          { t: "Postal: m5w1e6 accepted", valid: ["[name=\"postal\"]", "m5w1e6"], eq: true },
          { t: "Postal: M5W-1E6 rejected", valid: ["[name=\"postal\"]", "M5W-1E6"], eq: false },
          { t: "Postal: 123 456 rejected", valid: ["[name=\"postal\"]", "123 456"], eq: false },
          { t: "Postal: empty rejected (required)", valid: ["[name=\"postal\"]", ""], eq: false },
          { t: "Course: WEB222 accepted", valid: ["[name=\"course\"]", "WEB222"], eq: true },
          { t: "Course: ipc144 accepted", valid: ["[name=\"course\"]", "ipc144"], eq: true },
          { t: "Course: WEB22 rejected", valid: ["[name=\"course\"]", "WEB22"], eq: false },
          { t: "Course: WEB2222 rejected", valid: ["[name=\"course\"]", "WEB2222"], eq: false },
          { t: "Both explain the format with a title", q: "input[pattern][title]", n: 2, msg: "Add a <code>title</code> describing the format to each patterned input." },
          { t: "Both have labels", labels: true },
        ] },
      { id: "fd-b-extras", topic: ["inputs", "controls"], ref: "FORMS §5", level: "Stretch", lang: "html", title: "Hidden, readonly, disabled, datalist",
        task: "<p>Write a form (POST to <code>/renew</code>) containing:</p><ul><li>a hidden field <code>source</code> with the value <code>web</code></li><li>a member ID textbox named <code>member</code> showing <code>A-1001</code> that the user can't change <strong>but that is still submitted</strong></li><li>a promo-code textbox named <code>promo</code> that is greyed out and <strong>not</strong> submitted</li><li>a <code>course</code> textbox that suggests <code>WEB222</code>, <code>IPC144</code> and <code>ULI101</code> as you type, using a datalist with the id <code>courses</code></li><li>a submit button</li></ul>",
        hints: ["readonly is still sent; disabled is not.", "<pre>&lt;input name=\"course\" list=\"courses\" /&gt;\n&lt;datalist id=\"courses\"&gt; &lt;option value=\"WEB222\"&gt;&lt;/option&gt; … &lt;/datalist&gt;</pre>"],
        rubric: ["Hidden input with name and value", "readonly member field with value", "disabled promo field", "list attribute matches datalist id; 3 options", "Form POSTs to /renew"],
        model: `<form action="/renew" method="post">
  <input type="hidden" name="source" value="web" />
  <label for="mem">Member ID</label>
  <input type="text" id="mem" name="member" value="A-1001" readonly />
  <label for="promo">Promo code</label>
  <input type="text" id="promo" name="promo" disabled />
  <label for="crs">Course</label>
  <input type="text" id="crs" name="course" list="courses" />
  <datalist id="courses">
    <option value="WEB222"></option>
    <option value="IPC144"></option>
    <option value="ULI101"></option>
  </datalist>
  <input type="submit" value="Renew" />
</form>`,
        checks: [
          { t: "The form POSTs to /renew", q: "form[action=\"/renew\"][method=\"post\" i]", n: 1 },
          { t: "Hidden source=web", q: "input[type=hidden i][name=\"source\"][value=\"web\"]", n: 1 },
          { t: "Member ID: readonly (sent), value A-1001", q: "input[name=\"member\"][readonly][value=\"A-1001\"]", n: 1, msg: "Use <code>readonly</code> (not disabled): it can't be changed but is still submitted." },
          { t: "Promo: disabled (not sent)", q: "input[name=\"promo\"][disabled]", n: 1, msg: "Use <code>disabled</code>: greyed out and not submitted." },
          { t: "The course box uses the datalist", q: "input[name=\"course\"][list=\"courses\"]", n: 1, msg: "Connect it with <code>list=\"courses\"</code>." },
          { t: "The datalist has the three options", q: "datalist#courses option[value]", n: 3 },
          { t: "A submit button", q: "input[type=submit i], button[type=submit i], form button:not([type])" },
        ] },
      { id: "fd-b-css-size", topic: "css", ref: "FORMS §8", level: "Warm-up", lang: "css", title: "Line it up",
        given: `<form>
  <div><label for="a">Name</label> <input type="text" id="a" /></div>
  <div><label for="b">Province</label> <select id="b"><option>ON</option></select></div>
  <div><label for="c">Notes</label> <textarea id="c"></textarea></div>
</form>`,
        task: "<p>Write CSS for the given form so that:</p><ul><li>every textbox, select and textarea is exactly <strong>220px</strong> wide, <em>including</em> its padding and border</li><li>labels are <strong>120px</strong> wide, right-aligned, and stay on the same line as their control</li></ul>",
        hints: ["<code>box-sizing: border-box;</code> makes the width include padding and border.", "Labels are inline, which ignores width: <code>display: inline-block;</code>"],
        rubric: ["Grouped selector for input, select, textarea", "width 220px + box-sizing: border-box", "label display: inline-block + width + text-align: right"],
        model: `input, select, textarea {
  width: 220px;
  box-sizing: border-box;
}
label {
  display: inline-block;
  width: 120px;
  text-align: right;
}`,
        checks: [
          { t: "Controls use border-box", css: ["input, select, textarea", "box-sizing"], eq: "border-box" },
          { t: "Controls are 220px wide", css: ["input, select, textarea", "width"], eq: "220px" },
          { t: "Labels are inline-block", css: ["label", "display"], eq: "inline-block" },
          { t: "Labels are 120px wide", css: ["label", "width"], eq: "120px" },
          { t: "Labels are right-aligned", css: ["label", "text-align"], eq: "right" },
        ] },
      { id: "fd-b-css-attr", topic: "css", ref: "FORMS §9.2", level: "Core", lang: "css", title: "Attribute selectors",
        given: `<form>
  <input type="text" id="t" placeholder="Name" />
  <input type="email" id="e" placeholder="Email" />
  <input type="submit" id="s" value="Send" />
  <input type="reset" id="r" value="Clear" />
  <a id="doc" href="rules.pdf">Rules (PDF)</a>
  <a id="home" href="index.html">Home</a>
</form>`,
        task: "<p>Using <strong>attribute selectors</strong> (no classes or ids):</p><ul><li>the submit button gets a <code>green</code> background and <code>white</code> text</li><li>the reset button gets a <code>grey</code> background</li><li>text and email boxes get a <code>1px solid navy</code> border</li><li>links to PDF files are <code>red</code></li></ul><p>Nothing else should change.</p>",
        hints: ["<code>input[type=\"submit\"]</code>: no space before the bracket.", "“Ends with”: <code>a[href$=\".pdf\"]</code>"],
        rubric: ["input[type=\"submit\"] background + color", "input[type=\"reset\"] background", "text/email border via attribute selectors", "a[href$=\".pdf\"] color red"],
        model: `input[type="submit"] {
  background-color: green;
  color: white;
}
input[type="reset"] {
  background-color: grey;
}
input[type="text"], input[type="email"] {
  border: 1px solid navy;
}
a[href$=".pdf"] {
  color: red;
}`,
        checks: [
          { t: "Submit: green background", css: ["#s", "background-color"], eq: "rgb(0, 128, 0)" },
          { t: "Submit: white text", css: ["#s", "color"], eq: "rgb(255, 255, 255)" },
          { t: "Reset: grey background", css: ["#r", "background-color"], eq: "rgb(128, 128, 128)" },
          { t: "Text and email: navy border", css: ["#t, #e", "border-top-color"], eq: "rgb(0, 0, 128)" },
          { t: "…but not the buttons", css: ["#s, #r", "border-top-color"], not: "rgb(0, 0, 128)" },
          { t: "The text box isn't green", css: ["#t", "background-color"], not: "rgb(0, 128, 0)" },
          { t: "PDF link is red", css: ["#doc", "color"], eq: "rgb(255, 0, 0)" },
          { t: "The other link isn't red", css: ["#home", "color"], not: "rgb(255, 0, 0)" },
          { t: "Uses attribute selectors", src: "\\[\\s*type\\s*=", msg: "Select by attribute, e.g. <code>input[type=\"submit\"]</code>." },
          { t: "No ids used", src: "^(?![\\s\\S]*#[a-z])", msg: "Use attribute selectors, not <code>#id</code> selectors." },
        ] },
      { id: "fd-b-css-states", topic: ["css", "html5val"], ref: "VAL §4", level: "Core", lang: "css", title: "Validation states",
        given: `<form>
  <input type="email" id="email" required placeholder="Email (required)" />
  <input type="text" id="nick" value="Sam" placeholder="Nickname (optional)" />
  <input type="number" id="qty" min="1" max="10" value="15" />
</form>`,
        task: "<p>Write CSS so that:</p><ul><li><strong>required</strong> inputs get a <code>5px solid navy</code> left border</li><li>inputs whose value is <strong>invalid</strong> get a <code>mistyrose</code> background</li><li>numbers that are <strong>out of range</strong> get <code>red</code> text</li></ul>",
        hints: ["Pseudo-classes: <code>:required</code>, <code>:invalid</code>, <code>:out-of-range</code>.", "<code>border-left: 5px solid navy;</code>"],
        rubric: ["input:required border-left", "input:invalid background", "input:out-of-range color"],
        model: `input:required {
  border-left: 5px solid navy;
}
input:invalid {
  background-color: mistyrose;
}
input:out-of-range {
  color: red;
}`,
        checks: [
          { t: "Required email: 5px left border", css: ["#email", "border-left-width"], eq: "5px" },
          { t: "Required email: navy left border", css: ["#email", "border-left-color"], eq: "rgb(0, 0, 128)" },
          { t: "Optional nickname: no thick border", css: ["#nick", "border-left-width"], not: "5px" },
          { t: "Empty required email is invalid → mistyrose", css: ["#email", "background-color"], eq: "rgb(255, 228, 225)" },
          { t: "Valid nickname isn't mistyrose", css: ["#nick", "background-color"], not: "rgb(255, 228, 225)" },
          { t: "15 is out of range → red text", css: ["#qty", "color"], eq: "rgb(255, 0, 0)" },
          { t: "In-range text isn't red", css: ["#nick", "color"], not: "rgb(255, 0, 0)" },
        ] },
      { id: "fd-b-css-combo", topic: "css", ref: "FORMS §9.1", level: "Stretch", lang: "css", title: "Combinators",
        given: `<form>
  <fieldset>
    <legend>Account</legend>
    <label for="a">User</label><input type="text" id="a" />
    <label for="b">Email</label><input type="text" id="b" />
    <input type="text" id="c" placeholder="(no label before me)" />
  </fieldset>
  <p id="note">Fields marked * are required.</p>
</form>`,
        task: "<p>Write CSS so that:</p><ul><li>an input <strong>immediately after a label</strong> gets a <code>2px solid teal</code> border (the last textbox, which doesn't follow a label, must not)</li><li>legends are in <code>uppercase</code></li><li>a paragraph that's a <strong>direct child</strong> of a form is in <code>italic</code></li></ul>",
        hints: ["Adjacent sibling: <code>label + input</code>. Child: <code>form &gt; p</code>.", "<code>text-transform: uppercase;</code> and <code>font-style: italic;</code>"],
        rubric: ["label + input border", "legend text-transform", "form > p font-style"],
        model: `label + input {
  border: 2px solid teal;
}
legend {
  text-transform: uppercase;
}
form > p {
  font-style: italic;
}`,
        checks: [
          { t: "Inputs after a label: teal border", css: ["#a, #b", "border-top-color"], eq: "rgb(0, 128, 128)" },
          { t: "The unlabelled input: not teal", css: ["#c", "border-top-color"], not: "rgb(0, 128, 128)" },
          { t: "Legend in uppercase", css: ["legend", "text-transform"], eq: "uppercase" },
          { t: "The note is italic", css: ["#note", "font-style"], eq: "italic" },
          { t: "Uses an adjacent-sibling selector", src: "label\\s*\\+\\s*input", msg: "Use <code>label + input</code>." },
        ] },
    ],

    /* ================================================================ Level: Write (JavaScript, auto-tested) */
    code: [
      { id: "fd-c-numlist", topic: ["submit", "jsfields"], ref: "VAL §8", level: "Warm-up", title: "Number list",
        task: "<p>When the form is submitted, check the list:</p><ul><li><strong>Valid</strong> = 2 to 4 numbers, separated by spaces and/or commas (<samp>1 2 3</samp>, <samp>1,2</samp>, <samp>4 , 5,6</samp>). Hide <code>#error-msg</code> (add the class <code>hidden</code>) and let the form be sent.</li><li><strong>Invalid</strong>: show <code>#error-msg</code> (remove <code>hidden</code>), set its text to <samp>Number list is invalid: expected 2 to 4 numbers in a list.</samp>, and stop the form.</li></ul>",
        html: `<div id="error-msg" class="error hidden"></div>
<form id="info-form" name="info" action="/i">
  <label for="number-list">Number list</label>
  <input id="number-list" name="list" type="text" />
  <input type="submit" value="Check" />
</form>`,
        hints: ["<code>value.trim().split(/[ ,]+/)</code> gives the list; check its <code>length</code>.", "<code>list.every(function (n) { return !isNaN(n) })</code>. From <code>onsubmit</code>: <code>return false</code> to stop the form."],
        rubric: ["Handler on the form's submit (onsubmit or addEventListener)", "trim + split(/[ ,]+/)", "Length 2–4 and every item a number", "Invalid: message shown + submission cancelled", "Valid: message hidden + form allowed"],
        model: `const infoForm = document.querySelector("#info-form")
const errMessage = document.querySelector("#error-msg")

const validateNumberList = () => {
  const list = document.querySelector("#number-list").value.trim().split(/[ ,]+/)
  if (list.length < 2 || list.length > 4) {
    return false
  }
  return list.every(function (n) {
    return !isNaN(n)
  })
}

infoForm.onsubmit = function () {
  if (validateNumberList()) {
    errMessage.classList.add("hidden")
    return true
  }
  errMessage.classList.remove("hidden")
  errMessage.innerText = "Number list is invalid: expected 2 to 4 numbers in a list."
  return false
}`,
        tests: [
          { name: "“1, 2,3” is valid and sent", steps: [{ set: "#number-list", v: "1, 2,3" }, { submit: "#info-form" }, { exp: [{ submitted: "#info-form", eq: true }, { cls: "#error-msg", name: "hidden", eq: true }] }] },
          { name: "One number is blocked with the message", steps: [{ set: "#number-list", v: "7" }, { submit: "#info-form" }, { exp: [{ submitted: "#info-form", eq: false }, { cls: "#error-msg", name: "hidden", eq: false }, { text: "#error-msg", has: ["expected 2 to 4 numbers"] }] }] },
          { name: "Five numbers is blocked", steps: [{ set: "#number-list", v: "1 2 3 4 5" }, { submit: "#info-form" }, { exp: [{ submitted: "#info-form", eq: false }] }] },
          { name: "A word in the list is blocked", steps: [{ set: "#number-list", v: "1, two, 3" }, { submit: "#info-form" }, { exp: [{ submitted: "#info-form", eq: false }] }] },
          { name: "Fixing it hides the message again", steps: [{ set: "#number-list", v: "5" }, { submit: "#info-form" }, { set: "#number-list", v: "5 6" }, { submit: "#info-form" }, { exp: [{ submitted: "#info-form", eq: true }, { cls: "#error-msg", name: "hidden", eq: true }] }] },
        ] },
      { id: "fd-c-signup", topic: ["submit", "jsfields"], ref: "VAL §9", level: "Core", title: "Sign-up rules",
        task: "<p>HTML5 already makes the fields required. Add the rules HTML can't express, using <code>addEventListener(\"submit\", …)</code>:</p><ol><li>The two passwords must match. Message: <samp>The two passwords don't match.</samp></li><li>At least one newsletter must be ticked. Message: <samp>Choose at least one newsletter.</samp></li></ol><p>If any rule fails: stop the form, put <strong>one <code>&lt;li&gt;</code> per broken rule</strong> in <code>#errors</code>, and remove its <code>hidden</code> class. If all is well: add <code>hidden</code> back and let the form go.</p>",
        html: `<form id="signup" action="https://httpbin.org/post" method="post">
  <label for="user">Username</label> <input id="user" name="user" required />
  <label for="pw">Password</label> <input id="pw" name="pw" type="password" required />
  <label for="pw2">Confirm</label> <input id="pw2" name="pw2" type="password" required />
  <label><input type="checkbox" name="topic" value="news" /> News</label>
  <label><input type="checkbox" name="topic" value="sports" /> Sports</label>
  <ul id="errors" class="hidden"></ul>
  <input type="submit" value="Sign up" />
</form>`,
        hints: ["Collect messages in an array: <code>const errors = []</code>, then <code>errors.push(\"…\")</code> for each broken rule.", "Count ticked boxes: <code>document.querySelectorAll('input[name=\"topic\"]:checked').length</code>. To stop the form: <code>event.preventDefault()</code>."],
        rubric: ["addEventListener(\"submit\", function (event) …)", "Compares pw and pw2 with !==", "Counts ticked checkboxes", "One li per error, list shown", "preventDefault only when invalid; hides the list when valid"],
        model: `const form = document.querySelector("#signup")

form.addEventListener("submit", function (event) {
  const errors = []
  if (form.pw.value !== form.pw2.value) {
    errors.push("The two passwords don't match.")
  }
  const ticked = document.querySelectorAll('input[name="topic"]:checked').length
  if (ticked === 0) {
    errors.push("Choose at least one newsletter.")
  }
  const list = document.querySelector("#errors")
  if (errors.length > 0) {
    event.preventDefault()
    list.innerHTML = ""
    for (const msg of errors) {
      list.innerHTML += \`<li>\${msg}</li>\`
    }
    list.classList.remove("hidden")
  } else {
    list.classList.add("hidden")
  }
})`,
        tests: [
          { name: "Passwords differ → blocked", steps: [{ set: "#user", v: "ana" }, { set: "#pw", v: "secret12" }, { set: "#pw2", v: "secret13" }, { tick: "input[value=news]", v: true }, { submit: "#signup" }, { exp: [{ submitted: "#signup", eq: false }, { text: "#errors", has: ["match"] }, { li: "#errors", n: 1 }, { cls: "#errors", name: "hidden", eq: false }] }] },
          { name: "No newsletter ticked → blocked", steps: [{ set: "#user", v: "ana" }, { set: "#pw", v: "secret12" }, { set: "#pw2", v: "secret12" }, { submit: "#signup" }, { exp: [{ submitted: "#signup", eq: false }, { text: "#errors", has: ["at least one"] }, { li: "#errors", n: 1 }] }] },
          { name: "Both wrong → two messages", steps: [{ set: "#user", v: "ana" }, { set: "#pw", v: "a1234567" }, { set: "#pw2", v: "b1234567" }, { submit: "#signup" }, { exp: [{ submitted: "#signup", eq: false }, { li: "#errors", n: 2 }] }] },
          { name: "Everything valid → sent", steps: [{ set: "#user", v: "ana" }, { set: "#pw", v: "secret12" }, { set: "#pw2", v: "secret12" }, { tick: "input[value=sports]", v: true }, { submit: "#signup" }, { exp: [{ submitted: "#signup", eq: true }, { cls: "#errors", name: "hidden", eq: true }] }] },
          { name: "Fix the mistakes → the list is hidden again", steps: [{ set: "#user", v: "ana" }, { set: "#pw", v: "secret12" }, { set: "#pw2", v: "nope" }, { submit: "#signup" }, { set: "#pw2", v: "secret12" }, { tick: "input[value=news]", v: true }, { submit: "#signup" }, { exp: [{ submitted: "#signup", eq: true }, { cls: "#errors", name: "hidden", eq: true }] }] },
        ] },
      { id: "fd-c-pizza", topic: "jsfields", ref: "VAL §6.3", level: "Core", title: "Pizza summary",
        task: "<p>When <strong>Summary</strong> is clicked, show in <code>#summary</code>:</p><p><samp>Medium thin pizza with 2 toppings: ham, olives</samp></p><p>That is: the chosen size (radio group <code>size</code>), the crust (<code>#crust</code>), how many toppings are ticked, and their values joined with <samp>, </samp>. With no toppings, the end is <samp>0 toppings: none</samp>.</p>",
        html: `<form id="order" action="#">
  <p>Size:</p>
  <label><input type="radio" name="size" value="Small" /> Small</label>
  <label><input type="radio" name="size" value="Medium" checked /> Medium</label>
  <label><input type="radio" name="size" value="Large" /> Large</label>
  <p>Toppings:</p>
  <label><input type="checkbox" name="topping" value="ham" /> Ham</label>
  <label><input type="checkbox" name="topping" value="olives" /> Olives</label>
  <label><input type="checkbox" name="topping" value="peppers" /> Peppers</label>
  <label for="crust">Crust</label>
  <select id="crust" name="crust">
    <option value="thin">Thin</option>
    <option value="thick">Thick</option>
  </select>
  <button type="button" id="btnSummary">Summary</button>
</form>
<p id="summary"></p>`,
        hints: ["Chosen radio: <code>document.querySelector('input[name=\"size\"]:checked').value</code>", "Loop over <code>document.querySelectorAll('input[name=\"topping\"]')</code>; push the <code>.value</code> of each box whose <code>.checked</code> is true. <code>array.join(\", \")</code>."],
        rubric: ["Reads the checked radio's value", "Reads the select's value", "Loops checkboxes with .checked, collects values", "Builds the sentence (none when empty)", "Click listener on the button"],
        model: `const showSummary = () => {
  const size = document.querySelector('input[name="size"]:checked').value
  const crust = document.querySelector("#crust").value
  const toppings = []
  for (const box of document.querySelectorAll('input[name="topping"]')) {
    if (box.checked) {
      toppings.push(box.value)
    }
  }
  let list = "none"
  if (toppings.length > 0) {
    list = toppings.join(", ")
  }
  document.querySelector("#summary").innerText = \`\${size} \${crust} pizza with \${toppings.length} toppings: \${list}\`
}
document.querySelector("#btnSummary").addEventListener("click", showSummary)`,
        tests: [
          { name: "Defaults", steps: [{ click: "#btnSummary" }, { exp: [{ text: "#summary", has: ["medium thin pizza with 0 toppings: none"] }] }] },
          { name: "Large, thick, ham and peppers", steps: [{ tick: "input[value=Large]", v: true }, { tick: "input[value=ham]", v: true }, { tick: "input[value=peppers]", v: true }, { choose: "#crust", v: "thick" }, { click: "#btnSummary" }, { exp: [{ text: "#summary", has: ["large thick pizza with 2 toppings: ham, peppers"] }] }] },
          { name: "Small with everything", steps: [{ tick: "input[value=Small]", v: true }, { tick: "input[value=ham]", v: true }, { tick: "input[value=olives]", v: true }, { tick: "input[value=peppers]", v: true }, { click: "#btnSummary" }, { exp: [{ text: "#summary", has: ["small thin pizza with 3 toppings: ham, olives, peppers"] }] }] },
        ] },
      { id: "fd-c-price", topic: ["xhr", "ajax"], ref: "AJAX §4", level: "Warm-up", title: "Live price",
        task: "<p>When the <strong>page loads</strong>, request <code>https://blockchain.info/q/24hrprice</code>. It replies with plain text like <samp>4200.82</samp>.</p><ul><li>Show it in <code>#bitcoin-value</code> as <samp>4200.82 (USD)</samp>.</li><li>If the request fails, show <samp>unknown (error, unable to get current value)</samp>.</li></ul><p>(Optional, like the course example: request it again every minute.)</p>",
        html: `<p>Current Bitcoin value: <span id="bitcoin-value">loading...</span></p>`,
        xhr: { "https://blockchain.info/q/24hrprice": { body: "4200.82" } },
        hints: ["<code>window.onload = getCurrentValue</code> (no <code>()</code>).", "<pre>const xhr = new XMLHttpRequest()\nxhr.onload = function () { … this.responseText … }\nxhr.onerror = function () { … }\nxhr.open(\"GET\", url)\nxhr.send()</pre>"],
        rubric: ["Starts on page load", "new / open / send", "onload uses this.responseText + (USD)", "onerror shows the error text"],
        model: `const updateValue = (text) => {
  document.querySelector("#bitcoin-value").innerHTML = text
}
const getCurrentValue = () => {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    updateValue(\`\${this.responseText} (USD)\`)
    setTimeout(getCurrentValue, 60 * 1000)
  }
  xhr.onerror = function () {
    updateValue("unknown (error, unable to get current value)")
  }
  xhr.open("GET", "https://blockchain.info/q/24hrprice")
  xhr.send()
}
window.onload = getCurrentValue`,
        tests: [
          { name: "The price arrives", steps: [{ exp: [{ req: "blockchain.info/q/24hrprice" }, { text: "#bitcoin-value", has: ["4200.82 (usd)"] }] }] },
          { name: "A different price (not hard-coded)", xhr: { "https://blockchain.info/q/24hrprice": { body: "51234.5" } }, steps: [{ exp: [{ text: "#bitcoin-value", has: ["51234.5 (usd)"] }] }] },
          { name: "The network fails", xhr: { "https://blockchain.info/q/24hrprice": { error: true } }, steps: [{ exp: [{ text: "#bitcoin-value", has: ["unknown"] }] }] },
        ] },
      { id: "fd-c-breeds", topic: ["xhr", "json", "dom"], ref: "AJAX §8.2", level: "Core", title: "Load the breeds",
        task: "<p>When the page loads, request <code>https://dog.ceo/api/breeds/list/all</code> and fill <code>#breeds</code> with one <code>&lt;option&gt;</code> per breed. Each option's value and text are the breed name.</p>",
        html: `<form id="dogs-form" action="#">
  <label for="breeds">Breed</label>
  <select id="breeds" name="breeds"></select>
</form>`,
        xhr: { [BREEDS_URL]: { body: breeds4 } },
        hints: ["The breeds are the <em>keys</em> of <code>response.message</code>: <code>Object.keys(response.message)</code>.", "<pre>const option = document.createElement(\"option\")\noption.value = breed\noption.innerHTML = breed\nselect.appendChild(option)</pre>"],
        rubric: ["Runs on page load", "XHR to the breeds URL", "JSON.parse + Object.keys(response.message)", "createElement option, value + text, appendChild"],
        model: `const updateBreedList = (breedList) => {
  const select = document.querySelector("#breeds")
  breedList.forEach(function (breed) {
    const option = document.createElement("option")
    option.value = breed
    option.innerHTML = breed
    select.appendChild(option)
  })
}
const loadDogBreeds = () => {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    const response = JSON.parse(this.responseText)
    updateBreedList(Object.keys(response.message))
  }
  xhr.open("GET", "${BREEDS_URL}")
  xhr.send()
}
window.onload = loadDogBreeds`,
        tests: [
          { name: "Four breeds become four options", steps: [{ exp: [{ req: "breeds/list/all" }, { count: ["#breeds option", 4] }, { attr: "#breeds option:nth-child(2)", name: "value", eq: "african" }, { text: "#breeds", has: ["akita"] }] }] },
          { name: "Different data (not hard-coded)", xhr: { [BREEDS_URL]: { body: breeds2 } }, steps: [{ exp: [{ count: ["#breeds option", 2] }, { attr: "#breeds option:nth-child(1)", name: "value", eq: "beagle" }] }] },
        ] },
      { id: "fd-c-images", topic: ["xhr", "dom"], ref: "AJAX §8.3", level: "Core", title: "Show me dogs",
        task: "<p>When <strong>Show me dogs!</strong> is clicked, request <code>https://dog.ceo/api/breed/{breed}/images/random/{count}</code>, using the chosen breed and the number in <code>#image-count</code>. The reply's <code>message</code> is an array of image URLs.</p><p>Clear <code>#images-container</code>, then add one <code>&lt;img&gt;</code> per URL.</p>",
        html: `<form id="dogs-form" action="#">
  <select id="breeds" name="breeds">
    <option value="hound">hound</option>
    <option value="beagle">beagle</option>
  </select>
  <input type="number" id="image-count" min="1" max="100" value="3" />
  <input type="button" id="btn-load" value="Show me dogs!" />
</form>
<div id="images-container"></div>`,
        xhr: {
          "https://dog.ceo/api/breed/hound/images/random/3": { body: imgs("hound", 3) },
          "https://dog.ceo/api/breed/beagle/images/random/2": { body: imgs("beagle", 2) },
        },
        hints: ["Build the URL with a template string: <code>`https://dog.ceo/api/breed/${breed}/images/random/${count}`</code>", "Clear first: <code>container.innerHTML = \"\"</code>. Then for each URL: <code>createElement(\"img\")</code>, set <code>.src</code>, <code>appendChild</code>."],
        rubric: ["Click handler reads breed + count", "URL built from both", "Parses and loops message", "Clears the container", "img with src appended per URL"],
        model: `const updateBreedImages = (urls) => {
  const container = document.querySelector("#images-container")
  container.innerHTML = ""
  urls.forEach(function (url) {
    const img = document.createElement("img")
    img.src = url
    container.appendChild(img)
  })
}
const loadBreedImages = () => {
  const breed = document.querySelector("#breeds").value
  const count = document.querySelector("#image-count").value
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    const response = JSON.parse(this.responseText)
    updateBreedImages(response.message)
  }
  xhr.open("GET", \`https://dog.ceo/api/breed/\${breed}/images/random/\${count}\`)
  xhr.send()
}
document.querySelector("#btn-load").addEventListener("click", loadBreedImages)`,
        tests: [
          { name: "Three hounds", steps: [{ click: "#btn-load" }, { exp: [{ req: "breed/hound/images/random/3" }, { count: ["#images-container img", 3] }, { attr: "#images-container img", name: "src", has: "hound" }] }] },
          { name: "Two beagles", steps: [{ choose: "#breeds", v: "beagle" }, { set: "#image-count", v: "2" }, { click: "#btn-load" }, { exp: [{ req: "breed/beagle/images/random/2" }, { count: ["#images-container img", 2] }, { attr: "#images-container img", name: "src", has: "beagle" }] }] },
          { name: "Clicking again replaces the images", steps: [{ click: "#btn-load" }, { click: "#btn-load" }, { exp: [{ count: ["#images-container img", 3] }] }] },
        ] },
      { id: "fd-c-users", topic: ["xhr", "json", "dom"], ref: "AJAX §9", level: "Stretch", title: "User table",
        task: "<p>When the page loads, request <code>https://jsonplaceholder.typicode.com/users</code> (an array of user objects). For each user add a row to <code>#users</code> with three cells: <code>name</code>, <code>email</code>, and the city (<code>address.city</code>). Then set <code>#status</code> to <samp>3 users loaded</samp> (the real count).</p><ul><li>If the server replies with a status other than 200, show <samp>Error: the server replied 500</samp> (the real status).</li><li>If the request fails, show <samp>Unable to reach the server.</samp></li></ul>",
        html: `<table>
  <thead><tr><th>Name</th><th>Email</th><th>City</th></tr></thead>
  <tbody id="users"></tbody>
</table>
<p id="status">Loading users...</p>`,
        xhr: { [USERS_URL]: { body: users3 } },
        hints: ["In <code>onload</code>, check <code>this.status !== 200</code> first.", "<pre>for (const user of users) {\n  const row = document.createElement(\"tr\")\n  row.innerHTML = `&lt;td&gt;${user.name}&lt;/td&gt;…`\n  tbody.appendChild(row)\n}</pre>"],
        rubric: ["Runs on load", "Status check with message", "Parses the array, one tr per user with 3 cells", "address.city (nested)", "Count message + onerror message"],
        model: `const setStatus = (text) => {
  document.querySelector("#status").innerText = text
}
window.addEventListener("load", function () {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    if (this.status !== 200) {
      setStatus(\`Error: the server replied \${this.status}\`)
      return
    }
    const users = JSON.parse(this.responseText)
    const tbody = document.querySelector("#users")
    tbody.innerHTML = ""
    for (const user of users) {
      const row = document.createElement("tr")
      row.innerHTML = \`<td>\${user.name}</td><td>\${user.email}</td><td>\${user.address.city}</td>\`
      tbody.appendChild(row)
    }
    setStatus(\`\${users.length} users loaded\`)
  }
  xhr.onerror = function () {
    setStatus("Unable to reach the server.")
  }
  xhr.open("GET", "${USERS_URL}")
  xhr.send()
})`,
        tests: [
          { name: "Three users", steps: [{ exp: [{ req: "jsonplaceholder.typicode.com/users" }, { count: ["#users tr", 3] }, { count: ["#users td", 9] }, { text: "#users", has: ["leanne graham", "sincere@april.biz", "gwenborough"] }, { text: "#status", has: ["3 users loaded"] }] }] },
          { name: "Different data", xhr: { [USERS_URL]: { body: users2 } }, steps: [{ exp: [{ count: ["#users tr", 2] }, { text: "#users", has: ["toronto", "ottawa"] }, { text: "#status", has: ["2 users loaded"] }] }] },
          { name: "Server error 500", xhr: { [USERS_URL]: { status: 500, body: "Internal error" } }, steps: [{ exp: [{ count: ["#users tr", 0] }, { text: "#status", has: ["500"] }] }] },
          { name: "Offline", xhr: { [USERS_URL]: { error: true } }, steps: [{ exp: [{ text: "#status", has: ["unable to reach"] }] }] },
        ] },
      { id: "fd-c-courses", topic: ["xhr", "json", "dom"], ref: "AJAX §12", level: "Stretch", title: "Course list on demand",
        task: "<p>Nothing loads until <code>#btnLoad</code> is clicked. Then request <code>https://api.example.com/courses</code>, which returns an array like <code>[{\"code\":\"WEB222\",\"title\":\"Web Programming\",\"seats\":12}]</code>.</p><ul><li>Show one <code>&lt;li&gt;</code> per course in <code>#courses</code>: <samp>WEB222: Web Programming (12 seats)</samp>. Clear the list first.</li><li>A course with 0 seats gets the class <code>full</code>.</li><li>If the reply isn't valid JSON, or the request fails, show <samp>Could not load courses</samp> in <code>#msg</code>.</li></ul>",
        html: `<button type="button" id="btnLoad">Load courses</button>
<ul id="courses"></ul>
<p id="msg"></p>`,
        xhr: { [COURSES_URL]: { body: courses } },
        hints: ["Wrap <code>JSON.parse</code> in <code>try { … } catch (e) { … }</code>.", "<code>li.classList.add(\"full\")</code> when <code>c.seats === 0</code>."],
        rubric: ["Click listener (no load on start)", "try/catch around JSON.parse", "li per course with the exact text", "class full for 0 seats", "onerror + catch both show the message"],
        model: `const showError = () => {
  document.querySelector("#msg").innerText = "Could not load courses"
}
const showCourses = (list) => {
  const ul = document.querySelector("#courses")
  ul.innerHTML = ""
  for (const c of list) {
    const li = document.createElement("li")
    li.innerText = \`\${c.code}: \${c.title} (\${c.seats} seats)\`
    if (c.seats === 0) {
      li.classList.add("full")
    }
    ul.appendChild(li)
  }
}
const loadCourses = () => {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    try {
      showCourses(JSON.parse(this.responseText))
    } catch (e) {
      showError()
    }
  }
  xhr.onerror = showError
  xhr.open("GET", "${COURSES_URL}")
  xhr.send()
}
document.querySelector("#btnLoad").addEventListener("click", loadCourses)`,
        tests: [
          { name: "Nothing before the click, two courses after", steps: [{ exp: [{ count: ["#courses li", 0] }] }, { click: "#btnLoad" }, { exp: [{ li: "#courses", n: 2 }, { text: "#courses", has: ["web222: web programming (12 seats)", "dbs211: databases (0 seats)"] }, { cls: "#courses li:nth-child(2)", name: "full", eq: true }, { cls: "#courses li:nth-child(1)", name: "full", eq: false }] }] },
          { name: "Clicking twice doesn't duplicate", steps: [{ click: "#btnLoad" }, { click: "#btnLoad" }, { exp: [{ li: "#courses", n: 2 }] }] },
          { name: "Invalid JSON", xhr: { [COURSES_URL]: { body: "<html>Server error</html>" } }, steps: [{ click: "#btnLoad" }, { exp: [{ text: "#msg", has: ["could not load courses"] }] }] },
          { name: "The network fails", xhr: { [COURSES_URL]: { error: true } }, steps: [{ click: "#btnLoad" }, { exp: [{ text: "#msg", has: ["could not load courses"] }] }] },
        ] },
    ],

    /* ================================================================ Level: Mock test */
    mock: [
      {
        id: "FD-A", title: "Mock Test A",
        theory: [
          { id: "fda-a1", marks: 3, q: "Explain how GET and POST send a form's data, and when to use each.",
            points: [
              { t: "GET (default): name=value pairs in the URL query string", kw: ["url|query", "get"], min: 2 },
              { t: "POST: in the request body", kw: ["body"], min: 1 },
              { t: "GET for searches (visible, limited); POST for sensitive or large data / files", kw: ["search|bookmark|visible|limit", "sensitive|password|login|large|file"], min: 1 },
            ],
            model: "<p>GET (the default) appends <code>name=value</code> pairs to the URL as a query string: visible and limited in length, so it's for searches and filters. POST sends them in the request body: not in the URL, and large data and files are fine, so it's for logins and sensitive data (only HTTPS encrypts it).</p>" },
          { id: "fda-a2", marks: 3, q: "What do the <code>required</code>, <code>disabled</code> and <code>readonly</code> attributes do? Is each field's value submitted?",
            points: [
              { t: "required: must have a value before the form can be submitted", kw: ["required", "must|before|block|empty"], min: 2 },
              { t: "disabled: can't be used and is NOT submitted", kw: ["disabled", "not"], min: 2 },
              { t: "readonly: can't be changed but IS submitted", kw: ["readonly|read-only|read only", "submitted|sent"], min: 2 },
            ],
            model: "<p><code>required</code>: the browser blocks the submission until the field has a value (it is submitted). <code>disabled</code>: dimmed, can't be used, not validated, and <strong>not</strong> submitted. <code>readonly</code>: can't be changed, but <strong>is</strong> submitted.</p>" },
          { id: "fda-a3", marks: 3, q: "Give two advantages of client-side validation. Why must the server validate as well?",
            points: [
              { t: "Saves bandwidth / server load", kw: ["bandwidth|network|server load"], min: 1 },
              { t: "Immediate / contextual feedback", kw: ["immediate|instant|reload|context|while"], min: 1 },
              { t: "Client-side checks can be bypassed or disabled", kw: ["bypass|disable|turn off|turned off|can't trust|cannot trust|tamper"], min: 1 },
            ],
            model: "<p>It saves bandwidth and server load (bad data is never sent), and gives immediate, contextual feedback without a page reload. The server must re-validate because the user controls the browser and can turn JavaScript off or send requests directly.</p>" },
          { id: "fda-a4", marks: 3, q: "What does AJAX stand for, and what does “asynchronous” mean when you send an XMLHttpRequest?",
            points: [
              { t: "Asynchronous JavaScript and XML", kw: ["asynchronous javascript and xml"], min: 1 },
              { t: "Updates part of the page from background requests, without a full reload", kw: ["reload|refresh|part|background"], min: 1 },
              { t: "Doesn't block: code continues, onload runs later when the reply arrives", kw: ["block|continue|later|onload|wait|handler"], min: 1 },
            ],
            model: "<p>Asynchronous JavaScript and XML: the page requests data in the background and updates part of itself, with no full reload. Asynchronous: <code>send()</code> returns immediately, the code and the user carry on, and the <code>onload</code> handler runs later when the reply arrives.</p>" },
          { id: "fda-a5", marks: 4, q: "This was meant to be JSON, but it has four errors. Name them.",
            code: `{
  name: "Apple",          // the product
  'aisle': 3,
  "price": 1.29,
}`,
            points: [
              { t: "The key <code>name</code> isn't in double quotes", kw: ["name", "quot|key"], min: 2 },
              { t: "Comments aren't allowed", kw: ["comment"], min: 1 },
              { t: "Single quotes around <code>aisle</code>: JSON needs double quotes", kw: ["single"], min: 1 },
              { t: "Trailing comma after the last value", kw: ["trailing|last comma|extra comma|comma after|comma at"], min: 1 },
            ],
            model: "<p>1. <code>name</code> must be a double-quoted key: <code>\"name\"</code>. 2. Comments aren't allowed in JSON. 3. <code>'aisle'</code> uses single quotes; JSON needs <code>\"aisle\"</code>. 4. There's a trailing comma after <code>1.29</code>.</p><pre>{ \"name\": \"Apple\", \"aisle\": 3, \"price\": 1.29 }</pre>" },
        ],
        coding: [
          { id: "fda-b1", title: "Event registration form", marks: 8, lang: "html",
            task: "<p>Write a form that POSTs to <code>https://httpbin.org/post</code> with:</p><ul><li>a required full-name textbox</li><li>a required email</li><li>a ticket type: <em>student</em> or <em>regular</em>, only one</li><li>workshops: <em>HTML</em>, <em>CSS</em>, <em>JS</em>, any number</li><li>a T-shirt size drop-down: S, M, L</li><li>a submit button</li></ul><p>Every control needs a name and a label.</p>",
            checks: [
              { t: "The form POSTs to httpbin", q: "form[action=\"https://httpbin.org/post\"][method=\"post\" i]", n: 1 },
              { t: "Required text and email", q: "input:is([type=text i], :not([type]))[required], input[type=email i][required]", n: 2 },
              { t: "Radio group: one name, own values", group: "input[type=radio i]", min: 2 },
              { t: "Checkboxes with values", group: "input[type=checkbox i]", min: 3 },
              { t: "A select with 3 options", q: "select[name] option", min: 3 },
              { t: "Every control has a name", names: true },
              { t: "Every control has a label", labels: true },
              { t: "A submit button", q: "input[type=submit i], button[type=submit i], form button:not([type])" },
            ],
            rubric: [{ t: "form action + method=\"post\"", m: 1 }, { t: "required text + email, named", m: 2 }, { t: "radio group: same name, different values", m: 2 }, { t: "checkboxes with values", m: 1 }, { t: "select with name + option values", m: 1 }, { t: "labels (for = id) + submit button", m: 1 }],
            model: `<form action="https://httpbin.org/post" method="post">
  <label for="fn">Full name</label> <input type="text" id="fn" name="fullname" required />
  <label for="em">Email</label> <input type="email" id="em" name="email" required />
  <fieldset>
    <legend>Ticket</legend>
    <input type="radio" name="ticket" id="tk-s" value="student" /> <label for="tk-s">Student</label>
    <input type="radio" name="ticket" id="tk-r" value="regular" /> <label for="tk-r">Regular</label>
  </fieldset>
  <fieldset>
    <legend>Workshops</legend>
    <input type="checkbox" name="workshop" id="ws-h" value="html" /> <label for="ws-h">HTML</label>
    <input type="checkbox" name="workshop" id="ws-c" value="css" /> <label for="ws-c">CSS</label>
    <input type="checkbox" name="workshop" id="ws-j" value="js" /> <label for="ws-j">JS</label>
  </fieldset>
  <label for="ts">T-shirt</label>
  <select id="ts" name="tshirt">
    <option value="S">S</option>
    <option value="M">M</option>
    <option value="L">L</option>
  </select>
  <input type="submit" value="Register" />
</form>` },
          { id: "fda-b2", title: "Age and terms", marks: 8,
            task: "<p>When <code>#reg</code> is submitted, check:</p><ol><li><code>#age</code> is a whole number from 16 to 99. Message: <samp>Age must be a number from 16 to 99.</samp></li><li><code>#cbTerms</code> is ticked. Message: <samp>You must accept the terms.</samp></li></ol><p>If any rule fails, show the message(s) in <code>#err</code> (remove <code>hidden</code>) and stop the form. Otherwise hide <code>#err</code> and let it be sent.</p>",
            html: `<form id="reg" action="https://httpbin.org/post" method="post">
  <label for="age">Age</label> <input type="text" id="age" name="age" />
  <label><input type="checkbox" id="cbTerms" name="terms" value="yes" /> I accept the terms</label>
  <p id="err" class="hidden"></p>
  <input type="submit" value="Register" />
</form>`,
            rubric: [{ t: "Handler on the form's submit", m: 1 }, { t: "Reads #age and converts it", m: 1 }, { t: "Age rule (number, 16–99)", m: 2 }, { t: "Checkbox read with .checked", m: 1 }, { t: "Shows the message(s): text + remove hidden", m: 1 }, { t: "Cancels when invalid (return false / preventDefault)", m: 1 }, { t: "Valid: hides #err and allows the submit", m: 1 }],
            model: `const form = document.querySelector("#reg")
form.onsubmit = function () {
  const messages = []
  const age = parseInt(document.querySelector("#age").value)
  if (isNaN(age) || age < 16 || age > 99) {
    messages.push("Age must be a number from 16 to 99.")
  }
  if (!document.querySelector("#cbTerms").checked) {
    messages.push("You must accept the terms.")
  }
  const err = document.querySelector("#err")
  if (messages.length > 0) {
    err.innerText = messages.join(" ")
    err.classList.remove("hidden")
    return false
  }
  err.classList.add("hidden")
  return true
}`,
            tests: [
              { name: "Valid → sent", steps: [{ set: "#age", v: "20" }, { tick: "#cbTerms", v: true }, { submit: "#reg" }, { exp: [{ submitted: "#reg", eq: true }, { cls: "#err", name: "hidden", eq: true }] }] },
              { name: "Age 12 → blocked", steps: [{ set: "#age", v: "12" }, { tick: "#cbTerms", v: true }, { submit: "#reg" }, { exp: [{ submitted: "#reg", eq: false }, { text: "#err", has: ["16 to 99"] }, { cls: "#err", name: "hidden", eq: false }] }] },
              { name: "Age “abc” → blocked", steps: [{ set: "#age", v: "abc" }, { tick: "#cbTerms", v: true }, { submit: "#reg" }, { exp: [{ submitted: "#reg", eq: false }] }] },
              { name: "Terms not ticked → blocked", steps: [{ set: "#age", v: "30" }, { submit: "#reg" }, { exp: [{ submitted: "#reg", eq: false }, { text: "#err", has: ["accept the terms"] }] }] },
            ] },
          { id: "fda-b3", title: "Product list", marks: 8,
            task: "<p>When the page loads, request <code>https://api.example.com/products</code>, which returns an array like <code>[{\"name\":\"Apple\",\"price\":1.29,\"stock\":10}]</code>. For each product add an <code>&lt;li&gt;</code> to <code>#products</code> showing <samp>Apple: $1.29</samp> (2 decimals). Products with <code>stock</code> 0 get the class <code>out</code>. If the request fails, show <samp>Could not load products</samp> in <code>#msg</code>.</p>",
            html: `<ul id="products"></ul>
<p id="msg"></p>`,
            xhr: { "https://api.example.com/products": { body: [{ name: "Apple", price: 1.29, stock: 10 }, { name: "Carrots", price: 0.46, stock: 0 }, { name: "Bread", price: 3.5, stock: 4 }] } },
            rubric: [{ t: "Runs on page load", m: 1 }, { t: "XHR new / open / send", m: 2 }, { t: "onload parses responseText", m: 1 }, { t: "Loop: li with name and price (toFixed(2)), appended", m: 2 }, { t: "Class out when stock is 0", m: 1 }, { t: "onerror shows the message", m: 1 }],
            model: `window.onload = function () {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    const products = JSON.parse(this.responseText)
    const ul = document.querySelector("#products")
    for (const p of products) {
      const li = document.createElement("li")
      li.innerText = \`\${p.name}: $\${p.price.toFixed(2)}\`
      if (p.stock === 0) {
        li.classList.add("out")
      }
      ul.appendChild(li)
    }
  }
  xhr.onerror = function () {
    document.querySelector("#msg").innerText = "Could not load products"
  }
  xhr.open("GET", "https://api.example.com/products")
  xhr.send()
}`,
            tests: [
              { name: "Three products", steps: [{ exp: [{ li: "#products", n: 3 }, { text: "#products", has: ["apple: $1.29", "bread: $3.50"] }, { cls: "#products li:nth-child(2)", name: "out", eq: true }, { cls: "#products li:nth-child(1)", name: "out", eq: false }] }] },
              { name: "The network fails", xhr: { "https://api.example.com/products": { error: true } }, steps: [{ exp: [{ text: "#msg", has: ["could not load products"] }] }] },
            ] },
        ],
      },
      {
        id: "FD-B", title: "Mock Test B",
        theory: [
          { id: "fdb-a1", marks: 3, q: "On a form control, what is the job of <code>name</code>, of <code>id</code>, and of <code>&lt;label for&gt;</code>?",
            points: [
              { t: "name: the key the value is submitted under (no name = not sent)", kw: ["name", "sent|submit|server|key"], min: 2 },
              { t: "id: unique identifier on the page (CSS, JavaScript, labels)", kw: ["id", "unique|identif|css|javascript|js"], min: 2 },
              { t: "label for = the control's id; clicking the label focuses it / accessibility", kw: ["for", "click|focus|screen|access"], min: 2 },
            ],
            model: "<p><code>name</code> is the key the value is sent under; without it the field isn't submitted. <code>id</code> uniquely identifies the element for CSS, JavaScript and labels. <code>&lt;label for=\"x\"&gt;</code> connects to the control with <code>id=\"x\"</code>: clicking the label focuses or ticks the control, and screen readers read the label.</p>" },
          { id: "fdb-a2", marks: 3, q: "Explain <code>box-sizing: border-box</code> and why labels in a form are often given <code>display: inline-block</code>.",
            points: [
              { t: "Default: padding and border are added to the width, so controls differ in size", kw: ["padding|border", "add|differ|bigger|outside"], min: 2 },
              { t: "border-box: the width includes padding and border, so controls match", kw: ["border-box|include"], min: 1 },
              { t: "Labels are inline (ignore width); inline-block allows a width so they line up", kw: ["inline-block|inline", "width"], min: 2 },
            ],
            model: "<p>By default the width covers only the content, and padding and border are added on top, so different controls with the same width come out different sizes. <code>border-box</code> makes the width include padding and border, so they match. Labels are inline and ignore <code>width</code>; <code>inline-block</code> keeps them on the line but lets you set a width, so they line up.</p>" },
          { id: "fdb-a3", marks: 3, q: "Compare <code>form.onsubmit = function () { return false }</code> with <code>form.addEventListener(\"submit\", …)</code> for stopping a submission.",
            points: [
              { t: "onsubmit property: return false cancels (return true sends)", kw: ["onsubmit", "return false"], min: 2 },
              { t: "addEventListener: call event.preventDefault()", kw: ["preventDefault|prevent default"], min: 1 },
              { t: "return false does nothing with addEventListener", kw: ["does nothing|doesn't work|does not work|no effect|won't|ignored"], min: 1 },
            ],
            model: "<p>With the <code>onsubmit</code> property, returning <code>false</code> cancels the submission (and <code>true</code> lets it go). With <code>addEventListener(\"submit\", function (event) {…})</code> you must call <code>event.preventDefault()</code>; a <code>return false</code> there does nothing, and the form is still sent.</p>" },
          { id: "fdb-a4", marks: 4, q: "In a dynamic page that uses XMLHttpRequest, explain what each of these does: <code>window.onload</code>, <code>xhr.onload</code>, <code>xhr.onerror</code>, <code>this.status</code>.",
            points: [
              { t: "window.onload: runs once the page has loaded (starts the request)", kw: ["window\\.onload|page", "load"], min: 2 },
              { t: "xhr.onload: runs when the reply arrives; read responseText", kw: ["xhr\\.onload|reply|response|arriv"], min: 1 },
              { t: "xhr.onerror: network failure (offline/CORS)", kw: ["onerror", "network|offline|cors|fail"], min: 2 },
              { t: "status: HTTP code; a 404 still runs onload, so check it", kw: ["status|404|200"], min: 1 },
            ],
            model: "<p><code>window.onload</code> runs once the page has finished loading, so it's where the first request starts. <code>xhr.onload</code> runs when the server's reply arrives; the data is in <code>this.responseText</code>. <code>xhr.onerror</code> runs if the request fails at the network level (offline, or blocked by CORS). <code>this.status</code> is the HTTP status code; a 404 or 500 still runs <code>onload</code>, so check that it's 200.</p>" },
          { id: "fdb-a5", marks: 3, q: "What is the same-origin policy, and how does a server allow other origins to use its data?",
            points: [
              { t: "Origin = protocol + host + port", kw: ["protocol|scheme", "host|domain", "port"], min: 2 },
              { t: "By default the browser only lets a page load data from its own origin", kw: ["own|same|only|block|default"], min: 1 },
              { t: "CORS: server sends Access-Control-Allow-Origin", kw: ["cors|access-control-allow-origin"], min: 1 },
            ],
            model: "<p>An origin is protocol + host + port. For security, the browser by default only lets a page's scripts load data from the same origin. A server allows other origins with CORS, by sending a header such as <code>Access-Control-Allow-Origin: *</code>.</p>" },
        ],
        coding: [
          { id: "fdb-b1", title: "Style the form", marks: 8, lang: "css",
            given: `<form>
  <div><label for="n">Name</label> <input type="text" id="n" required /></div>
  <div><label for="e">Email</label> <input type="email" id="e" /></div>
  <div><label for="p">Plan</label> <select id="p"><option>Basic</option></select></div>
  <input type="submit" id="go" value="Join" />
</form>`,
            task: "<p>Write CSS so that:</p><ul><li>the text box, email box and select are <strong>240px</strong> wide including padding and border</li><li>labels are <strong>100px</strong> wide, right-aligned, on the same line as their control</li><li>the submit button (attribute selector) has a <code>navy</code> background and <code>white</code> text</li><li>invalid inputs get a <code>2px solid red</code> border</li></ul>",
            checks: [
              { t: "Controls: border-box", css: ["#n, #e, #p", "box-sizing"], eq: "border-box" },
              { t: "Controls: 240px", css: ["#n, #e, #p", "width"], eq: "240px" },
              { t: "Labels: inline-block, 100px, right", css: ["label", "display"], eq: "inline-block" },
              { t: "Labels: 100px", css: ["label", "width"], eq: "100px" },
              { t: "Labels: right-aligned", css: ["label", "text-align"], eq: "right" },
              { t: "Submit: navy background", css: ["#go", "background-color"], eq: "rgb(0, 0, 128)" },
              { t: "Submit: white text", css: ["#go", "color"], eq: "rgb(255, 255, 255)" },
              { t: "Invalid (empty required name): red border", css: ["#n", "border-top-color"], eq: "rgb(255, 0, 0)" },
              { t: "Valid (empty optional email): not red", css: ["#e", "border-top-color"], not: "rgb(255, 0, 0)" },
            ],
            rubric: [{ t: "box-sizing: border-box + width 240px on the grouped controls", m: 2 }, { t: "label inline-block + width + text-align", m: 2 }, { t: "input[type=\"submit\"] background + color", m: 2 }, { t: "input:invalid border", m: 2 }],
            model: `input[type="text"], input[type="email"], select {
  width: 240px;
  box-sizing: border-box;
}
label {
  display: inline-block;
  width: 100px;
  text-align: right;
}
input[type="submit"] {
  background-color: navy;
  color: white;
}
input:invalid {
  border: 2px solid red;
}` },
          { id: "fdb-b2", title: "Team names", marks: 8,
            task: "<p>When <code>#team</code> is submitted, the names in <code>#names</code> must be <strong>2 to 5 names separated by commas</strong> (spaces around commas allowed), and <strong>every name at least 2 characters</strong> long. If not, show <samp>Enter 2 to 5 names, each at least 2 letters.</samp> in <code>#error-msg</code> (remove <code>hidden</code>) and stop the form. If valid, hide the message and let it be sent.</p>",
            html: `<form id="team" action="/team">
  <label for="names">Team members (comma-separated)</label>
  <input type="text" id="names" name="names" />
  <div id="error-msg" class="hidden"></div>
  <input type="submit" value="Save" />
</form>`,
            rubric: [{ t: "Submit handler on the form", m: 1 }, { t: "trim + split on commas (with spaces)", m: 2 }, { t: "Count rule 2–5", m: 1 }, { t: "Every name ≥ 2 characters (every / loop)", m: 2 }, { t: "Message shown + submission cancelled", m: 1 }, { t: "Valid: message hidden, form allowed", m: 1 }],
            model: `const form = document.querySelector("#team")
form.addEventListener("submit", function (event) {
  const names = document.querySelector("#names").value.trim().split(/\\s*,\\s*/)
  const okCount = names.length >= 2 && names.length <= 5
  const okLength = names.every(function (n) {
    return n.length >= 2
  })
  const err = document.querySelector("#error-msg")
  if (!okCount || !okLength) {
    event.preventDefault()
    err.innerText = "Enter 2 to 5 names, each at least 2 letters."
    err.classList.remove("hidden")
  } else {
    err.classList.add("hidden")
  }
})`,
            tests: [
              { name: "“Ana, Bo, Cy” → sent", steps: [{ set: "#names", v: "Ana, Bo, Cy" }, { submit: "#team" }, { exp: [{ submitted: "#team", eq: true }, { cls: "#error-msg", name: "hidden", eq: true }] }] },
              { name: "One name → blocked", steps: [{ set: "#names", v: "Ana" }, { submit: "#team" }, { exp: [{ submitted: "#team", eq: false }, { text: "#error-msg", has: ["2 to 5 names"] }, { cls: "#error-msg", name: "hidden", eq: false }] }] },
              { name: "Six names → blocked", steps: [{ set: "#names", v: "Ana,Bo,Cy,Di,Ed,Flo" }, { submit: "#team" }, { exp: [{ submitted: "#team", eq: false }] }] },
              { name: "A one-letter name → blocked", steps: [{ set: "#names", v: "Ana, B, Cy" }, { submit: "#team" }, { exp: [{ submitted: "#team", eq: false }] }] },
              { name: "An empty name → blocked", steps: [{ set: "#names", v: "Ana,,Bo" }, { submit: "#team" }, { exp: [{ submitted: "#team", eq: false }] }] },
            ] },
          { id: "fdb-b3", title: "Breed browser", marks: 8,
            task: "<p>When the page loads, fill <code>#breeds</code> with one option per breed from <code>https://dog.ceo/api/breeds/list/all</code> (the breeds are the keys of <code>message</code>). When <code>#btnShow</code> is clicked, request <code>https://dog.ceo/api/breed/{breed}/images/random/2</code> for the chosen breed, clear <code>#photos</code>, and show one <code>&lt;img&gt;</code> per URL in <code>message</code>. If a request fails, show <samp>Unable to load dogs</samp> in <code>#msg</code>.</p>",
            html: `<select id="breeds"></select>
<button type="button" id="btnShow">Show 2 photos</button>
<div id="photos"></div>
<p id="msg"></p>`,
            xhr: {
              [BREEDS_URL]: { body: breeds2 },
              "https://dog.ceo/api/breed/beagle/images/random/2": { body: imgs("beagle", 2) },
              "https://dog.ceo/api/breed/boxer/images/random/2": { body: imgs("boxer", 2) },
            },
            rubric: [{ t: "Load handler requests the breed list", m: 1 }, { t: "Object.keys(response.message) → options appended", m: 2 }, { t: "Click handler builds the image URL from the chosen breed", m: 2 }, { t: "Clears #photos, img per URL", m: 2 }, { t: "onerror message", m: 1 }],
            model: `const showError = () => {
  document.querySelector("#msg").innerText = "Unable to load dogs"
}
const getJSON = (url, onData) => {
  const xhr = new XMLHttpRequest()
  xhr.onload = function () {
    onData(JSON.parse(this.responseText))
  }
  xhr.onerror = showError
  xhr.open("GET", url)
  xhr.send()
}
window.onload = function () {
  getJSON("${BREEDS_URL}", function (response) {
    const select = document.querySelector("#breeds")
    for (const breed of Object.keys(response.message)) {
      const option = document.createElement("option")
      option.value = breed
      option.innerHTML = breed
      select.appendChild(option)
    }
  })
}
document.querySelector("#btnShow").addEventListener("click", function () {
  const breed = document.querySelector("#breeds").value
  getJSON(\`https://dog.ceo/api/breed/\${breed}/images/random/2\`, function (response) {
    const photos = document.querySelector("#photos")
    photos.innerHTML = ""
    for (const url of response.message) {
      const img = document.createElement("img")
      img.src = url
      photos.appendChild(img)
    }
  })
})`,
            tests: [
              { name: "Breeds load", steps: [{ exp: [{ count: ["#breeds option", 2] }] }] },
              { name: "Two beagle photos", steps: [{ click: "#btnShow" }, { exp: [{ count: ["#photos img", 2] }, { attr: "#photos img", name: "src", has: "beagle" }] }] },
              { name: "Switch to boxer", steps: [{ click: "#btnShow" }, { choose: "#breeds", v: "boxer" }, { click: "#btnShow" }, { exp: [{ count: ["#photos img", 2] }, { attr: "#photos img", name: "src", has: "boxer" }] }] },
              { name: "The network fails", xhr: { [BREEDS_URL]: { error: true } }, steps: [{ exp: [{ text: "#msg", has: ["unable to load dogs"] }] }] },
            ] },
        ],
      },
    ],
  });
})();
