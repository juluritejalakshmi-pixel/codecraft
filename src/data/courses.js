export const COURSE_LESSONS = {
  python: [
    {
      id: 'py-1',
      chapter: 'Chapter 1: Basics',
      title: 'Hello, World & Output',
      xp: 50,
      content: "Python runs code from top to bottom. Use print() to display text or values. Text must be inside quotes.",
      exampleCode: "message = \"Hello, Python!\"\nyear = 2026\nprint(message)\nprint(\"Year:\", year)",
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
  ],

  c: [
    {
      id: 'c-1',
      chapter: 'Chapter 1: Basics',
      title: 'Structure of a C Program',
      xp: 60,
      content: "Every C program starts inside main(). Include <stdio.h> to use printf() for screen output.",
      exampleCode: "#include <stdio.h>\n\nint main() {\n    printf(\"Hello, C!\\n\");\n    return 0;\n}",
      lineByLine: [
        { code: "#include <stdio.h>", explanation: "Imports standard input/output functions like printf()." },
        { code: "int main() {", explanation: "Starting function where the program begins executing." },
        { code: "printf(\"Hello, C!\\n\");", explanation: "Prints text; \\n adds a new line." },
        { code: "return 0; }", explanation: "Returns 0 to tell the OS the program succeeded." }
      ],
      starterCode: "#include <stdio.h>\n\nint main() {\n    printf(\"Hello, C!\\n\");\n    return 0;\n}\n",
      quiz: {
        question: "Which header provides printf()?",
        options: ["<math.h>", "<stdio.h>", "<string.h>", "<stdlib.h>"],
        correctIndex: 1,
        explanation: "stdio.h stands for Standard Input Output."
      }
    },
    {
      id: 'c-2',
      chapter: 'Chapter 1: Basics',
      title: 'Data Types & Format Specifiers',
      xp: 65,
      content: "C requires you to declare variable types. Use %d for int, %.2f for float, %c for char, and %s for strings.",
      exampleCode: "#include <stdio.h>\n\nint main() {\n    int age = 18;\n    float gpa = 3.85;\n    char grade = 'A';\n    printf(\"Age: %d, GPA: %.2f, Grade: %c\\n\", age, gpa, grade);\n    return 0;\n}",
      lineByLine: [
        { code: "int age = 18;", explanation: "Stores a whole number integer." },
        { code: "float gpa = 3.85;", explanation: "Stores a decimal floating-point number." },
        { code: "char grade = 'A';", explanation: "Stores a single character inside single quotes." },
        { code: "printf(\"Age: %d...\", age, gpa, grade);", explanation: "Matches each placeholder with the variables in order." }
      ],
      starterCode: "#include <stdio.h>\n\nint main() {\n    int score = 95;\n    printf(\"Score: %d\\n\", score);\n    return 0;\n}\n",
      quiz: {
        question: "Which specifier prints an int in C?",
        options: ["%s", "%c", "%d", "%f"],
        correctIndex: 2,
        explanation: "%d formats signed decimal integers."
      }
    },
    {
      id: 'c-3',
      chapter: 'Chapter 2: Control Flow',
      title: 'If / Else & Loops',
      xp: 75,
      content: "Use if/else for decisions and for/while loops to repeat blocks of code efficiently.",
      exampleCode: "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 4; i++) {\n        if (i % 2 == 0) printf(\"%d even\\n\", i);\n        else printf(\"%d odd\\n\", i);\n    }\n    return 0;\n}",
      lineByLine: [
        { code: "for (int i = 1; i <= 4; i++) {", explanation: "Runs loop for i = 1, 2, 3, 4." },
        { code: "if (i % 2 == 0)", explanation: "True when remainder divided by 2 is 0." },
        { code: "else printf(\"%d odd\\n\", i);", explanation: "Runs for odd numbers." }
      ],
      starterCode: "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 3; i++) printf(\"%d\\n\", i);\n    return 0;\n}\n",
      quiz: {
        question: "What does i % 2 return?",
        options: ["Quotient", "Remainder", "Power", "Average"],
        correctIndex: 1,
        explanation: "The modulo operator % gives the remainder after division."
      }
    },
    {
      id: 'c-4',
      chapter: 'Chapter 3: Functions & Arrays',
      title: 'Functions & Arrays',
      xp: 80,
      content: "Arrays store multiple values of the same type side by side in memory. Functions keep your code organized and reusable.",
      exampleCode: "#include <stdio.h>\n\nint sumArray(int arr[], int n) {\n    int sum = 0;\n    for (int i = 0; i < n; i++) sum += arr[i];\n    return sum;\n}\n\nint main() {\n    int nums[3] = {10, 20, 30};\n    printf(\"Sum: %d\\n\", sumArray(nums, 3));\n    return 0;\n}",
      lineByLine: [
        { code: "int sumArray(int arr[], int n) {", explanation: "Declares a function taking an int array and its length." },
        { code: "for (int i = 0; i < n; i++) sum += arr[i];", explanation: "Adds each element arr[i] to sum." },
        { code: "int nums[3] = {10, 20, 30};", explanation: "Creates an array of 3 integers." },
        { code: "printf(\"Sum: %d\\n\", sumArray(nums, 3));", explanation: "Calls sumArray and prints 60." }
      ],
      starterCode: "#include <stdio.h>\n\nint main() {\n    int nums[3] = {5, 10, 15};\n    printf(\"%d\\n\", nums[0] + nums[2]);\n    return 0;\n}\n",
      quiz: {
        question: "What is the index of the last element in an array of size 3?",
        options: ["1", "2", "3", "4"],
        correctIndex: 1,
        explanation: "Indices are 0, 1, and 2."
      }
    },
    {
      id: 'c-5',
      chapter: 'Chapter 4: Memory & Structs',
      title: 'Pointers (& and *)',
      xp: 90,
      content: "A pointer stores the memory address of another variable. Use & to get an address and * to read the value at that address.",
      exampleCode: "#include <stdio.h>\n\nint main() {\n    int x = 42;\n    int *ptr = &x;\n    printf(\"Value: %d\\n\", x);\n    printf(\"Via pointer: %d\\n\", *ptr);\n    return 0;\n}",
      lineByLine: [
        { code: "int x = 42;", explanation: "Stores 42 in integer variable x." },
        { code: "int *ptr = &x;", explanation: "Creates pointer ptr holding the memory address of x." },
        { code: "printf(\"Via pointer: %d\\n\", *ptr);", explanation: "Dereferences ptr with * to read 42 from memory." }
      ],
      starterCode: "#include <stdio.h>\n\nint main() {\n    int x = 10;\n    int *p = &x;\n    printf(\"%d\\n\", *p);\n    return 0;\n}\n",
      quiz: {
        question: "Which operator gets a variable's memory address?",
        options: ["*", "&", "%", "#"],
        correctIndex: 1,
        explanation: "& is the address-of operator in C."
      }
    },
    {
      id: 'c-6',
      chapter: 'Chapter 4: Memory & Structs',
      title: 'Structures (struct)',
      xp: 85,
      content: "A struct groups different data types under one custom record name.",
      exampleCode: "#include <stdio.h>\n\nstruct Student {\n    char name[20];\n    int marks;\n};\n\nint main() {\n    struct Student s = {\"Ravi\", 92};\n    printf(\"%s: %d\\n\", s.name, s.marks);\n    return 0;\n}",
      lineByLine: [
        { code: "struct Student {", explanation: "Defines a new struct type named Student." },
        { code: "struct Student s = {\"Ravi\", 92};", explanation: "Creates and initializes a Student variable s." },
        { code: "printf(\"%s: %d\\n\", s.name, s.marks);", explanation: "Uses dot notation (s.name) to access fields." }
      ],
      starterCode: "#include <stdio.h>\nstruct Point { int x; int y; };\nint main() {\n    struct Point p = {3, 4};\n    printf(\"%d,%d\\n\", p.x, p.y);\n    return 0;\n}\n",
      quiz: {
        question: "Which operator accesses a struct field?",
        options: [".", "::", "=>", "#"],
        correctIndex: 0,
        explanation: "Dot notation (s.marks) accesses fields on a struct variable."
      }
    }
  ],

  cpp: [
    {
      id: 'cpp-1',
      chapter: 'Chapter 1: Basics',
      title: 'Output with cout & Variables',
      xp: 60,
      content: "C++ uses <iostream> and cout << for clean output without format specifiers.",
      exampleCode: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"CodeCraft\";\n    int level = 1;\n    cout << name << \" Level \" << level << endl;\n    return 0;\n}",
      lineByLine: [
        { code: "#include <iostream>", explanation: "Adds cout for console output." },
        { code: "#include <string>", explanation: "Allows using the string type." },
        { code: "using namespace std;", explanation: "Lets you write cout and string without std::." },
        { code: "cout << name << \" Level \" << level << endl;", explanation: "Chains multiple values into output and ends with a newline." }
      ],
      starterCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, C++!\" << endl;\n    return 0;\n}\n",
      quiz: {
        question: "Which operator sends data to cout?",
        options: [">>", "<<", "->", "::"],
        correctIndex: 1,
        explanation: "<< is the stream insertion operator."
      }
    },
    {
      id: 'cpp-2',
      chapter: 'Chapter 2: Control Flow',
      title: 'Conditions & Loops',
      xp: 70,
      content: "Combine if/else with for loops to process sequences of numbers.",
      exampleCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i % 2 == 0) cout << i << \" even\" << endl;\n    }\n    return 0;\n}",
      lineByLine: [
        { code: "for (int i = 1; i <= 5; i++) {", explanation: "Loops i from 1 to 5." },
        { code: "if (i % 2 == 0)", explanation: "True when i is divisible by 2." },
        { code: "cout << i << \" even\" << endl;", explanation: "Prints 2 even and 4 even." }
      ],
      starterCode: "#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 1; i <= 3; i++) cout << i << endl;\n    return 0;\n}\n",
      quiz: {
        question: "What does i % 2 == 0 test?",
        options: ["i is odd", "i is even", "i is zero", "i is positive"],
        correctIndex: 1,
        explanation: "Even numbers have remainder 0 when divided by 2."
      }
    },
    {
      id: 'cpp-3',
      chapter: 'Chapter 3: Functions & References',
      title: 'Functions & Pass by Reference',
      xp: 80,
      content: "Adding & to a parameter lets a function modify the original variable instead of a copy.",
      exampleCode: "#include <iostream>\nusing namespace std;\n\nvoid addBonus(int &xp) {\n    xp += 50;\n}\n\nint main() {\n    int score = 100;\n    addBonus(score);\n    cout << score << endl;\n    return 0;\n}",
      lineByLine: [
        { code: "void addBonus(int &xp) {", explanation: "& passes xp by reference so changes affect the ca
