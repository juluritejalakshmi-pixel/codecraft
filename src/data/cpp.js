export const cppLessons = [
  {
    id: 'cpp-1',
    chapter: 'Chapter 1: Basics',
    title: 'Output with cout & Variables',
    xp: 60,
    content: "C++ uses <iostream> and cout << for clean output without format specifiers.",
    exampleCode: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"CodeCraft\";\n    int level = 1;\n    cout << name << \" Level \" << level << endl;\n    return 0;\n}",
    exampleOutput: "CodeCraft Level 1",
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
    exampleOutput: "2 even\n4 even",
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
    exampleOutput: "150",
    lineByLine: [
      { code: "void addBonus(int &xp) {", explanation: "& passes xp by reference so changes affect the caller." },
      { code: "xp += 50;", explanation: "Adds 50 directly to the original variable." },
      { code: "addBonus(score);", explanation: "Modifies score from 100 to 150." }
    ],
    starterCode: "#include <iostream>\nusing namespace std;\nint square(int n) { return n * n; }\nint main() { cout << square(5) << endl; return 0; }\n",
    quiz: {
      question: "What does & do in a C++ parameter list?",
      options: ["Makes a copy", "Passes by reference", "Deletes it", "Multiplies it"],
      correctIndex: 1,
      explanation: "& binds directly to the caller's variable."
    }
  },
  {
    id: 'cpp-4',
    chapter: 'Chapter 4: STL',
    title: 'Vectors (Dynamic Arrays)',
    xp: 85,
    content: "std::vector is a resizable array from the C++ Standard Template Library (STL).",
    exampleCode: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {10, 20};\n    nums.push_back(30);\n    for (int n : nums) cout << n << \" \";\n    return 0;\n}",
    exampleOutput: "10 20 30 ",
    lineByLine: [
      { code: "#include <vector>", explanation: "Imports the vector container." },
      { code: "nums.push_back(30);", explanation: "Appends 30 to the end of the vector." },
      { code: "for (int n : nums) cout << n << \" \";", explanation: "Range-based loop prints each element." }
    ],
    starterCode: "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3};\n    cout << v.size() << endl;\n    return 0;\n}\n",
    quiz: {
      question: "Which method adds an item to the end of a vector?",
      options: ["append()", "add()", "push_back()", "insert_end()"],
      correctIndex: 2,
      explanation: "push_back() appends an element to a std::vector."
    }
  },
  {
    id: 'cpp-5',
    chapter: 'Chapter 5: OOP',
    title: 'Classes & Constructors',
    xp: 90,
    content: "C++ classes encapsulate private data and expose public methods and constructors.",
    exampleCode: "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Car {\npublic:\n    string brand;\n    Car(string b) : brand(b) {}\n    void honk() { cout << brand << \": Beep!\" << endl; }\n};\n\nint main() {\n    Car c(\"Toyota\");\n    c.honk();\n    return 0;\n}",
    exampleOutput: "Toyota: Beep!",
    lineByLine: [
      { code: "class Car { public:", explanation: "Defines Car with public members accessible from outside." },
      { code: "Car(string b) : brand(b) {}", explanation: "Constructor initializing brand." },
      { code: "Car c(\"Toyota\"); c.honk();", explanation: "Creates a Car object and calls its method." }
    ],
    starterCode: "#include <iostream>\nusing namespace std;\nclass Box { public: int size; };\nint main() { Box b{10}; cout << b.size; return 0; }\n",
    quiz: {
      question: "Which access specifier lets outside code call a method?",
      options: ["private", "public", "hidden", "local"],
      correctIndex: 1,
      explanation: "Members marked public are accessible outside the class."
    }
  }
];
