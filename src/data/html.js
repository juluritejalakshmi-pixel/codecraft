export const htmlLessons = [
  {
    id: 'html-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is HTML & How Tags Work',
    xp: 40,
    content: "HTML is the skeleton of every webpage—it tells the browser what text, buttons, and images to display. HTML uses tags wrapped inside angle brackets < >. Most elements have an opening tag (like <p>), content in the middle, and a matching closing tag with a forward slash (like </p>).",
    exampleCode: "<p>Hello, world!</p>",
    exampleOutput: "Hello, world! (plain paragraph text)",
    lineByLine: [
      { code: "<p>", explanation: "Opening tag: tells the browser a paragraph starts here." },
      { code: "Hello, world!", explanation: "The visible text displayed inside the paragraph." },
      { code: "</p>", explanation: "Closing tag: the forward slash / marks the end of the paragraph." }
    ],
    starterCode: "<p>My very first webpage!</p>\n",
    quiz: {
      question: "Which tag properly closes an opening <p> tag?",
      options: ["<p>", "<p/>", "</p>", "[p]"],
      correctIndex: 2,
      explanation: "A closing tag uses a forward slash / before the tag name: </p>."
    }
  },
  {
    id: 'html-b2',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Comments & Self-Closing Tags',
    xp: 40,
    content: "Some tags do not wrap around text, so they do not need a closing tag—these are called self-closing (void) tags. Use <br /> to start a new line inside text, and <hr /> to draw a horizontal line. You can also write hidden notes called comments using <!-- ... -->; the browser ignores them.",
    exampleCode: "<!-- This note is hidden from visitors -->\n<p>First line<br />Second line</p>\n<hr />\n<p>After the line</p>",
    exampleOutput: "First line\nSecond line\n────────────────\nAfter the line",
    lineByLine: [
      { code: "<!-- This note is hidden from visitors -->", explanation: "HTML comment: visible in code only, hidden on the webpage." },
      { code: "<br />", explanation: "Line break tag: moves the next words onto a new line." },
      { code: "<hr />", explanation: "Horizontal rule tag: draws a simple divider line across the page." }
    ],
    starterCode: "<!-- Try changing the text below -->\n<p>Line one<br />Line two</p>\n<hr />\n",
    quiz: {
      question: "Which syntax creates a comment in HTML?",
      options: ["// note", "# note", "<!-- note -->", "/* note */"],
      correctIndex: 2,
      explanation: "HTML comments begin with <!-- and end with -->."
    }
  },
  {
    id: 'html-b3',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Full Page Structure',
    xp: 45,
    content: "A complete HTML document follows one standard frame. <!DOCTYPE html> tells the browser to use modern HTML5. <html> wraps the whole page. <head> holds behind-the-scenes settings (like the browser tab <title>), and <body> holds everything visitors can actually see. (In CodeCraft's playground, short tags work on their own too.)",
    exampleCode: "<!DOCTYPE html>\n<html>\n  <head>\n    <title>My Page</title>\n  </head>\n  <body>\n    <p>This text appears on the page.</p>\n  </body>\n</html>",
    exampleOutput: "Tab title: My Page\nPage shows: This text appears on the page.",
    lineByLine: [
      { code: "<!DOCTYPE html>", explanation: "Tells the browser to follow modern HTML5 rules." },
      { code: "<html> ... </html>", explanation: "Outer wrapper around the entire webpage." },
      { code: "<head> ... </head>", explanation: "Stores page info like the tab <title> (not drawn on the page)." },
      { code: "<body> ... </body>", explanation: "Contains all visible content shown to the visitor." }
    ],
    starterCode: "<!DOCTYPE html>\n<html>\n  <head>\n    <title>CodeCraft</title>\n  </head>\n  <body>\n    <p>Hello from inside body!</p>\n  </body>\n</html>\n",
    quiz: {
      question: "Which tag holds all the content a visitor can see on the webpage?",
      options: ["<head>", "<title>", "<body>", "<!DOCTYPE html>"],
      correctIndex: 2,
      explanation: "Visible text, headings, images, and buttons belong inside <body> ... </body>."
    }
  },
  {
    id: 'html-1',
    chapter: 'Chapter 2: Text & Buttons',
    title: 'Headings, Paragraphs & Buttons',
    xp: 50,
    content: "HTML defines page structure using tags. Headings go from <h1> (largest main title) down to <h6> (smallest subheading). Use <p> for regular paragraph sentences and <button> for clickable buttons.",
    exampleCode: "<h1>Welcome to CodeCraft</h1>\n<p>Learn web development step by step.</p>\n<button>Get Started</button>",
    exampleOutput: "Welcome to CodeCraft (large bold heading)\nLearn web development step by step. (paragraph text)\n[ Get Started ] (clickable button)",
    lineByLine: [
      { code: "<h1>Welcome to CodeCraft</h1>", explanation: "Main page heading (largest size)." },
      { code: "<p>Learn web development step by step.</p>", explanation: "Paragraph text." },
      { code: "<button>Get Started</button>", explanation: "Clickable button element." }
    ],
    starterCode: "<h1>Hello HTML</h1>\n<p>Edit this paragraph!</p>\n",
    quiz: {
      question: "Which tag creates the main page heading?",
      options: ["<head>", "<h1>", "<title>", "<p>"],
      correctIndex: 1,
      explanation: "<h1> is the top-level visible heading."
    }
  },
  {
    id: 'html-b4',
    chapter: 'Chapter 2: Text & Buttons',
    title: 'Bold, Italic & Nesting Tags',
    xp: 45,
    content: "You can place one tag inside another—this is called nesting. Close inner tags first before closing the outer tag. Inside a <p> sentence, use <strong> for bold important words and <em> for italic emphasis.",
    exampleCode: "<p>HTML is <strong>simple</strong> and <em>useful</em>.</p>",
    exampleOutput: "HTML is simple (bold) and useful (italic).",
    lineByLine: [
      { code: "<p> ... </p>", explanation: "Outer paragraph tag holding the whole sentence." },
      { code: "<strong>simple</strong>", explanation: "Inner tag that makes the word simple bold." },
      { code: "<em>useful</em>", explanation: "Inner tag that makes the word useful italic." }
    ],
    starterCode: "<p>I am learning <strong>HTML</strong> <em>step by step</em>!</p>\n",
    quiz: {
      question: "Which tag makes important text bold inside a sentence?",
      options: ["<strong>", "<br />", "<p>", "<hr />"],
      correctIndex: 0,
      explanation: "<strong> marks text as important and renders it bold by default."
    }
  },
  {
    id: 'html-b5',
    chapter: 'Chapter 3: Attributes, Links, Images & Lists',
    title: 'Understanding Attributes',
    xp: 50,
    content: "Before learning links, images, and forms, learn attributes. Attributes are extra settings written inside an opening tag using the pattern name=\"value\". They tell a tag how to behave—for example, giving a button tooltip text or setting a button's type.",
    exampleCode: "<button title=\"Saves your work\">Hover Here</button>",
    exampleOutput: "[ Hover Here ] (shows tooltip \"Saves your work\" when you hover)",
    lineByLine: [
      { code: "<button ...>", explanation: "Attributes go inside the opening tag, separated from the tag name by a space." },
      { code: "title=\"Saves your work\"", explanation: "Attribute name (title), equals sign, and value inside double quotes." },
      { code: "Hover Here</button>", explanation: "Visible button text followed by the closing tag." }
    ],
    starterCode: "<button title=\"Tap me!\">My Button</button>\n",
    quiz: {
      question: "Where do HTML attributes like title=\"...\" or href=\"...\" go?",
      options: ["Inside the closing tag", "Inside the opening tag", "After the closing tag", "Outside the HTML file"],
      correctIndex: 1,
      explanation: "Attributes are written inside the opening tag right after the tag name."
    }
  },
  {
    id: 'html-2',
    chapter: 'Chapter 3: Attributes, Links, Images & Lists',
    title: 'Lists, Links & Images',
    xp: 55,
    content: "Use <ul> with <li> for bullet lists (or <ol> for numbered lists). Use <a href=\"...\"> to make clickable links—adding target=\"_blank\" opens them in a new tab. Use <img src=\"...\" alt=\"...\" /> for pictures; src points to the image file and alt describes it if the image cannot load.",
    exampleCode: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n<a href=\"https://example.com\" target=\"_blank\">Visit Site</a>\n<img src=\"photo.jpg\" alt=\"Sample photo description\" width=\"160\" />",
    exampleOutput: "• HTML\n• CSS\nVisit Site (clickable link opening example.com in a new tab)\n[ Image: photo.jpg, or \"Sample photo description\" if the file is missing ]",
    lineByLine: [
      { code: "<ul> ... </ul>", explanation: "Creates an unordered (bulleted) list." },
      { code: "<li>HTML</li>", explanation: "Defines a single item inside the list." },
      { code: "<a href=\"https://example.com\" target=\"_blank\">", explanation: "Anchor link: href sets the destination URL; target=\"_blank\" opens a new tab." },
      { code: "<img src=\"photo.jpg\" alt=\"Sample photo description\" width=\"160\" />", explanation: "Self-closing image tag: src is the image file, alt is backup text, width sets pixel width." }
    ],
    starterCode: "<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>\n<a href=\"https://example.com\" target=\"_blank\">Open Example</a>\n",
    quiz: {
      question: "Which attribute sets the URL on an <a> tag?",
      options: ["src", "href", "url", "link"],
      correctIndex: 1,
      explanation: "href specifies the link destination."
    }
  },
  {
    id: 'html-b6',
    chapter: 'Chapter 4: Forms & Inputs',
    title: 'Basic Labels & Text Inputs',
    xp: 55,
    content: "To let visitors type something on a page, pair a <label> (the caption telling users what to enter) with an <input /> (the typing box). <input /> is self-closing. The type=\"text\" attribute accepts normal words, and placeholder shows light hint text inside the empty box.",
    exampleCode: "<label>Your Name</label>\n<input type=\"text\" placeholder=\"Type your name\" />",
    exampleOutput: "Your Name [ Type your name ]",
    lineByLine: [
      { code: "<label>Your Name</label>", explanation: "Caption describing what the visitor should type." },
      { code: "type=\"text\"", explanation: "Tells the browser this box accepts plain text." },
      { code: "placeholder=\"Type your name\"", explanation: "Light hint text shown inside the box until the user starts typing." }
    ],
    starterCode: "<label>Nickname</label>\n<input type=\"text\" placeholder=\"Enter nickname\" />\n",
    quiz: {
      question: "Which attribute shows light hint text inside an empty <input /> box?",
      options: ["placeholder", "title", "alt", "name"],
      correctIndex: 0,
      explanation: "placeholder displays temporary hint text before the user types."
    }
  },
  {
    id: 'html-3',
    chapter: 'Chapter 4: Forms & Inputs',
    title: 'Forms & Inputs',
    xp: 65,
    content: "Wrap inputs and a submit button inside <form> so the browser can group and submit them together. Setting type=\"email\" checks for an email format, and adding the required attribute stops the form from submitting while the box is empty.",
    exampleCode: "<form>\n  <label>Email</label>\n  <input type=\"email\" placeholder=\"you@example.com\" required />\n  <button type=\"submit\">Join</button>\n</form>",
    exampleOutput: "Email [ you@example.com ] [ Join ]\n(Submitting requires a valid email address)",
    lineByLine: [
      { code: "<form>", explanation: "Wraps input controls so they submit as one group." },
      { code: "<label>Email</label>", explanation: "Describes the input field for accessibility." },
      { code: "<input type=\"email\" placeholder=\"you@example.com\" required />", explanation: "Checks email format and prevents submitting an empty field." },
      { code: "<button type=\"submit\">Join</button>", explanation: "Button that triggers the form submission." }
    ],
    starterCode: "<form>\n  <input type=\"text\" placeholder=\"Your name\" required />\n  <button type=\"submit\">Save</button>\n</form>\n",
    quiz: {
      question: "Which attribute forces an input to be filled?",
      options: ["must", "required", "needed", "check"],
      correctIndex: 1,
      explanation: "required blocks submission if the field is empty."
    }
  },
  {
    id: 'html-b7',
    chapter: 'Chapter 5: Semantic HTML',
    title: 'Grouping Content with div',
    xp: 55,
    content: "Real webpages group related items together—like a title and description inside one card. A <div> is a general-purpose container box. On its own it looks invisible, but it keeps elements organized and makes styling with CSS much easier.",
    exampleCode: "<div>\n  <h3>Starter Card</h3>\n  <p>The heading and text live together inside one box.</p>\n</div>",
    exampleOutput: "Starter Card\nThe heading and text live together inside one box.",
    lineByLine: [
      { code: "<div>", explanation: "Starts a generic container box." },
      { code: "<h3>Starter Card</h3>", explanation: "Subheading placed inside the box." },
      { code: "<p>...</p>", explanation: "Paragraph grouped inside the same box." },
      { code: "</div>", explanation: "Closes the container box." }
    ],
    starterCode: "<div>\n  <h3>My Card</h3>\n  <p>Grouped inside a div box.</p>\n</div>\n",
    quiz: {
      question: "Which tag is a general-purpose container box for grouping HTML elements?",
      options: ["<div>", "<br />", "<hr />", "<title>"],
      correctIndex: 0,
      explanation: "<div> groups related elements together into a single container."
    }
  },
  {
    id: 'html-4',
    chapter: 'Chapter 5: Semantic HTML',
    title: 'Semantic Layout Tags',
    xp: 70,
    content: "Instead of wrapping everything in <div>, use meaningful (semantic) tags that describe each part of the page: <header> for the top banner, <nav> for menu links, <main> for primary content, <article> for a self-contained post or card, and <footer> for the bottom area. This helps screen readers and search engines understand your layout.",
    exampleCode: "<header>\n  <h2>My Blog</h2>\n  <nav><a href=\"#home\">Home</a></nav>\n</header>\n<main>\n  <article>\n    <h3>First Post</h3>\n    <p>Semantic HTML helps accessibility and SEO.</p>\n  </article>\n</main>\n<footer><small>2026 My Blog</small></footer>",
    exampleOutput: "My Blog (header)\nHome (navigation link)\nFirst Post (article heading)\nSemantic HTML helps accessibility and SEO. (article text)\n2026 My Blog (small footer text)",
    lineByLine: [
      { code: "<header>", explanation: "Top banner or branding area." },
      { code: "<nav>", explanation: "Holds navigation links for moving around the site." },
      { code: "<main>", explanation: "Primary unique content of the page." },
      { code: "<article>", explanation: "Self-contained post or card." },
      { code: "<footer>", explanation: "Bottom area for copyright and links." }
    ],
    starterCode: "<main>\n  <article>\n    <h3>Post</h3>\n    <p>Hello!</p>\n  </article>\n</main>\n",
    quiz: {
      question: "Which tag wraps the main unique content of a page?",
      options: ["<top>", "<main>", "<big>", "<section-main>"],
      correctIndex: 1,
      explanation: "<main> identifies the primary page content."
    }
  },
  {
    id: 'html-project',
    chapter: 'Chapter 6: Guided Mini-Project',
    title: 'Mini-Project: Build a Profile Card',
    xp: 120,
    content: 'Combine headings, paragraphs, images or avatars, links, semantic tags, and classes to create a complete profile card.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Create the card container', detail: 'Use a div or article for the profile.' },
      { title: 'Add identity', detail: 'Include a name heading and role paragraph.' },
      { title: 'Add an avatar', detail: 'Use an img with descriptive alt text.' },
      { title: 'Add profile details', detail: 'Create a short bio and skill list.' },
      { title: 'Add a link', detail: 'Finish with a profile or contact button.' }
    ],
    exampleCode: '<article class="profile">\n  <h1>Sam Rivera</h1>\n  <p>Frontend Learner</p>\n  <p>I build accessible, friendly web pages.</p>\n  <a href="https://example.com">View Profile</a>\n</article>',
    exampleOutput: 'Sam Rivera\nFrontend Learner\nI build accessible, friendly web pages.\nView Profile',
    lineByLine: [
      { code: '<article class="profile">', explanation: 'Creates a semantic container for the card.' },
      { code: '<h1>Sam Rivera</h1>', explanation: 'Displays the profile name.' },
      { code: '<a href="https://example.com">', explanation: 'Adds a clickable profile link.' }
    ],
    starterCode: '<article>\n  <h1>Your Name</h1>\n  <p>Your role</p>\n  <a href="#">View Profile</a>\n</article>\n',
    quiz: {
      type: 'bugfix',
      drillType: 'fix-the-bug',
      code: '<button>Save<button>',
      question: 'Find and fix the closing tag.',
      acceptedAnswers: ['<button>Save</button>'],
      correctIndex: 0,
      options: ['<button>Save<button>', '<button>Save</button>', '<close>Save</close>', '<button>Save/<button>'],
      explanation: 'A normal HTML element must close with the slash tag, </button>.'
    }
  }
];
