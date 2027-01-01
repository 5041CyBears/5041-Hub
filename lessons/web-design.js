// Web Design Basics, using this site's own tools: HTML, CSS and JavaScript.
window.TRAINING_LESSON = {
  certificateTitle: "Web Design Basics",
  goals: [
    "Tell what HTML, CSS and JavaScript each do.",
    "Build a small page and style it in 5041 colors.",
    "Make a button do something.",
    "Make a page that works on a phone and for everyone.",
    "Find a bug with the browser's own tools."
  ],

  lessons: [
    {
      id: "html", title: "HTML: what's on the page", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "HTML", html: "The content: headings, text, images, links." },
          { title: "CSS", html: "The look: color, size, spacing, layout." },
          { title: "JavaScript", html: "The behavior: what happens when you click." }
        ] },
        { type: "text", html: "<p>HTML is made of <strong>elements</strong>. Most have an opening tag, some content and a closing tag:</p>" },
        { type: "code", code: "<h1>Hello, 5041!</h1>\n<p>Everyone has a place here.</p>\n<a href=\"https://www.5041cybears.org\">Our website</a>\n<img src=\"bear.png\" alt=\"5041 bear logo\">" },
        { type: "tryit", title: "Write some HTML",
          intro: "Change the heading, then add a second paragraph and a link. Press Run to see it.",
          start: "<h1>Welcome to 5041!</h1>\n<p>We build robots.</p>\n<button>Join us</button>" },
        { type: "question", id: "html-1", prompt: "Which line makes a working link to our site?",
          options: [
            { text: "<code>&lt;a href=\"https://www.5041cybears.org\"&gt;Our site&lt;/a&gt;</code>", correct: true },
            { text: "<code>&lt;link&gt;www.5041cybears.org&lt;/link&gt;</code>", why: "<code>link</code> connects a file such as a stylesheet. It doesn't make text you can click." },
            { text: "<code>&lt;a&gt;https://www.5041cybears.org&lt;/a&gt;</code>", why: "Without <code>href</code> it doesn't go anywhere." }
          ], explain: "The <code>href</code> says where it goes. The text between the tags is what people click." },
        { type: "sort", id: "html-2", prompt: "Which language handles it?", bins: ["HTML", "CSS", "JavaScript"],
          items: [
            { text: "A paragraph about our sponsors", bin: 0, why: "That's content." },
            { text: "Making headings Red Berry", bin: 1, why: "That's how it looks." },
            { text: "Showing a message when a form is sent", bin: 2, why: "That's something happening." },
            { text: "Adding space around a photo", bin: 1, why: "Spacing is style." },
            { text: "Adding a photo", bin: 0, why: "The photo is content." }
          ], explain: "Content, look, behavior. Keep them in separate files." }
      ]
    },
    {
      id: "css", title: "CSS: how it looks", minutes: 7,
      blocks: [
        { type: "text", html: "<p>CSS picks something on the page and says how it should look. The part that picks is called a <strong>selector</strong>.</p>" },
        { type: "code", code: "p      { font-size: 18px; }     /* every paragraph   */\n.card  { padding: 16px; }       /* class=\"card\"      */\n#title { color: #980000; }      /* id=\"title\"        */" },
        { type: "tryit", title: "Style it in 5041 colors",
          intro: "Make the button Red Berry (#980000) with white text. Then square off the corners, because our style guide calls for sharp edges.",
          start: "<style>\nbody { font-family: Arial, sans-serif; background: #f3f3f3; }\nh1 { color: #980000; }\nbutton { padding: 12px 18px; border-radius: 20px; }\n</style>\n\n<h1>5041 CyBear Robotics</h1>\n<p>Everyone has a place here.</p>\n<button>Join us</button>" },
        { type: "text", html: "<h3>Layout</h3><p><strong>Flexbox</strong> lines things up in a row or a column. <strong>Grid</strong> makes rows and columns together.</p>" },
        { type: "tryit", title: "Try flexbox",
          intro: "Change <code>display: flex</code> to <code>display: grid</code> and see what happens. Then add <code>flex-wrap: wrap</code> to the flex version.",
          start: "<style>\n.row { display: flex; gap: 12px; }\n.box { flex: 1 1 120px; background: #980000; color: white; padding: 24px; }\n</style>\n\n<div class=\"row\">\n  <div class=\"box\">Build</div>\n  <div class=\"box\">Code</div>\n  <div class=\"box\">Share</div>\n</div>" },
        { type: "question", id: "css-1", prompt: "You want every element with <code>class=\"sponsor\"</code> to have a border. Which selector do you use?",
          options: [
            { text: "<code>.sponsor</code>", correct: true },
            { text: "<code>#sponsor</code>", why: "<code>#</code> picks one element by its <code>id</code>." },
            { text: "<code>sponsor</code>", why: "With no dot, it looks for a tag called <code>&lt;sponsor&gt;</code>." }
          ], explain: "A dot means class. A hash means id." },
        { type: "question", id: "css-2", prompt: "Your three cards look good on a laptop and get squashed on a phone. What fixes it?",
          options: [
            { text: "Let them wrap onto new lines when there's no room", correct: true },
            { text: "Make the text smaller until they fit", why: "Nobody can read it." },
            { text: "Tell people to use a computer", why: "Most visitors will be on a phone." }
          ], explain: "Try your page at phone width early, not at the end." }
      ]
    },
    {
      id: "js", title: "JavaScript: what it does", minutes: 6,
      blocks: [
        { type: "text", html: "<p>JavaScript waits for something to happen, then changes the page.</p>" },
        { type: "code", code: "const button = document.querySelector(\"#go\");\n\nbutton.addEventListener(\"click\", () => {\n  document.querySelector(\"#message\").textContent = \"Go CyBears!\";\n});" },
        { type: "tryit", title: "Make a button count",
          intro: "Press the button. Then change the code so that each press adds 5 points.",
          start: "<h1 id=\"score\">0</h1>\n<button id=\"add\">Score!</button>\n\n<script>\nlet score = 0;\n\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  score = score + 1;\n  document.querySelector(\"#score\").textContent = score;\n});\n<\/script>" },
        { type: "order", id: "js-1", prompt: "Put the steps in order for a button that changes a message.",
          steps: [
            "Give the button and the message an <code>id</code> in the HTML",
            "Find the button with <code>querySelector</code>",
            "Add a click listener to the button",
            "Inside it, change the message text",
            "Click it and check that it works"
          ],
          hint: "JavaScript can't find something that has no name yet.", explain: "Nearly every interactive page follows this pattern." },
        { type: "question", id: "js-2", prompt: "You click the button and nothing happens. The console says <code>button is null</code>. What does that mean?",
          options: [
            { text: "The code couldn't find an element with that selector", correct: true },
            { text: "The button is turned off", why: "That's <code>disabled</code>. It would still be found." },
            { text: "The click was too fast", why: "Speed isn't the problem." }
          ], explain: "Check the spelling of the <code>id</code>, and check that the script runs after the HTML." }
      ]
    },
    {
      id: "check", title: "Debug it, and make it work for everyone", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Right-click any page and choose <strong>Inspect</strong>.</p>" },
        { type: "cards", items: [
          { title: "Elements", html: "See the HTML and try out CSS." },
          { title: "Console", html: "Read error messages." },
          { title: "Network", html: "Find files that didn't load." }
        ] },
        { type: "sort", id: "check-1", prompt: "Where would you look?", bins: ["Elements", "Console", "Network"],
          items: [
            { text: "An image shows as a broken icon", bin: 2, why: "A 404 there means that the path is wrong." },
            { text: "A button does nothing when you click it", bin: 1, why: "An error message may tell you why." },
            { text: "There's a strange gap above a heading", bin: 0, why: "Click it to see its margin." },
            { text: "You added a stylesheet and nothing changed", bin: 2, why: "See whether the file loaded." }
          ], explain: "Read the first error, not the last. The others often come from it." },
        { type: "list", title: "Make it work for everyone", items: [
          "Give every image <strong>alt text</strong> that says what it shows.",
          "Use dark text on a light background, or white on Red Berry.",
          "Use real headings in order, and real buttons.",
          "Write link text that makes sense by itself: “Read the safety manual,” not “Click here.”"
        ] },
        { type: "question", id: "check-2", prompt: "Which alt text is best for a photo of students wiring a robot?",
          options: [
            { text: "“Two students crimping wires on the robot”", correct: true },
            { text: "“IMG_4032.jpg”", why: "That's a file name. It tells the reader nothing." },
            { text: "“Photo”", why: "They know it's an image. Say what's in it." }
          ], explain: "Imagine describing it to someone on the phone." },
        { type: "note", warning: true, title: "This site is public", html: "<p>Never put passwords, access codes or student information in website code. Anyone can read it.</p>" },
        { type: "links", title: "Keep learning", items: [
          { text: "MDN: learn web development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
          { text: "Our lesson authoring guide", url: "https://github.com/5041CyBears/5041-Hub/blob/main/LESSON-AUTHORING-GUIDE.md" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "html", prompt: "What does HTML do?",
        options: [
          { text: "Holds the content and structure of a page", correct: true },
          { text: "Sets the colors, fonts and spacing of a page", why: "That's CSS." },
          { text: "Stores the visitors' data", why: "That needs a server or a database." }
        ], explain: "Content first." },
      { id: "f2", lesson: "html", prompt: "Which element is for a paragraph?",
        options: [
          { text: "<code>&lt;p&gt;</code>", correct: true },
          { text: "<code>&lt;h1&gt;</code>", why: "That's the main heading." },
          { text: "<code>&lt;a&gt;</code>", why: "That's a link." }
        ], explain: "<code>p</code> for paragraph." },
      { id: "f3", lesson: "html", prompt: "What does <code>alt</code> do on an image?",
        options: [
          { text: "Describes it for people who can't see it", correct: true },
          { text: "Sets another image to show at night", why: "It holds text, not a second image." },
          { text: "Makes it load faster", why: "It doesn't change the speed." }
        ], explain: "Screen readers read it aloud." },
      { id: "f4", lesson: "css", prompt: "Which one picks an element by its id?",
        options: [
          { text: "<code>#title</code>", correct: true },
          { text: "<code>.title</code>", why: "A dot picks a class." },
          { text: "<code>title</code>", why: "That looks for a tag with that name." }
        ], explain: "Hash for id." },
      { id: "f5", lesson: "css", prompt: "Where is the best place for a site's CSS?",
        options: [
          { text: "A separate file that every page links to", correct: true },
          { text: "In each tag, with <code>style=\"\"</code>", why: "Then you'd change it in a hundred places." },
          { text: "At the bottom of each page", why: "Every page would need its own copy." }
        ], explain: "Change it once, and it updates everywhere." },
      { id: "f6", lesson: "css", prompt: "What is flexbox good at?",
        options: [
          { text: "Lining things up in a row or column", correct: true },
          { text: "Drawing curved shapes and animations", why: "It handles layout." },
          { text: "Loading images later", why: "That isn't a layout job." }
        ], explain: "For rows and columns together, use grid." },
      { id: "f7", lesson: "css", prompt: "Which color is 5041 Red Berry?",
        options: [
          { text: "<code>#980000</code>", correct: true },
          { text: "<code>#FF0000</code>", why: "That's pure bright red." },
          { text: "<code>#666666</code>", why: "That's Dark Gray 3." }
        ], explain: "It's in the 5041 Style Guide." },
      { id: "f8", lesson: "js", prompt: "What does <code>addEventListener(\"click\", …)</code> do?",
        options: [
          { text: "Runs code when someone clicks", correct: true },
          { text: "Clicks the button for the user", why: "It waits for them." },
          { text: "Checks whether a mouse is plugged in", why: "It works with taps and keyboards too." }
        ], explain: "Listen, then act." },
      { id: "f9", lesson: "js", prompt: "Your script can't find the button. What's a likely cause?",
        options: [
          { text: "The script runs before the button exists", correct: true },
          { text: "The button has too much text inside it", why: "Text length doesn't matter." },
          { text: "The CSS file is missing", why: "It would look plain, but the script would still find it." }
        ], explain: "Put the script at the end of the page." },
      { id: "f10", lesson: "js", prompt: "What does <code>textContent = \"Hi\"</code> do?",
        options: [
          { text: "Changes the text of that element", correct: true },
          { text: "Checks whether the text is “Hi”", why: "One equals sign sets a value. It doesn't compare." },
          { text: "Adds a new paragraph", why: "It replaces the text that's there." }
        ], explain: "It's the simplest way to update a page." },
      { id: "f11", lesson: "check", prompt: "An image doesn't show. What do you check first?",
        options: [
          { text: "The file path and the spelling", correct: true },
          { text: "The computer's screen settings", why: "Other images are showing." },
          { text: "The color of the page", why: "That can't hide an image file." }
        ], explain: "<code>Bear.png</code> and <code>bear.png</code> are different files on GitHub Pages." },
      { id: "f12", lesson: "check", prompt: "Where do JavaScript errors show up?",
        options: [
          { text: "In the Console", correct: true },
          { text: "In the Elements panel", why: "That shows HTML and CSS." },
          { text: "In an email from GitHub", why: "It doesn't check your page's scripts." }
        ], explain: "Keep it open while you work." },
      { id: "f13", lesson: "check", prompt: "What must never go into this site's code?",
        options: [
          { text: "Passwords and student information", correct: true },
          { text: "Comments that explain the code", why: "Comments are helpful." },
          { text: "Links to other websites", why: "Those are fine." }
        ], explain: "The code is public, even the parts you don't see on the page." }
    ]
  }
};
