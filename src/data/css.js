export const cssLessons = [
  {
    id: 'css-1',
    chapter: 'Chapter 1: Styling Basics',
    title: 'Colors, Fonts & Box Model',
    xp: 50,
    content: "Every element is a box with content, padding (inside space), border, and margin (outside space).",
    exampleCode: "<style>\n  .box { background: #1e293b; color: #f8fafc; padding: 16px; border: 2px solid #38bdf8; border-radius: 10px; }\n</style>\n<div class=\"box\">Box Model Demo</div>",
    exampleOutput: "[ Box Model Demo ] — dark box with light text, 16px inner padding, 2px blue border, and rounded corners",
    lineByLine: [
      { code: "background: #1e293b; color: #f8fafc;", explanation: "Sets dark background and light text." },
      { code: "padding: 16px;", explanation: "Adds inner space around the text." },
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
    id: 'css-2',
    chapter: 'Chapter 2: Layouts',
    title: 'Flexbox',
    xp: 65,
    content: "Flexbox aligns items in one direction (row or column) with easy spacing via gap.",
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
    chapter: 'Chapter 2: Layouts',
    title: 'CSS Grid',
    xp: 75,
    content: "CSS Grid arranges elements into both rows and columns effortlessly.",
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
    id: 'css-4',
    chapter: 'Chapter 3: Responsive',
    title: 'Media Queries & Transitions',
    xp: 80,
    content: "Use @media queries to adapt styles for phone screens, and transition for smooth hover effects.",
    exampleCode: "<style>\n  .btn { background: #6366f1; color: white; padding: 10px 18px; border: none; border-radius: 8px; transition: background 0.2s; }\n  .btn:hover { background: #06b6d4; }\n  @media (max-width: 500px) { .btn { width: 100%; } }\n</style>\n<button class=\"btn\">Responsive Button</button>",
    exampleOutput: "[ Responsive Button ] — indigo button that smoothly turns cyan on hover and stretches full-width on screens <= 500px",
    lineByLine: [
      { code: "transition: background 0.2s;", explanation: "Smoothly animates color changes over 0.2 seconds." },
      { code: ".btn:hover { background: #06b6d4; }", explanation: "Changes color when hovered." },
      { code: "@media (max-width: 500px)", explanation: "Makes the button full-width on narrow screens." }
    ],
    starterCode: "<style>\n  .tag { background: #0ea5e9; color: white; padding: 8px; border-radius: 6px; }\n</style>\n<span class=\"tag\">Mobile Ready</span>\n",
    quiz: {
      question: "Which rule applies CSS only on small screens?",
      options: ["@screen", "@media", "@phone", "@size"],
      correctIndex: 1,
      explanation: "@media queries apply styles conditionally by screen size."
    }
  }
];
