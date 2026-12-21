export const pythonLessons = [
  {
    id: 'py-1',
    chapter: 'Chapter 1: Basics',
    title: 'Hello, World & Output',
    xp: 50,
    content: "Python runs code from top to bottom. Use print() to display text or values. Text must be inside quotes.",
    exampleCode: "message = \"Hello, Python!\"\nyear = 2026\nprint(message)\nprint(\"Year:\", year)",
    exampleOutput: "Hello, Python!\nYear: 2026",
    lineByLine: [
      { code: "message = \"Hello, Python!\"", explanation: "Creates a string variable named message." },
      { code: "year = 2026", explanation: "Creates an integer variable named year." },
      { code: "print(message)", explanation: "Displays the text stored in message." },
      { code: "print(\"Year:\", year)", explanation: "Prints multiple values separated by a space." }
    ],
    starterCode: "message = \"Hello, Python!\"\nprint(message)\n",
    quiz: {
      question: "Which function prints output in Python?",
      options: ["echo()", "print()", "console.log()", "printf()"],
      correctIndex: 1,
      explanation: "print() is Python's built-in output function."
    }
  },
  {
    id: 'py-2',
    chapter: 'Chapter 1: Basics',
    title: 'Variables, Data Types & f-Strings',
    xp: 60,
    content: "Python automatically detects types: str (text), int (whole number), float (decimal), and bool (True/False). Use f-strings to embed variables inside {}.",
    exampleCode: "name = \"Alex\"\nage = 18\nheight = 5.9\nis_student = True\nprint(f\"{name} is {age}, height {height}, student: {is_student}\")",
    exampleOutput: "Alex is 18, height 5.9, student: True",
    lineByLine: [
      { code: "name = \"Alex\"", explanation: "String (str) variable holding text." },
      { code: "age = 18", explanation: "Integer (int) variable holding a whole number." },
      { code: "height = 5.9", explanation: "Float variable holding a decimal number." },
      { code: "is_student = True", explanation: "Boolean (bool) variable: True or False." },
      { code: "print(f\"...\")", explanation: "f-string inserts each variable inside {} directly into the text." }
    ],
    starterCode: "name = \"Alex\"\nage = 18\nprint(f\"{name} is {age} years old\")\n",
    quiz: {
      question: "What data type is 5.9 in Python?",
      options: ["int", "str", "float", "bool"],
      correctIndex: 2,
      explanation: "Numbers with decimal points are floats."
    }
  },
  {
    id: 'py-3',
    chapter: 'Chapter 2: Logic & Conditions',
    title: 'Operators & if / elif / else',
    xp: 65,
    content: "Use if, elif, and else to make decisions. Python uses indentation (spaces) to group lines inside each branch.",
    exampleCode: "score = 82\nif score >= 90:\n    print(\"Grade: A\")\nelif score >= 75:\n    print(\"Grade: B\")\nelse:\n    print(\"Grade: C\")",
    exampleOutput: "Grade: B",
    lineByLine: [
      { code: "score = 82", explanation: "Stores the number 82 in score." },
      { code: "if score >= 90:", explanation: "Checks if score is 90 or higher (False here)." },
      { code: "    print(\"Grade: A\")", explanation: "Runs only if the if condition is True." },
      { code: "elif score >= 75:", explanation: "Runs if the first check failed; 82 >= 75 is True." },
      { code: "    print(\"Grade: B\")", explanation: "Prints Grade: B because elif matched." },
      { code: "else:", explanation: "Fallback branch when none of the above match." }
    ],
    starterCode: "score = 82\nif score >= 75:\n    print(\"Passed!\")\nelse:\n    print(\"Try again\")\n",
    quiz: {
      question: "Which keyword handles an extra condition after if?",
      options: ["elseif", "elif", "else if", "switch"],
      correctIndex: 1,
      explanation: "Python uses elif for additional conditional branches."
    }
  },
  {
    id: 'py-4',
    chapter: 'Chapter 3: Loops',
    title: 'For Loops & While Loops',
    xp: 75,
    content: "Use for loops when you know how many times to repeat, and while loops to keep repeating as long as a condition stays True.",
    exampleCode: "for i in range(1, 4):\n    print(\"For:\", i)\n\ncount = 1\nwhile count <= 3:\n    print(\"While:\", count)\n    count += 1",
    exampleOutput: "For: 1\nFor: 2\nFor: 3\nWhile: 1\nWhile: 2\nWhile: 3",
    lineByLine: [
      { code: "for i in range(1, 4):", explanation: "Loops i through 1, 2, and 3 (stops before 4)." },
      { code: "    print(\"For:\", i)", explanation: "Prints the current loop number." },
      { code: "count = 1", explanation: "Initializes the counter for the while loop." },
      { code: "while count <= 3:", explanation: "Repeats while count is 3 or less." },
      { code: "    count += 1", explanation: "Adds 1 to count so the loop eventually stops." }
    ],
    starterCode: "for i in range(1, 6):\n    print(\"Step\", i)\n",
    quiz: {
      question: "What numbers does range(1, 4) produce?",
      options: ["1, 2, 3, 4", "0, 1, 2, 3", "1, 2, 3", "2, 3, 4"],
      correctIndex: 2,
      explanation: "range(start, stop) stops right before the stop value."
    }
  },
  {
    id: 'py-5',
    chapter: 'Chapter 4: Data Structures',
    title: 'Lists & Dictionaries',
    xp: 80,
    content: "Lists store ordered items inside []. Dictionaries store key-value pairs inside {}.",
    exampleCode: "skills = [\"HTML\", \"CSS\", \"Python\"]\nskills.append(\"JS\")\nuser = {\"name\": \"Alex\", \"xp\": 150}\nprint(skills[0], skills[-1])\nprint(user[\"name\"], user[\"xp\"])",
    exampleOutput: "HTML JS\nAlex 150",
    lineByLine: [
      { code: "skills = [\"HTML\", \"CSS\", \"Python\"]", explanation: "Creates a list with 3 strings." },
      { code: "skills.append(\"JS\")", explanation: "Adds JS to the end of the list." },
      { code: "user = {\"name\": \"Alex\", \"xp\": 150}", explanation: "Creates a dictionary mapping keys to values." },
      { code: "print(skills[0], skills[-1])", explanation: "Prints first item (HTML) and last item (JS)." }
    ],
    starterCode: "skills = [\"Python\", \"JS\"]\nskills.append(\"SQL\")\nprint(skills)\n",
    quiz: {
      question: "Which index gets the first item of a Python list?",
      options: ["-1", "0", "1", "first"],
      correctIndex: 1,
      explanation: "Python lists are zero-indexed, so the first element is at index 0."
    }
  },
  {
    id: 'py-6',
    chapter: 'Chapter 5: Functions & Errors',
    title: 'Functions (def) & return',
    xp: 80,
    content: "Functions let you reuse a block of logic. Use def to create a function and return to send a result back.",
    exampleCode: "def add(a, b):\n    return a + b\n\nresult = add(10, 25)\nprint(\"Result:\", result)",
    exampleOutput: "Result: 35",
    lineByLine: [
      { code: "def add(a, b):", explanation: "Defines a function named add accepting two parameters." },
      { code: "    return a + b", explanation: "Calculates a + b and sends the value back." },
      { code: "result = add(10, 25)", explanation: "Calls add with 10 and 25 and saves 35 in result." },
      { code: "print(\"Result:\", result)", explanation: "Prints Result: 35." }
    ],
    starterCode: "def greet(name):\n    return f\"Hi, {name}!\"\n\nprint(greet(\"Coder\"))\n",
    quiz: {
      question: "Which keyword sends a value back from a function?",
      options: ["send", "output", "return", "exit"],
      correctIndex: 2,
      explanation: "return exits the function and passes back a value."
    }
  },
  {
    id: 'py-7',
    chapter: 'Chapter 6: OOP',
    title: 'Classes & Objects',
    xp: 90,
    content: "A class is a blueprint for creating objects that bundle data (attributes) and behavior (methods) together.",
    exampleCode: "class Player:\n    def __init__(self, name, xp):\n        self.name = name\n        self.xp = xp\n    def show(self):\n        print(f\"{self.name}: {self.xp} XP\")\n\np = Player(\"Alex\", 100)\np.show()",
    exampleOutput: "Alex: 100 XP",
    lineByLine: [
      { code: "class Player:", explanation: "Defines a new class blueprint named Player." },
      { code: "def __init__(self, name, xp):", explanation: "Constructor method that runs automatically when creating an object." },
      { code: "self.name = name", explanation: "Saves name on this specific Player object." },
      { code: "p = Player(\"Alex\", 100)", explanation: "Creates a Player object stored in p." },
      { code: "p.show()", explanation: "Calls the show method on p." }
    ],
    starterCode: "class Player:\n    def __init__(self, name):\n        self.name = name\np = Player(\"Coder\")\nprint(p.name)\n",
    quiz: {
      question: "What is the constructor method named in Python?",
      options: ["constructor", "__init__", "main", "new"],
      correctIndex: 1,
      explanation: "__init__ initializes every new instance of a class."
    }
  },
  {
    id: 'py-8',
    chapter: 'Chapter 7: Error Handling',
    title: 'Try / Except Safety',
    xp: 85,
    content: "Wrap risky code inside try and handle errors cleanly inside except so your program does not crash.",
    exampleCode: "try:\n    result = 10 / 0\n    print(result)\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")",
    exampleOutput: "Cannot divide by zero!",
    lineByLine: [
      { code: "try:", explanation: "Starts a block of code Python will watch for errors." },
      { code: "result = 10 / 0", explanation: "Triggers a ZeroDivisionError." },
      { code: "except ZeroDivisionError:", explanation: "Catches the division-by-zero error." },
      { code: "print(\"Cannot divide by zero!\")", explanation: "Runs safely instead of crashing." }
    ],
    starterCode: "try:\n    print(10 / 2)\nexcept ZeroDivisionError:\n    print(\"Error\")\n",
    quiz: {
      question: "Which block catches an error raised in try?",
      options: ["catch", "except", "handle", "error"],
      correctIndex: 1,
      explanation: "Python uses try / except for exception handling."
    }
  }
];
