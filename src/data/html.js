export const htmlLessons = [
  {
    id: 'html-1',
    chapter: 'Chapter 1: Foundations',
    title: 'Headings, Paragraphs & Buttons',
    xp: 50,
    content: "HTML defines page structure using tags. Headings go from <h1> (largest) to <h6> (smallest).",
    exampleCode: "<h1>Welcome to CodeCraft</h1>\n<p>Learn web development step by step.</p>\n<button>Get Started</button>",
    exampleOutput: "Welcome to CodeCraft (large bold heading)\nLearn web development step by step. (paragraph text)\n[ Get Started ] (clickable button)",
    lineByLine: [
      { code: "<h1>Welcome to CodeCraft</h1>", explanation: "Main page heading." },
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
    id: 'html-2',
    chapter: 'Chapter 1: Foundations',
    title: 'Lists, Links & Images',
    xp: 55,
    content: "Use <ul>/<li> for bullet lists, <a href=\"...\"> for links, and <img src=\"...\" alt=\"...\"> for images.",
    exampleCode: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n<a href=\"https://example.com\" target=\"_blank\">Visit Site</a>",
    exampleOutput: "• HTML\n• CSS\nVisit Site (clickable link opening example.com in a new tab)",
    lineByLine: [
      { code: "<ul> ... </ul>", explanation: "Creates an unordered (bulleted) list." },
      { code: "<li>HTML</li>", explanation: "Defines a single list item." },
      { code: "<a href=\"...\" target=\"_blank\">", explanation: "Creates a link that opens in a new tab." }
    ],
    starterCode: "<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>\n",
    quiz: {
      question: "Which attribute sets the URL on an <a> tag?",
      options: ["src", "href", "url", "link"],
      correctIndex: 1,
      explanation: "href specifies the link destination."
    }
  },
  {
    id: 'html-3',
    chapter: 'Chapter 2: Forms & Tables',
    title: 'Forms & Inputs',
    xp: 65,
    content: "Collect user input using <form>, <label>, <input>, and a submit <button>.",
    exampleCode: "<form>\n  <label>Email</label>\n  <input type=\"email\" placeholder=\"you@example.com\" required />\n  <button type=\"submit\">Join</button>\n</form>",
    exampleOutput: "Email [ you@example.com ] [ Join ]\n(Submitting requires a valid email address)",
    lineByLine: [
      { code: "<form>", explanation: "Wraps input controls for submission." },
      { code: "<label>Email</label>", explanation: "Describes the input field for accessibility." },
      { code: "<input type=\"email\" required />", explanation: "Validates email format and prevents empty submit." }
    ],
    starterCode: "<input type=\"text\" placeholder=\"Your name\" />\n<button>Save</button>\n",
    quiz: {
      question: "Which attribute forces an input to be filled?",
      options: ["must", "required", "needed", "check"],
      correctIndex: 1,
      explanation: "required blocks submission if the field is empty."
    }
  },
  {
    id: 'html-4',
    chapter: 'Chapter 3: Semantic HTML',
    title: 'Semantic Layout Tags',
    xp: 70,
    content: "Use meaningful tags like <header>, <nav>, <main>, <article>, and <footer> instead of only <div>.",
    exampleCode: "<header><h2>My Blog</h2></header>\n<main>\n  <article>\n    <h3>First Post</h3>\n    <p>Semantic HTML helps SEO.</p>\n  </article>\n</main>\n<footer><small>2026 My Blog</small></footer>",
    exampleOutput: "My Blog (header)\nFirst Post (article heading)\nSemantic HTML helps SEO. (article text)\n2026 My Blog (small footer text)",
    lineByLine: [
      { code: "<header>", explanation: "Top banner or branding area." },
      { code: "<main>", explanation: "Primary unique content of the page." },
      { code: "<article>", explanation: "Self-contained post or card." },
      { code: "<footer>", explanation: "Bottom area for copyright and links." }
    ],
    starterCode: "<main>\n  <article><h3>Post</h3><p>Hello!</p></article>\n</main>\n",
    quiz: {
      question: "Which tag wraps the main unique content of a page?",
      options: ["<top>", "<main>", "<big>", "<section-main>"],
      correctIndex: 1,
      explanation: "<main> identifies the primary page content."
    }
  }
];
