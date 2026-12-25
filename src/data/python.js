export const pythonLessons = [
  {
    id: 'py-1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is Coding & Your First Output',
    xp: 40,
    content: "A program is just a list of instructions that Python reads from top to bottom, one line at a time. Nothing appears on screen unless you ask Python to show it. You use the print() command to display words in the output box. Always wrap plain text inside double quotes so Python knows it is a message and not a command.",
    exampleCode: 'print("Hello, world!")',
    exampleOutput: 'Hello, world!',
    lineByLine: [
      { code: 'print(...)', explanation: 'The built-in Python command that displays something on screen.' },
      { code: '"Hello, world!"', explanation: 'Text wrapped inside double quotes is called a string.' }
    ],
    starterCode: 'print("Hello, CodeCraft!")\n',
    quiz: {
      question: 'Which command displays text on the screen in Python?',
      options: ['show()', 'print()', 'write()', 'say()'],
      correctIndex: 1,
      explanation: 'print() is Python\'s built-in command for showing output.'
    }
  },
  {
    id: 'py-2',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Comments & Multiple Lines',
    xp: 45,
    content: "You can put more than one print() line in a program, and Python runs them in order from top to bottom. You can also write notes for yourself inside your code called comments. Any line starting with the # symbol is completely ignored by Python.",
    exampleCode: '# This line is a comment\nprint("Line 1")\nprint("Line 2")',
    exampleOutput: 'Line 1\nLine 2',
    lineByLine: [
      { code: '# This line is a comment', explanation: 'Python ignores lines starting with #. Use them for helpful notes.' },
      { code: 'print("Line 1")', explanation: 'Runs first and prints Line 1.' },
      { code: 'print("Line 2")', explanation: 'Runs second on a new line below Line 1.' }
    ],
    starterCode: '# Write your own greeting below\nprint("First line")\nprint("Second line")\n',
    quiz: {
      question: 'Which symbol starts a comment in Python?',
      options: ['//', '<!--', '#', '--'],
      correctIndex: 2,
      explanation: 'Python treats everything after # on that line as a comment.'
    }
  },
  {
    id: 'py-3',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'Variables: Labeled Storage Boxes',
    xp: 50,
    content: "A variable is like a labeled box that stores a piece of information so you can use it again later. The = sign means store the value on the right inside the name on the left. Variable names cannot have spaces (use an underscore _ like first_name). When printing a variable, do NOT put quotes around its name—quotes make Python print the word literally instead of what is inside the box.",
    exampleCode: 'name = "Maya"\nprint(name)\nprint("name")',
    exampleOutput: 'Maya\nname',
    lineByLine: [
      { code: 'name = "Maya"', explanation: 'Creates a box labeled name and stores "Maya" inside it.' },
      { code: 'print(name)', explanation: 'No quotes: prints the value inside the box (Maya).' },
      { code: 'print("name")', explanation: 'With quotes: prints the literal word name.' }
    ],
    starterCode: 'name = "Maya"\nprint(name)\n',
    quiz: {
      question: 'What does print("age") display if age = 18?',
      options: ['18', 'age', 'age = 18', 'An error'],
      correctIndex: 1,
      explanation: 'Quotes tell Python to print the literal word age instead of looking inside the variable.'
    }
  },
  {
    id: 'py-4',
    chapter: 'Chapter 2: Data Types & Math',
    title: 'Data Types: Text, Numbers & Booleans',
    xp: 55,
    content: "Python handles different kinds of data automatically. The four main beginner types are: str (text in quotes), int (whole numbers with no decimals), float (numbers with a decimal point), and bool (True or False with capital T and F). Keeping track of types matters because numbers can be added like math, while text cannot.",
    exampleCode: 'city = "Delhi"\nage = 16\nprice = 9.5\nis_open = True\nprint(city, age, price, is_open)',
    exampleOutput: 'Delhi 16 9.5 True',
    lineByLine: [
      { code: 'city = "Delhi"', explanation: 'str (string): text wrapped in quotes.' },
      { code: 'age = 16', explanation: 'int (integer): a whole number without a decimal point.' },
      { code: 'price = 9.5', explanation: 'float: a number with a decimal point.' },
      { code: 'is_open = True', explanation: 'bool (boolean): either True or False (always capitalized).' },
      { code: 'print(city, age, price, is_open)', explanation: 'Separating items with commas prints them on one line with spaces.' }
    ],
    starterCode: 'city = "Delhi"\nage = 16\nprice = 9.5\nprint(city, age, price)\n',
    quiz: {
      question: 'What data type is 9.5 in Python?',
      options: ['int', 'str', 'float', 'bool'],
      correctIndex: 2,
      explanation: 'Any number with a decimal point is a float in Python.'
    }
  },
  {
    id: 'py-5',
    chapter: 'Chapter 2: Data Types & Math',
    title: 'Simple Math & f-Strings',
    xp: 60,
    content: "You can do everyday math in Python using + (add), - (subtract), * (multiply), and / (divide). When you want to combine words and variable values inside one clean sentence, put the letter f right before the opening quote and place variable names inside curly braces {}. This is called an f-string.",
    exampleCode: 'a = 10\nb = 5\ntotal = a + b\nprint(f"Total: {total}")',
    exampleOutput: 'Total: 15',
    lineByLine: [
      { code: 'a = 10', explanation: 'Stores the whole number 10 in a.' },
      { code: 'b = 5', explanation: 'Stores the whole number 5 in b.' },
      { code: 'total = a + b', explanation: 'Adds a and b (15) and saves the result in total.' },
      { code: 'print(f"Total: {total}")', explanation: 'The f lets Python replace {total} with 15 inside the sentence.' }
    ],
    starterCode: 'a = 10\nb = 5\ntotal = a + b\nprint(f"Sum is {total}")\n',
    quiz: {
      question: 'What does putting f before a quoted string like f"Hi {name}" do?',
      options: ['Skips the line like a comment', 'Inserts variable values inside {}', 'Multiplies numbers', 'Turns text into a whole number'],
      correctIndex: 1,
      explanation: 'An f-string replaces each {variable} placeholder with its stored value.'
    }
  },
  {
    id: 'py-6',
    chapter: 'Chapter 3: Making Decisions',
    title: 'Comparisons & if / else',
    xp: 65,
    content: "Programs often need to check a condition and pick one path. You compare values with == (equals), != (not equal), > (greater than), < (less than), >= (greater or equal), and <= (less or equal). Notice that a single = stores a value, while == checks if two values match. End the if and else lines with a colon :, and put 4 spaces (indentation) before the lines that belong inside them.",
    exampleCode: 'age = 20\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
    exampleOutput: 'Adult',
    lineByLine: [
      { code: 'age = 20', explanation: 'Saves 20 inside age.' },
      { code: 'if age >= 18:', explanation: 'Asks if age is 18 or more (True here). Ends with a colon.' },
      { code: '    print("Adult")', explanation: 'Indented 4 spaces so it runs only when the if check is True.' },
      { code: 'else:', explanation: 'Handles everything when the if check is False.' },
      { code: '    print("Minor")', explanation: 'Runs only when age is less than 18.' }
    ],
    starterCode: 'age = 20\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")\n',
    quiz: {
      question: 'Which symbol checks whether two values are equal in Python?',
      options: ['=', '==', '=>', ':'],
      correctIndex: 1,
      explanation: 'Use == to compare values; a single = assigns a value to a variable.'
    }
  },
  {
    id: 'py-7',
    chapter: 'Chapter 3: Making Decisions',
    title: 'Multiple Choices with elif',
    xp: 65,
    content: "When you have more than two possible choices, use elif (short for else if) between if and else. Python checks each condition from top to bottom, runs ONLY the first block that is True, and skips the rest.",
    exampleCode: 'score = 80\nif score >= 90:\n    print("Grade A")\nelif score >= 75:\n    print("Grade B")\nelse:\n    print("Grade C")',
    exampleOutput: 'Grade B',
    lineByLine: [
      { code: 'score = 80', explanation: 'Stores 80 in score.' },
      { code: 'if score >= 90:', explanation: '80 >= 90 is False, so Python skips Grade A.' },
      { code: 'elif score >= 75:', explanation: '80 >= 75 is True, so Python enters this branch.' },
      { code: '    print("Grade B")', explanation: 'Prints Grade B and skips the remaining else branch.' },
      { code: 'else:', explanation: 'Runs only if none of the checks above were True.' }
    ],
    starterCode: 'score = 80\nif score >= 90:\n    print("Grade A")\nelif score >= 75:\n    print("Grade B")\nelse:\n    print("Grade C")\n',
    quiz: {
      question: 'Which keyword adds another condition between if and else in Python?',
      options: ['elseif', 'else if', 'elif', 'next'],
      correctIndex: 2,
      explanation: 'Python uses elif as the shorthand for else if.'
    }
  },
  {
    id: 'py-8',
    chapter: 'Chapter 4: Repeating Work',
    title: 'For Loops: Repeating a Set Number of Times',
    xp: 70,
    content: "Instead of copying and pasting print() ten times, you can use a for loop to repeat a block of code automatically. range(1, 4) creates the numbers 1, 2, and 3—it always stops right BEFORE the second number. Just like if statements, end the for line with : and indent the code inside by 4 spaces.",
    exampleCode: 'for i in range(1, 4):\n    print("Count:", i)',
    exampleOutput: 'Count: 1\nCount: 2\nCount: 3',
    lineByLine: [
      { code: 'for i in range(1, 4):', explanation: 'Repeats the indented lines with i set to 1, then 2, then 3.' },
      { code: '    print("Count:", i)', explanation: 'Runs once for each number produced by range(1, 4).' }
    ],
    starterCode: 'for i in range(1, 6):\n    print("Count:", i)\n',
    quiz: {
      question: 'What numbers does range(1, 4) produce?',
      options: ['1, 2, 3, 4', '0, 1, 2, 3', '1, 2, 3', '2, 3, 4'],
      correctIndex: 2,
      explanation: 'range(start, stop) starts at start and stops right before stop.'
    }
  },
  {
    id: 'py-9',
    chapter: 'Chapter 4: Repeating Work',
    title: 'While Loops: Repeating While True',
    xp: 75,
    content: "A while loop keeps repeating as long as its condition stays True. Always update your counter variable inside the loop (for example, count = count + 1). If the condition never turns False, your loop will get stuck repeating forever (an infinite loop).",
    exampleCode: 'count = 1\nwhile count <= 3:\n    print("Step", count)\n    count = count + 1',
    exampleOutput: 'Step 1\nStep 2\nStep 3',
    lineByLine: [
      { code: 'count = 1', explanation: 'Starts the counter at 1 before the loop begins.' },
      { code: 'while count <= 3:', explanation: 'Checks if count is 3 or smaller before every repeat.' },
      { code: '    print("Step", count)', explanation: 'Displays the current step number.' },
      { code: '    count = count + 1', explanation: 'Increases count by 1 so the loop stops after Step 3.' }
    ],
    starterCode: 'count = 1\nwhile count <= 3:\n    print("Step", count)\n    count = count + 1\n',
    quiz: {
      question: 'What happens if you forget to increase count inside while count <= 3:?',
      options: ['It stops after 1 run', 'It repeats forever', 'It prints 3 automatically', 'It deletes count'],
      correctIndex: 1,
      explanation: 'If count stays 1, count <= 3 stays True forever and causes an infinite loop.'
    }
  },
  {
    id: 'py-10',
    chapter: 'Chapter 5: Groups & Reusable Code',
    title: 'Lists: Storing Multiple Items',
    xp: 80,
    content: "A list keeps multiple values in order inside square brackets [ ], separated by commas. Computers start counting positions (called indexes) at 0, not 1—so the first item is index 0. Use .append() to add a new item to the end and len() to count how many items are in the list.",
    exampleCode: 'fruits = ["apple", "mango"]\nfruits.append("banana")\nprint(fruits[0])\nprint(len(fruits))',
    exampleOutput: 'apple\n3',
    lineByLine: [
      { code: 'fruits = ["apple", "mango"]', explanation: 'Creates a list containing 2 strings.' },
      { code: 'fruits.append("banana")', explanation: 'Adds "banana" to the end of the list.' },
      { code: 'print(fruits[0])', explanation: 'Index 0 grabs the first item ("apple").' },
      { code: 'print(len(fruits))', explanation: 'len() returns 3 because there are now 3 items.' }
    ],
    starterCode: 'fruits = ["apple", "mango"]\nfruits.append("orange")\nprint(fruits[0])\nprint(fruits)\n',
    quiz: {
      question: 'Which index gets the very first item in a Python list?',
      options: ['-1', '0', '1', '2'],
      correctIndex: 1,
      explanation: 'Python lists are zero-indexed, so counting starts at 0.'
    }
  },
  {
    id: 'py-11',
    chapter: 'Chapter 5: Groups & Reusable Code',
    title: 'Dictionaries: Key-Value Pairs',
    xp: 80,
    content: "Unlike a list that uses position numbers (0, 1, 2), a dictionary uses labels (called keys) to store values inside curly braces { }. Each pair is written as key: value. This makes it easy to describe one thing—like a student profile with a name and XP.",
    exampleCode: 'student = {"name": "Asha", "xp": 120}\nprint(student["name"])\nprint(student["xp"])',
    exampleOutput: 'Asha\n120',
    lineByLine: [
      { code: 'student = {"name": "Asha", "xp": 120}', explanation: 'Creates a dictionary with two keys: "name" and "xp".' },
      { code: 'print(student["name"])', explanation: 'Looks up the value saved under the key "name".' },
      { code: 'print(student["xp"])', explanation: 'Looks up the value saved under the key "xp".' }
    ],
    starterCode: 'student = {"name": "Asha", "xp": 120}\nprint(student["name"])\n',
    quiz: {
      question: 'Which brackets create a dictionary in Python?',
      options: ['( )', '[ ]', '{ }', '< >'],
      correctIndex: 2,
      explanation: 'Dictionaries wrap key: value pairs inside curly braces { }.'
    }
  },
  {
    id: 'py-12',
    chapter: 'Chapter 5: Groups & Reusable Code',
    title: 'Functions: Reusable Code (def & return)',
    xp: 85,
    content: "A function is a named recipe you write once and call whenever you need it. Start with def, give it a name, put input names (parameters) inside parentheses, and end with a colon. Use return to hand an answer back to the line that called the function.",
    exampleCode: 'def add(a, b):\n    return a + b\n\nanswer = add(3, 4)\nprint(answer)',
    exampleOutput: '7',
    lineByLine: [
      { code: 'def add(a, b):', explanation: 'Defines a reusable function named add taking two inputs.' },
      { code: '    return a + b', explanation: 'Computes a + b and sends the result back out.' },
      { code: 'answer = add(3, 4)', explanation: 'Calls add with 3 and 4; stores the returned 7 in answer.' },
      { code: 'print(answer)', explanation: 'Displays 7.' }
    ],
    starterCode: 'def greet(name):\n    return f"Hi, {name}!"\n\nprint(greet("Coder"))\n',
    quiz: {
      question: 'Which keyword sends a calculated result back from a function?',
      options: ['send', 'give', 'return', 'stop'],
      correctIndex: 2,
      explanation: 'return ends the function and passes a value back to the caller.'
    }
  },
  {
    id: 'py-13',
    chapter: 'Chapter 6: Next Steps',
    title: 'Classes & Objects (Blueprints)',
    xp: 90,
    content: "A class is a blueprint for creating objects that keep related data and actions together. For example, a Player class can store a player's name and XP, plus a show() method to display them. The __init__ method runs automatically every time you create a new object from the class.",
    exampleCode: 'class Player:\n    def __init__(self, name, xp):\n        self.name = name\n        self.xp = xp\n    def show(self):\n        print(f"{self.name}: {self.xp} XP")\n\np = Player("Alex", 100)\np.show()',
    exampleOutput: 'Alex: 100 XP',
    lineByLine: [
      { code: 'class Player:', explanation: 'Defines the Player blueprint.' },
      { code: 'def __init__(self, name, xp):', explanation: 'Runs automatically when creating a new Player object.' },
      { code: 'self.name = name', explanation: 'Saves name on this specific player.' },
      { code: 'p = Player("Alex", 100)', explanation: 'Builds one Player object and saves it in p.' },
      { code: 'p.show()', explanation: 'Runs the show method belonging to p.' }
    ],
    starterCode: 'class Player:\n    def __init__(self, name):\n        self.name = name\n\np = Player("Coder")\nprint(p.name)\n',
    quiz: {
      question: 'What is the setup method called inside a Python class?',
      options: ['constructor', '__init__', 'start', 'new'],
      correctIndex: 1,
      explanation: '__init__ initializes every new object created from a class.'
    }
  },
  {
    id: 'py-14',
    chapter: 'Chapter 6: Next Steps',
    title: 'Handling Errors with try / except',
    xp: 85,
    content: "Some mistakes—like dividing a number by zero—normally crash a program right away. Put risky lines inside a try block, and write a backup plan inside an except block so your program stays calm and shows a friendly message instead of stopping with an error.",
    exampleCode: 'try:\n    result = 10 / 0\n    print(result)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")',
    exampleOutput: 'Cannot divide by zero!',
    lineByLine: [
      { code: 'try:', explanation: 'Tells Python to watch the indented lines for errors.' },
      { code: '    result = 10 / 0', explanation: 'Dividing by zero triggers a ZeroDivisionError.' },
      { code: 'except ZeroDivisionError:', explanation: 'Catches that error before it crashes the program.' },
      { code: '    print("Cannot divide by zero!")', explanation: 'Shows a safe message instead.' }
    ],
    starterCode: 'try:\n    print(10 / 2)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")\n',
    quiz: {
      question: 'Which block catches an error raised inside try?',
      options: ['catch', 'except', 'handle', 'fix'],
      correctIndex: 1,
      explanation: 'Python handles runtime errors with try / except.'
    }
  },
  {
    id: 'py-project',
    chapter: 'Chapter 7: Guided Mini-Project',
    title: 'Mini-Project: Build a CLI Calculator',
    xp: 120,
    content: 'Combine variables, conditions, and functions to build a small calculator that accepts two numbers and an operator.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Choose the values', detail: 'Store two numbers in variables.' },
      { title: 'Choose an operator', detail: 'Use a string for +, -, *, or /.' },
      { title: 'Calculate the result', detail: 'Create an if / elif block or a reusable function.' },
      { title: 'Handle divide by zero', detail: 'Print a friendly message instead of crashing.' },
      { title: 'Print the answer', detail: 'Show a clear result label.' }
    ],
    exampleCode: 'def calculate(a, b, op):\n    if op == "+": return a + b\n    if op == "-": return a - b\n    if op == "*": return a * b\n    if op == "/":\n        if b == 0: return "Cannot divide by zero"\n        return a / b\n\nprint(calculate(12, 3, "/"))',
    exampleOutput: '4.0',
    lineByLine: [
      { code: 'def calculate(a, b, op):', explanation: 'Defines the reusable calculator function.' },
      { code: 'if op == "+":', explanation: 'Checks whether the selected operation is addition.' },
      { code: 'if b == 0:', explanation: 'Prevents division by zero.' },
      { code: 'print(calculate(12, 3, "/"))', explanation: 'Calls the calculator and displays 4.0.' }
    ],
    starterCode: 'def calculate(a, b, op):\n    # Add your calculator logic here\n    pass\n\nprint(calculate(12, 3, "/"))\n',
    quiz: {
      type: 'prediction',
      drillType: 'prediction',
      code: 'print(8 + 2 * 3)',
      question: 'What will this code print?',
      acceptedAnswers: ['14'],
      correctIndex: 0,
      options: ['14', '30', '10', '16'],
      explanation: 'Python performs multiplication before addition: 2 * 3 is 6, then 8 + 6 is 14.'
    }
  }
];
