export const jsLessons = [
  {
    id: 'js-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is JavaScript & Your First Output',
    xp: 40,
    content: "If HTML builds the structure and CSS styles the look, JavaScript makes programs think and respond. JavaScript runs from top to bottom. Use console.log() to print messages into the output box. Wrap plain words inside quotes, and use // to write comments (notes that JavaScript ignores). Ending statements with a semicolon ; is a clean habit.",
    exampleCode: "// This line is a comment\nconsole.log(\"Hello, JavaScript!\");",
    exampleOutput: "Hello, JavaScript!",
    lineByLine: [
      { code: "// This line is a comment", explanation: "Ignored by JavaScript; use // for helpful notes." },
      { code: "console.log(...);", explanation: "Built-in command that prints values to the output box." },
      { code: "\"Hello, JavaScript!\"", explanation: "Text inside double quotes is called a string." }
    ],
    starterCode: "// Change the message below and run it\nconsole.log(\"Hello, CodeCraft!\");\n",
    quiz: {
      question: "Which command prints output in JavaScript?",
      options: ["show()", "console.log()", "print()", "write()"],
      correctIndex: 1,
      explanation: "console.log() displays text and values in the output console."
    }
  },
  {
    id: 'js-b2',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Data Types & Simple Math',
    xp: 45,
    content: "JavaScript works with a few core kinds of values: strings (text in quotes), numbers (whole numbers or decimals), and booleans (true or false in lowercase). You can store them in variables with const and do everyday math with +, -, *, and /. When logging a variable, skip quotes around its name so JavaScript prints its stored value instead of the word itself.",
    exampleCode: "const color = \"blue\";\nconst a = 10;\nconst b = 5;\nconst isOpen = true;\nconsole.log(color);\nconsole.log(a + b);\nconsole.log(isOpen);",
    exampleOutput: "blue\n15\ntrue",
    lineByLine: [
      { code: "const color = \"blue\";", explanation: "String value holding text inside quotes." },
      { code: "const a = 10; const b = 5;", explanation: "Number values that can be added, subtracted, multiplied, or divided." },
      { code: "const isOpen = true;", explanation: "Boolean value: either true or false (lowercase)." },
      { code: "console.log(a + b);", explanation: "Adds 10 and 5 first, then prints 15." }
    ],
    starterCode: "const a = 8;\nconst b = 4;\nconsole.log(a + b);\nconsole.log(a * b);\n",
    quiz: {
      question: "Which data type represents true or false in JavaScript?",
      options: ["number", "string", "boolean", "list"],
      correctIndex: 2,
      explanation: "Booleans hold only true or false values."
    }
  },
  {
    id: 'js-1',
    chapter: 'Chapter 1: Fundamentals',
    title: 'Variables & console.log',
    xp: 50,
    content: "Use const for values that do not change and let for values that can be reassigned later. Writing xp += 25 is a shorter way to write xp = xp + 25. You can also pass multiple items to console.log() separated by commas to print them on one line with spaces.",
    exampleCode: "const platform = \"CodeCraft\";\nlet xp = 50;\nxp += 25;\nconsole.log(platform, \"XP:\", xp);",
    exampleOutput: "CodeCraft XP: 75",
    lineByLine: [
      { code: "const platform = \"CodeCraft\";", explanation: "Constant variable (cannot be reassigned)." },
      { code: "let xp = 50;", explanation: "Reassignable variable starting at 50." },
      { code: "xp += 25;", explanation: "Shorthand for xp = xp + 25, making xp equal 75." },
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
    id: 'js-b3',
    chapter: 'Chapter 2: Logic & Loops',
    title: 'Making Decisions with if / else',
    xp: 55,
    content: "Programs make choices using if and else. Put the condition inside round brackets ( ) and the code to run inside curly braces { }. Common comparisons are === (equals value and type), !== (not equal), > (greater than), < (less than), >= (greater or equal), and <= (less or equal). Remember: a single = stores a value, while === compares two values.",
    exampleCode: "const score = 70;\nif (score >= 40) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Try again\");\n}",
    exampleOutput: "Pass",
    lineByLine: [
      { code: "const score = 70;", explanation: "Stores 70 in score." },
      { code: "if (score >= 40) {", explanation: "Checks if 70 is 40 or more (true here)." },
      { code: "  console.log(\"Pass\");", explanation: "Runs only when the if condition is true." },
      { code: "} else {", explanation: "Fallback block that runs when the if condition is false." },
      { code: "  console.log(\"Try again\");", explanation: "Runs only when score is below 40." }
    ],
    starterCode: "const age = 20;\nif (age >= 18) {\n  console.log(\"Adult\");\n} else {\n  console.log(\"Minor\");\n}\n",
    quiz: {
      question: "When does the code inside an else { ... } block run?",
      options: [
        "Only when the if condition is true",
        "Only when the if condition is false",
        "Before the if check runs",
        "It does not run in JavaScript"
      ],
      correctIndex: 1,
      explanation: "else acts as the backup branch when the if condition evaluates to false."
    }
  },
  {
    id: 'js-b4',
    chapter: 'Chapter 2: Logic & Loops',
    title: 'Repeating Tasks with while Loops',
    xp: 60,
    content: "A while loop keeps running the code inside { } as long as its condition stays true. Always update your counter inside the loop (like count += 1). If the condition stays true forever, the loop becomes an infinite loop and gets stuck.",
    exampleCode: "let count = 1;\nwhile (count <= 3) {\n  console.log(\"Step\", count);\n  count += 1;\n}",
    exampleOutput: "Step 1\nStep 2\nStep 3",
    lineByLine: [
      { code: "let count = 1;", explanation: "Uses let because count will change each time the loop repeats." },
      { code: "while (count <= 3) {", explanation: "Checks whether count is 3 or less before each round." },
      { code: "  console.log(\"Step\", count);", explanation: "Prints the current step number." },
      { code: "  count += 1;", explanation: "Increases count by 1 so the loop stops after Step 3." }
    ],
    starterCode: "let count = 1;\nwhile (count <= 3) {\n  console.log(\"Round\", count);\n  count += 1;\n}\n",
    quiz: {
      question: "What happens if you forget count += 1; inside while (count <= 3)?",
      options: [
        "It stops after 1 print",
        "It repeats forever (infinite loop)",
        "It automatically adds 1",
        "It skips straight to the end"
      ],
      correctIndex: 1,
      explanation: "If count stays 1, count <= 3 remains true and the loop keeps repeating."
    }
  },
  {
    id: 'js-2',
    chapter: 'Chapter 2: Logic & Loops',
    title: 'Conditions & Loops',
    xp: 65,
    content: "A for loop puts the start (let i = 1), stop check (i <= 4), and step (i++, which adds 1) on one neat line. Use === for strict equality (both value and type). The % symbol gives the remainder after division, so i % 2 === 0 means i is even. The ternary shortcut condition ? yesValue : noValue picks between two values on one line.",
    exampleCode: "for (let i = 1; i <= 4; i++) {\n  const label = i % 2 === 0 ? \"even\" : \"odd\";\n  console.log(i, label);\n}",
    exampleOutput: "1 odd\n2 even\n3 odd\n4 even",
    lineByLine: [
      { code: "for (let i = 1; i <= 4; i++) {", explanation: "Loops i through 1, 2, 3, and 4 (i++ adds 1 each round)." },
      { code: "const label = i % 2 === 0 ? \"even\" : \"odd\";", explanation: "Checks if dividing i by 2 leaves remainder 0; picks \"even\" if true, else \"odd\"." },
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
    id: 'js-b5',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Reusable Functions',
    xp: 60,
    content: "A function is a named block of code you write once and call whenever you need it. Put input names (parameters) inside ( ). Use return to send a result back out to the line that called the function.",
    exampleCode: "function add(a, b) {\n  return a + b;\n}\nconst sum = add(4, 6);\nconsole.log(sum);",
    exampleOutput: "10",
    lineByLine: [
      { code: "function add(a, b) {", explanation: "Defines a function named add accepting two inputs, a and b." },
      { code: "  return a + b;", explanation: "Adds the two inputs and sends the result back." },
      { code: "const sum = add(4, 6);", explanation: "Calls add with 4 and 6 and stores the returned 10 in sum." },
      { code: "console.log(sum);", explanation: "Prints 10." }
    ],
    starterCode: "function greet(name) {\n  return \"Hi, \" + name + \"!\";\n}\nconsole.log(greet(\"Coder\"));\n",
    quiz: {
      question: "Which keyword sends a calculated value back from a function?",
      options: ["send", "give", "return", "break"],
      correctIndex: 2,
      explanation: "return stops the function and passes back a value."
    }
  },
  {
    id: 'js-b6',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Arrays: Storing Lists of Values',
    xp: 65,
    content: "An array stores multiple items in order inside square brackets [ ], separated by commas. Counting (indexes) starts at 0, so the first item is index 0. Use .push() to add an item to the end and .length to see how many items the array holds.",
    exampleCode: "const fruits = [\"apple\", \"mango\"];\nfruits.push(\"banana\");\nconsole.log(fruits[0]);\nconsole.log(fruits.length);",
    exampleOutput: "apple\n3",
    lineByLine: [
      { code: "const fruits = [\"apple\", \"mango\"];", explanation: "Creates an array containing 2 strings." },
      { code: "fruits.push(\"banana\");", explanation: "Adds \"banana\" to the end of the array." },
      { code: "console.log(fruits[0]);", explanation: "Index 0 reads the first item (\"apple\")." },
      { code: "console.log(fruits.length);", explanation: "Prints 3 because there are now 3 items." }
    ],
    starterCode: "const colors = [\"red\", \"blue\"];\ncolors.push(\"green\");\nconsole.log(colors[0], colors.length);\n",
    quiz: {
      question: "Which index gets the first item in a JavaScript array?",
      options: ["-1", "0", "1", "2"],
      correctIndex: 1,
      explanation: "JavaScript arrays are zero-indexed, so the first element is at index 0."
    }
  },
  {
    id: 'js-b7',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Arrow Functions Basics',
    xp: 65,
    content: "An arrow function is a shorter way to write a function using => (called a fat arrow). When the function is just one expression—like n * 2—you can skip the curly braces { } and the return keyword, and JavaScript returns the result automatically.",
    exampleCode: "const double = (n) => n * 2;\nconsole.log(double(5));",
    exampleOutput: "10",
    lineByLine: [
      { code: "const double = (n) => n * 2;", explanation: "Takes input n and automatically returns n multiplied by 2." },
      { code: "console.log(double(5));", explanation: "Calls double with 5 and prints 10." }
    ],
    starterCode: "const addTen = (n) => n + 10;\nconsole.log(addTen(5));\n",
    quiz: {
      question: "Which symbol is used to write an arrow function in JavaScript?",
      options: ["->", "=>", "::", ":"],
      correctIndex: 1,
      explanation: "Arrow functions use => between the parameters and the function body."
    }
  },
  {
    id: 'js-3',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Arrow Functions, map() & filter()',
    xp: 75,
    content: "Once you know arrays and arrow functions, two built-in helpers save lots of loop code: map() runs your arrow function on every item and returns a new transformed array; filter() keeps only items whose test returns true. With a single parameter like n, parentheses around n are optional.",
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
    id: 'js-b8',
    chapter: 'Chapter 4: Objects & Destructuring',
    title: 'Creating & Reading Objects',
    xp: 70,
    content: "While an array stores a list by position number (0, 1, 2), an object groups related details by name using key: value pairs inside curly braces { }. Read a property using dot notation (like user.name) instead of guessing an index number.",
    exampleCode: "const user = { name: \"Alex\", level: 3 };\nconsole.log(user.name);\nconsole.log(user.level);",
    exampleOutput: "Alex\n3",
    lineByLine: [
      { code: "const user = { name: \"Alex\", level: 3 };", explanation: "Creates an object with two named properties: name and level." },
      { code: "console.log(user.name);", explanation: "Dot notation reads the name property (\"Alex\")." },
      { code: "console.log(user.level);", explanation: "Dot notation reads the level property (3)." }
    ],
    starterCode: "const book = { title: \"JS Guide\", pages: 120 };\nconsole.log(book.title, book.pages);\n",
    quiz: {
      question: "Which brackets wrap key-value properties to create an object?",
      options: ["( )", "[ ]", "{ }", "< >"],
      correctIndex: 2,
      explanation: "JavaScript objects store key: value properties inside curly braces { }."
    }
  },
  {
    id: 'js-4',
    chapter: 'Chapter 4: Objects & Destructuring',
    title: 'Objects & Destructuring',
    xp: 80,
    content: "Instead of writing user.name and user.level repeatedly, destructuring pulls named properties straight out of an object into standalone variables on one line using curly braces on the left side of =.",
    exampleCode: "const user = { name: \"Alex\", level: 3, streak: 5 };\nconst { name, level } = user;\nconsole.log(name + \" is level \" + level);",
    exampleOutput: "Alex is level 3",
    lineByLine: [
      { code: "const user = { name: \"Alex\", level: 3, streak: 5 };", explanation: "Creates an object with 3 properties." },
      { code: "const { name, level } = user;", explanation: "Extracts name and level into standalone variables." },
      { code: "console.log(name + \" is level \" + level);", explanation: "Joins text and variables using + to print Alex is level 3." }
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
    id: 'js-b9',
    chapter: 'Chapter 5: Async JavaScript',
    title: 'Why Async Exists (setTimeout)',
    xp: 75,
    content: "Some tasks—like fetching data from the internet or waiting on a timer—take time. Instead of freezing the whole page while waiting, JavaScript starts the slow task and moves right on to the next line. setTimeout(fn, ms) schedules a function to run after at least ms milliseconds (1000 ms = 1 second).",
    exampleCode: "console.log(\"Start\");\nsetTimeout(() => {\n  console.log(\"Later!\");\n}, 100);\nconsole.log(\"Next\");",
    exampleOutput: "Start\nNext\nLater!",
    lineByLine: [
      { code: "console.log(\"Start\");", explanation: "Runs immediately first." },
      { code: "setTimeout(() => { ... }, 100);", explanation: "Schedules the arrow function to run after at least 100 milliseconds." },
      { code: "console.log(\"Next\");", explanation: "Runs right away without waiting for the timer." }
    ],
    starterCode: "console.log(\"First\");\nsetTimeout(() => console.log(\"After timer\"), 100);\nconsole.log(\"Second\");\n",
    quiz: {
      question: "What does setTimeout(fn, 100) do?",
      options: [
        "Freezes the page for 100 ms",
        "Schedules the function after at least 100 ms while other code continues",
        "Repeats the function 100 times",
        "Deletes the function"
      ],
      correctIndex: 1,
      explanation: "setTimeout runs a callback after a delay without blocking the lines that follow."
    }
  },
  {
    id: 'js-5',
    chapter: 'Chapter 5: Async JavaScript',
    title: 'Promises & Async / Await',
    xp: 90,
    content: "A Promise represents a future result from a slow task (like an API request). Putting async before a function lets you use await inside it to pause that function until a Promise finishes—making delayed steps read cleanly from top to bottom.",
    exampleCode: "const wait = (ms) => new Promise(res => setTimeout(res, ms));\n\nasync function run() {\n  console.log(\"Loading...\");\n  await wait(100);\n  console.log(\"Done!\");\n}\nrun();",
    exampleOutput: "Loading...\nDone!",
    lineByLine: [
      { code: "const wait = (ms) => new Promise(res => setTimeout(res, ms));", explanation: "Returns a Promise that calls res (resolve) to mark itself finished after ms milliseconds." },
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
  },
  {
    id: 'js-project',
    chapter: 'Chapter 6: Guided Mini-Project',
    title: 'Mini-Project: Build an Interactive Task List',
    xp: 120,
    content: 'Combine arrays, arrow functions, objects, and DOM-style logic concepts to create a small task list application.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Create the tasks array', detail: 'Store task objects or strings.' },
      { title: 'Add a task', detail: 'Push a new task into the array.' },
      { title: 'Transform or filter tasks', detail: 'Use map or filter to update the view.' },
      { title: 'Find a task', detail: 'Use find or another array method.' },
      { title: 'Print the results', detail: 'Log or render the current task list.' }
    ],
    exampleCode: 'const tasks = [{ text: "Study JavaScript", done: false }];\ntasks.push({ text: "Build project", done: false });\ntasks.filter(task => !task.done).forEach(task => console.log(task.text));',
    exampleOutput: 'Study JavaScript\nBuild project',
    lineByLine: [
      { code: 'const tasks = [{ text:', explanation: 'Creates an array of task objects.' },
      { code: 'tasks.push(', explanation: 'Adds a new task to the array.' },
      { code: 'tasks.filter(task => !task.done)', explanation: 'Keeps tasks that are not completed.' }
    ],
    starterCode: 'const tasks = [];\n// Add tasks and print them below\n',
    quiz: {
      type: 'bugfix',
      drillType: 'fix-the-bug',
      code: 'const add = (a, b) => { a + b }',
      question: 'How should this arrow function return the sum?',
      acceptedAnswers: ['const add = (a, b) => a + b;', 'const add = (a, b) => { return a + b; };'],
      correctIndex: 0,
      options: ['const add = (a, b) => a + b;', 'const add = (a, b) => { a + b }', 'const add = (a, b): a + b;', 'const add(a, b) => a + b'],
      explanation: 'An expression-bodied arrow function implicitly returns a + b.'
    }
  }
];
