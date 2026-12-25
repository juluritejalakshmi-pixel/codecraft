export const cssLessons = [
  {
    id: 'css-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is CSS & Your First Rule',
    xp: 40,
    content: "If HTML builds the structure of a webpage, CSS controls how it looks—colors, text size, spacing, and layout. In CodeCraft, CSS goes inside <style>...</style> tags right above the HTML. Every CSS rule has three parts: a selector (which tag to style), a property (what to change), and a value (the new setting), ending with a semicolon ;.",
    exampleCode: "<style>\n  p {\n    color: skyblue;\n  }\n</style>\n<p>Hello, CSS!</p>",
    exampleOutput: "Hello, CSS! (paragraph text colored light blue)",
    lineByLine: [
      { code: "<style> ... </style>", explanation: "Holds your CSS styling rules inside an HTML document." },
      { code: "p { ... }", explanation: "Selector: targets every <p> paragraph element on the page." },
      { code: "color: skyblue;", explanation: "Property (color), colon, value (skyblue), and closing semicolon." },
      { code: "<p>Hello, CSS!</p>", explanation: "The HTML element that receives the style rule." }
    ],
    starterCode: "<style>\n  p {\n    color: lightgreen;\n  }\n</style>\n<p>Change my color!</p>\n",
    quiz: {
      question: "In p { color: skyblue; }, what is \"color\"?",
      options: ["The selector", "The property", "The value", "A comment"],
      correctIndex: 1,
      explanation: "The word before the colon is the CSS property you are changing."
    }
  },
  {
    id: 'css-b2',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Colors, Backgrounds & Comments',
    xp: 45,
    content: "Use color to paint text and background to paint the area behind an element. You can write color names (like white, orange) or hex codes starting with # (like #1e293b for dark slate). Keep strong contrast—light text on dark backgrounds or dark text on light backgrounds. You can add CSS notes using /* ... */ comments.",
    exampleCode: "<style>\n  /* Styles the greeting banner */\n  p {\n    background: #1e293b;\n    color: #f8fafc;\n  }\n</style>\n<p>Easy to read text</p>",
    exampleOutput: "Easy to read text (off-white letters on a dark slate strip)",
    lineByLine: [
      { code: "/* Styles the greeting banner */", explanation: "CSS comment: ignored by the browser, helpful for human notes." },
      { code: "background: #1e293b;", explanation: "Sets a dark slate background behind the paragraph using a hex code." },
      { code: "color: #f8fafc;", explanation: "Sets a crisp off-white text color so it stands out clearly." }
    ],
    starterCode: "<style>\n  p {\n    background: #0f172a;\n    color: #38bdf8;\n  }\n</style>\n<p>Try another color pair!</p>\n",
    quiz: {
      question: "How do you write a comment inside CSS?",
      options: ["// note", "<!-- note -->", "/* note */", "# note"],
      correctIndex: 2,
      explanation: "CSS comments always start with /* and end with */."
    }
  },
  {
    id: 'css-b3',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Fonts, Size & Text Alignment',
    xp: 45,
    content: "You can make headings and paragraphs much easier to read by styling their typography. font-family picks the letter style, font-size sets how tall letters are in pixels (px), font-weight makes text normal or bold, and text-align shifts text left, center, or right inside its box.",
    exampleCode: "<style>\n  h2 {\n    font-family: sans-serif;\n    font-size: 26px;\n    font-weight: bold;\n    text-align: center;\n  }\n</style>\n<h2>Centered Title</h2>",
    exampleOutput: "Centered Title (bold, clean sans-serif heading centered across the width)",
    lineByLine: [
      { code: "font-family: sans-serif;", explanation: "Uses a clean, modern font style without decorative strokes." },
      { code: "font-size: 26px;", explanation: "Sets text height to 26 pixels." },
      { code: "font-weight: bold;", explanation: "Makes letters thicker for emphasis." },
      { code: "text-align: center;", explanation: "Centers the text horizontally inside the heading." }
    ],
    starterCode: "<style>\n  h2 {\n    font-family: sans-serif;\n    font-size: 24px;\n    text-align: center;\n  }\n</style>\n<h2>My Heading</h2>\n",
    quiz: {
      question: "Which property moves text to the center of its box?",
      options: ["font-style", "text-align", "font-align", "align-text"],
      correctIndex: 1,
      explanation: "text-align accepts left, center, or right to align text horizontally."
    }
  },
  {
    id: 'css-b4',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Classes (.) & IDs (#)',
    xp: 50,
    content: "Selecting a tag name like p styles every paragraph on the page. When you want to style only certain elements, add a class or an id attribute to the HTML. In CSS, start a class selector with a dot . (reusable on many elements) and an id selector with a hash # (meant for one unique element).",
    exampleCode: "<style>\n  .highlight { color: #38bdf8; }\n  #special { color: #fbbf24; font-weight: bold; }\n</style>\n<p class=\"highlight\">Styled with a class</p>\n<p class=\"highlight\">Reuses the same class</p>\n<p id=\"special\">Styled with a unique ID</p>",
    exampleOutput: "Two light-blue paragraphs, followed by one bold amber paragraph",
    lineByLine: [
      { code: ".highlight { color: #38bdf8; }", explanation: "The dot targets any HTML element with class=\"highlight\"." },
      { code: "#special { color: #fbbf24; ... }", explanation: "The hash targets the unique element with id=\"special\"." },
      { code: "class=\"highlight\"", explanation: "Connects the HTML tag to the .highlight CSS rule." }
    ],
    starterCode: "<style>\n  .note { color: #34d399; }\n  #title { font-size: 22px; }\n</style>\n<h3 id=\"title\">Selectors Demo</h3>\n<p class=\"note\">This uses a class.</p>\n",
    quiz: {
      question: "How do you target an element with class=\"box\" in CSS?",
      options: ["#box", ".box", "box", "*box"],
      correctIndex: 1,
      explanation: "Class selectors always begin with a dot (.)."
    }
  },
  {
    id: 'css-b5',
    chapter: 'Chapter 2: The Box Model',
    title: 'Inside vs. Outside: Padding & Margin',
    xp: 50,
    content: "Before styling a full box, learn the difference between padding and margin. Padding adds cushion space INSIDE a box (pushing the text away from the box edges). Margin adds empty space OUTSIDE a box (pushing neighboring boxes further away from each other).",
    exampleCode: "<style>\n  .card { background: #334155; color: white; padding: 16px; margin-bottom: 14px; }\n</style>\n<div class=\"card\">First box</div>\n<div class=\"card\">Second box</div>",
    exampleOutput: "[ First box ] (16px inner padding)\n(14px empty gap outside between boxes)\n[ Second box ] (16px inner padding)",
    lineByLine: [
      { code: "padding: 16px;", explanation: "Adds 16px of inner breathing room around the text on all four sides." },
      { code: "margin-bottom: 14px;", explanation: "Adds 14px of outer space below each box so they do not touch." }
    ],
    starterCode: "<style>\n  .card { background: #475569; color: white; padding: 12px; margin-bottom: 16px; }\n</style>\n<div class=\"card\">Box 1</div>\n<div class=\"card\">Box 2</div>\n",
    quiz: {
      question: "Which property creates empty space OUTSIDE a box to push nearby boxes away?",
      options: ["padding", "margin", "font-size", "color"],
      correctIndex: 1,
      explanation: "margin controls the outer space around an element."
    }
  },
  {
    id: 'css-1',
    chapter: 'Chapter 2: The Box Model',
    title: 'Colors, Fonts & Box Model',
    xp: 50,
    content: "Every HTML element is a box made of four layers from inside out: content (your text), padding (inside space), border (the outline), and margin (outside space). Putting them together with colors, font styling, and border-radius creates clean cards and buttons.",
    exampleCode: "<style>\n  .box { font-family: sans-serif; background: #1e293b; color: #f8fafc; padding: 16px; margin: 12px; border: 2px solid #38bdf8; border-radius: 10px; }\n</style>\n<div class=\"box\">Box Model Demo</div>",
    exampleOutput: "[ Box Model Demo ] — dark box with light sans-serif text, 16px inner padding, 2px blue border, rounded corners, and 12px outer margin",
    lineByLine: [
      { code: "font-family: sans-serif;", explanation: "Sets a clean font for the box text." },
      { code: "background: #1e293b; color: #f8fafc;", explanation: "Sets dark background and light text." },
      { code: "padding: 16px;", explanation: "Adds inner space around the text." },
      { code: "margin: 12px;", explanation: "Adds outer space separating this box from edges and neighbors." },
      { code: "border: 2px solid #38bdf8;", explanation: "Draws a blue outline around the box." },
      { code: "border-radius: 10px;", explanation: "Rounds the corners." }
    ],
    starterCode: "<style>\n  .box { background: #6366f1; color: white; padding: 14px; border-radius: 8px; }\n</style>\n<div class=\"box\">Hello CSS</div>\n",
    quiz: {
      question: "Which property adds space inside a border?",
      options: ["margin", "padding", "gap", "outline"],
      correctIndex: 1,
      explanation: "padding creates space between the content and its border."
    }
  },
  {
    id: 'css-b6',
    chapter: 'Chapter 3: Layouts',
    title: 'Block vs. Inline Elements & Width',
    xp: 55,
    content: "Before learning Flexbox and Grid, notice how HTML elements naturally sit on a page. Block elements (like <div> and <p>) start on a new line and stretch across the full width. Inline elements (like <span> and <a>) sit side by side inside a line and only wrap their content. You can control box width with width or max-width.",
    exampleCode: "<style>\n  .block-box { background: #334155; color: white; padding: 8px; margin-bottom: 6px; max-width: 240px; }\n  .tag { background: #0ea5e9; color: white; padding: 4px 8px; border-radius: 4px; }\n</style>\n<div class=\"block-box\">I am a block (div)</div>\n<span class=\"tag\">Inline 1</span>\n<span class=\"tag\">Inline 2</span>",
    exampleOutput: "[ I am a block (div) ] (full block capped at 240px wide)\n[ Inline 1 ] [ Inline 2 ] (sitting side by side on the next line)",
    lineByLine: [
      { code: "max-width: 240px;", explanation: "Caps the box width at 240px while letting smaller screens shrink it." },
      { code: "<div class=\"block-box\">...</div>", explanation: "Block element: takes its own row by default." },
      { code: "<span class=\"tag\">...</span>", explanation: "Inline element: stays on the same row next to other inline tags." }
    ],
    starterCode: "<style>\n  .pill { background: #6366f1; color: white; padding: 4px 10px; border-radius: 99px; }\n</style>\n<span class=\"pill\">HTML</span>\n<span class=\"pill\">CSS</span>\n",
    quiz: {
      question: "Which HTML element starts on a new line and fills the full width by default (block)?",
      options: ["<span>", "<div>", "<strong>", "<a>"],
      correctIndex: 1,
      explanation: "<div> is a block-level container that begins on its own line."
    }
  },
  {
    id: 'css-2',
    chapter: 'Chapter 3: Layouts',
    title: 'Flexbox',
    xp: 65,
    content: "Because <div> boxes stack vertically by default, Flexbox gives you an easy way to line them up in one direction (row or column). Put display: flex; on the parent container, and use gap to space its child items evenly without fiddling with margins.",
    exampleCode: "<style>\n  .row { display: flex; gap: 10px; }\n  .item { flex: 1; background: #0ea5e9; color: white; padding: 12px; text-align: center; border-radius: 6px; }\n</style>\n<div class=\"row\"><div class=\"item\">A</div><div class=\"item\">B</div><div class=\"item\">C</div></div>",
    exampleOutput: "[  A  ]  [  B  ]  [  C  ]\n(3 equal-width blue boxes side by side with 10px gaps)",
    lineByLine: [
      { code: "display: flex; gap: 10px;", explanation: "Places children side by side with 10px space." },
      { code: "flex: 1;", explanation: "Gives every item equal width." }
    ],
    starterCode: "<style>\n  .row { display: flex; gap: 8px; }\n  .item { flex: 1; background: #10b981; color: white; padding: 10px; }\n</style>\n<div class=\"row\"><div class=\"item\">1</div><div class=\"item\">2</div></div>\n",
    quiz: {
      question: "Which property adds space between flex items?",
      options: ["gap", "border", "float", "display"],
      correctIndex: 0,
      explanation: "gap sets spacing between flex and grid children."
    }
  },
  {
    id: 'css-3',
    chapter: 'Chapter 3: Layouts',
    title: 'CSS Grid',
    xp: 75,
    content: "While Flexbox handles one row or one column, CSS Grid arranges elements into both rows and columns at the same time. The unit 1fr means one equal fraction of the leftover space—so repeat(2, 1fr) builds two equal columns automatically.",
    exampleCode: "<style>\n  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n  .cell { background: #6366f1; color: white; padding: 14px; border-radius: 8px; }\n</style>\n<div class=\"grid\"><div class=\"cell\">1</div><div class=\"cell\">2</div><div class=\"cell\">3</div><div class=\"cell\">4</div></div>",
    exampleOutput: "[ 1 ]  [ 2 ]\n[ 3 ]  [ 4 ]\n(2x2 grid of equal-width indigo boxes with 10px gaps)",
    lineByLine: [
      { code: "display: grid;", explanation: "Turns the container into a 2D grid." },
      { code: "grid-template-columns: repeat(2, 1fr);", explanation: "Creates 2 equal-width columns." },
      { code: "gap: 10px;", explanation: "Adds spacing between rows and columns." }
    ],
    starterCode: "<style>\n  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n  .cell { background: #334155; color: #fff; padding: 12px; }\n</style>\n<div class=\"grid\"><div class=\"cell\">A</div><div class=\"cell\">B</div></div>\n",
    quiz: {
      question: "What does 1fr mean in CSS Grid?",
      options: ["1 pixel", "1 fraction of free space", "1 frame", "1 font rem"],
      correctIndex: 1,
      explanation: "fr divides available space proportionally."
    }
  },
  {
    id: 'css-b7',
    chapter: 'Chapter 4: Responsive',
    title: 'Hover Effects & Smooth Transitions',
    xp: 65,
    content: "You can make buttons feel interactive by adding :hover right after a selector—those rules only turn on while a pointer rests over the element. Adding transition tells CSS to blend smoothly into the new color instead of snapping instantly.",
    exampleCode: "<style>\n  .btn { background: #6366f1; color: white; padding: 10px 16px; border: none; border-radius: 8px; transition: background 0.2s; }\n  .btn:hover { background: #10b981; }\n</style>\n<button class=\"btn\">Hover Me</button>",
    exampleOutput: "[ Hover Me ] — indigo button that fades smoothly to green over 0.2 seconds when hovered",
    lineByLine: [
      { code: "border: none;", explanation: "Removes the browser's default gray button border." },
      { code: "transition: background 0.2s;", explanation: "Animates background color changes smoothly over 0.2 seconds." },
      { code: ".btn:hover { background: #10b981; }", explanation: "Switches the button color to green while hovered." }
    ],
    starterCode: "<style>\n  .btn { background: #0ea5e9; color: white; padding: 10px 16px; border: none; border-radius: 6px; transition: background 0.2s; }\n  .btn:hover { background: #6366f1; }\n</style>\n<button class=\"btn\">Try Hovering</button>\n",
    quiz: {
      question: "Which CSS selector applies styles only while a pointer rests over an element?",
      options: [":click", ":hover", ":over", ":touch"],
      correctIndex: 1,
      explanation: ":hover triggers while the pointer is positioned over the element."
    }
  },
  {
    id: 'css-4',
    chapter: 'Chapter 4: Responsive',
    title: 'Media Queries & Transitions',
    xp: 80,
    content: "Webpages are viewed on both wide desktops and narrow phones. An @media query applies extra CSS rules only when a condition is true—for example, max-width: 500px targets screens 500 pixels wide or smaller so buttons can stretch full-width for easy thumb tapping.",
    exampleCode: "<style>\n  .btn { background: #6366f1; color: white; padding: 10px 18px; border: none; border-radius: 8px; transition: background 0.2s; }\n  .btn:hover { background: #06b6d4; }\n  @media (max-width: 500px) { .btn { width: 100%; } }\n</style>\n<button class=\"btn\">Responsive Button</button>",
    exampleOutput: "[ Responsive Button ] — indigo button that smoothly turns cyan on hover and stretches full-width on screens <= 500px",
    lineByLine: [
      { code: "transition: background 0.2s;", explanation: "Smoothly animates color changes over 0.2 seconds." },
      { code: ".btn:hover { background: #06b6d4; }", explanation: "Changes color when hovered." },
      { code: "@media (max-width: 500px)", explanation: "Makes the button full-width on narrow screens." }
    ],
    starterCode: "<style>\n  .tag { background: #0ea5e9; color: white; padding: 8px; border-radius: 6px; }\n  @media (max-width: 500px) { .tag { display: block; text-align: center; } }\n</style>\n<span class=\"tag\">Mobile Ready</span>\n",
    quiz: {
      question: "Which rule applies CSS only on small screens?",
      options: ["@screen", "@media", "@phone", "@size"],
      correctIndex: 1,
      explanation: "@media queries apply styles conditionally by screen size."
    }
  },
  {
    id: 'css-project',
    chapter: 'Chapter 5: Guided Mini-Project',
    title: 'Mini-Project: Style a Profile Card',
    xp: 120,
    content: 'Use the box model, classes, Flexbox or Grid, hover states, and media queries to style a polished profile card.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Style the card box', detail: 'Add padding, border, radius, and a background.' },
      { title: 'Style the text', detail: 'Set font size, weight, color, and alignment.' },
      { title: 'Create a layout', detail: 'Use Flexbox or Grid for the card content.' },
      { title: 'Add an interaction', detail: 'Use :hover and transition.' },
      { title: 'Make it responsive', detail: 'Use a media query for narrow screens.' }
    ],
    exampleCode: '<style>\n.profile { max-width: 280px; padding: 18px; border-radius: 12px; background: #1e293b; color: white; }\n.profile:hover { transform: translateY(-4px); transition: 0.2s; }\n</style>\n<article class="profile"><h2>Sam</h2><p>Frontend Learner</p></article>',
    exampleOutput: 'A styled responsive profile card',
    lineByLine: [
      { code: 'padding: 18px;', explanation: 'Adds inner breathing room.' },
      { code: 'border-radius: 12px;', explanation: 'Rounds the card corners.' },
      { code: '.profile:hover', explanation: 'Applies special styles while the card is hovered.' }
    ],
    starterCode: '<style>\n  .profile { padding: 16px; border-radius: 10px; }\n</style>\n<article class="profile">\n  <h2>Your Name</h2>\n  <p>Your role</p>\n</article>\n',
    quiz: {
      type: 'prediction',
      drillType: 'prediction',
      code: '.card { display: flex; gap: 10px; }',
      question: 'How will the card children be arranged?',
      acceptedAnswers: ['side by side', 'in a row'],
      correctIndex: 0,
      options: ['Side by side', 'One below another', 'Randomly', 'In a table'],
      explanation: 'display: flex places the direct children in a row by default.'
    }
  }
];
