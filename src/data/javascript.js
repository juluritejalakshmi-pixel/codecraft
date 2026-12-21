export const jsLessons = [
  {
    id: 'js-1',
    chapter: 'Chapter 1: Fundamentals',
    title: 'Variables & console.log',
    xp: 50,
    content: "Use const for values that do not change and let for values that can be reassigned.",
    exampleCode: "const platform = \"CodeCraft\";\nlet xp = 50;\nxp += 25;\nconsole.log(platform, \"XP:\", xp);",
    exampleOutput: "CodeCraft XP: 75",
    lineByLine: [
      { code: "const platform = \"CodeCraft\";", explanation: "Constant variable (cannot be reassigned)." },
      { code: "let xp = 50;", explanation: "Reassignable variable starting at 50." },
      { code: "xp += 25;", explanation: "Adds 25, making xp equal 75." },
      { code: "console.log(platform, \"XP:\", xp);", explanation: "Logs: CodeCraft XP: 75." }
    ],
    starterCode: "const name = \"Coder\";\nlet xp = 100;\nconsole.log(name, xp);\n",
    quiz: {
      question: "Which keyword declares a constant?",
      options: ["var", "let", "const", "static"],
      correctIndex: 2,
      explanation: "const prevents reassigning the variable."
    }
  },
  {
    id: 'js-2',
    chapter: 'Chapter 2: Logic & Loops',
    title: 'Conditions & Loops',
    xp: 65,
    content: "Use === for strict equality comparisons and for/while loops to repeat tasks.",
    exampleCode: "for (let i = 1; i <= 4; i++) {\n  const label = i % 2 === 0 ? \"even\" : \"odd\";\n  console.log(i, label);\n}",
    exampleOutput: "1 odd\n2 even\n3 odd\n4 even",
    lineByLine: [
      { code: "for (let i = 1; i <= 4; i++) {", explanation: "Loops i from 1 to 4." },
      { code: "const label = i % 2 === 0 ? \"even\" : \"odd\";", explanation: "Ternary shortcut choosing even or odd." },
      { code: "console.log(i, label);", explanation: "Prints each number with its label." }
    ],
    starterCode: "for (let i = 1; i <= 3; i++) console.log(\"Count:\", i);\n",
    quiz: {
      question: "Which operator checks both value AND type equality?",
      options: ["==", "===", "=", "!="],
      correctIndex: 1,
      explanation: "=== is strict equality in JavaScript."
    }
  },
  {
    id: 'js-3',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Arrow Functions, map() & filter()',
    xp: 75,
    content: "map() transforms every item in an array; filter() keeps only items that pass a test.",
    exampleCode: "const nums = [1, 2, 3, 4];\nconst doubled = nums.map(n => n * 2);\nconst big = doubled.filter(n => n >= 6);\nconsole.log(\"Doubled:\", doubled);\nconsole.log(\"Filtered:\", big);",
    exampleOutput: "Doubled: [2, 4, 6, 8]\nFiltered: [6, 8]",
    lineByLine: [
      { code: "const nums = [1, 2, 3, 4];", explanation: "Initial array of numbers." },
      { code: "const doubled = nums.map(n => n * 2);", explanation: "Creates [2, 4, 6, 8]." },
      { code: "const big = doubled.filter(n => n >= 6);", explanation: "Keeps only [6, 8]." }
    ],
    starterCode: "const nums = [1, 2, 3];\nconsole.log(nums.map(n => n + 1));\n",
    quiz: {
      question: "What does [1, 2, 3].map(x => x * 2) return?",
      options: ["[1, 2, 3]", "[2, 4, 6]", "12", "undefined"],
      correctIndex: 1,
      explanation: "map() returns a new transformed array."
    }
  },
  {
    id: 'js-4',
    chapter: 'Chapter 4: Objects & Destructuring',
    title: 'Objects & Destructuring',
    xp: 80,
    content: "Objects store named properties. Destructuring pulls properties straight into variables.",
    exampleCode: "const user = { name: \"Alex\", level: 3, streak: 5 };\nconst { name, level } = user;\nconsole.log(name + \" is level \" + level);",
    exampleOutput: "Alex is level 3",
    lineByLine: [
      { code: "const user = { name: \"Alex\", level: 3, streak: 5 };", explanation: "Creates an object with 3 properties." },
      { code: "const { name, level } = user;", explanation: "Extracts name and level into standalone variables." },
      { code: "console.log(name + \" is level \" + level);", explanation: "Prints Alex is level 3." }
    ],
    starterCode: "const p = { title: \"JS\", xp: 80 };\nconst { title, xp } = p;\nconsole.log(title, xp);\n",
    quiz: {
      question: "Which syntax pulls properties out of an object?",
      options: ["const [a] = obj", "const { a } = obj", "const (a) = obj", "const <a> = obj"],
      correctIndex: 1,
      explanation: "Curly braces {} destructure object properties."
    }
  },
  {
    id: 'js-5',
    chapter: 'Chapter 5: Async JavaScript',
    title: 'Promises & Async / Await',
    xp: 90,
    content: "Use async / await to work with slow tasks (like API calls) cleanly from top to bottom.",
    exampleCode: "const wait = (ms) => new Promise(res => setTimeout(res, ms));\n\nasync function run() {\n  console.log(\"Loading...\");\n  await wait(100);\n  console.log(\"Done!\");\n}\nrun();",
    exampleOutput: "Loading...\nDone!",
    lineByLine: [
      { code: "const wait = (ms) => new Promise(...);", explanation: "Creates a Promise that finishes after ms milliseconds." },
      { code: "async function run() {", explanation: "Marks the function so await can be used inside." },
      { code: "await wait(100);", explanation: "Pauses inside run() until the Promise resolves." },
      { code: "console.log(\"Done!\");", explanation: "Runs after the pause finishes." }
    ],
    starterCode: "async function greet() { return \"Hello Async!\"; }\ngreet().then(msg => console.log(msg));\n",
    quiz: {
      question: "Which keyword is required on a function to use await inside?",
      options: ["defer", "async", "promise", "wait"],
      correctIndex: 1,
      explanation: "await can only be used inside async functions (or top-level modules)."
    }
  }
];
