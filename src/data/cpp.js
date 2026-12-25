export const cppLessons = [
  {
    id: 'cpp-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is C++, Comments & Your First Output',
    xp: 40,
    content:
      'C++ is a fast language built on C, used in game engines, ' +
      'apps, and systems software. Like C, C++ compiles your ' +
      'code before running it. Every statement ends with a ' +
      'semicolon ; so the compiler knows where one line ends. ' +
      'Use // for single-line comments or /* ... */ for ' +
      'multi-line notes - the compiler ignores them.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    // Single-line comment\n' +
      '    /* Multi-line\n' +
      '       comment */\n' +
      '    cout << "Welcome to C++!" << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Welcome to C++!',
    lineByLine: [
      {
        code: '#include <iostream>',
        explanation: 'Loads input/output tools so you can use cout.'
      },
      {
        code: 'using namespace std;',
        explanation: 'Lets you write cout and endl without typing std::.'
      },
      {
        code: 'int main() { ... }',
        explanation: 'Every C++ program starts running inside main().'
      },
      {
        code: '// Single-line comment',
        explanation: 'Ignored note until the end of that line.'
      },
      {
        code: 'cout << "Welcome to C++!" << endl;',
        explanation: 'Prints the text and moves to a new line (endl).'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    // Change the greeting below\n' +
      '    cout << "Hello, CodeCraft!" << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which symbol ends most statements in C++?',
      options: [':', ';', '.', ','],
      correctIndex: 1,
      explanation: 'C++ uses a semicolon (;) to end each statement.'
    }
  },
  {
    id: 'cpp-1',
    chapter: 'Chapter 1: Basics',
    title: 'Output with cout & Variables',
    xp: 60,
    content:
      'A variable is a labeled box that stores a value. C++ uses ' +
      '<iostream> and cout << for clean output without format ' +
      'specifiers like %d. Include <string> to store words in ' +
      'string variables (double quotes) and use int for whole ' +
      'numbers. Chain multiple values onto one line with <<.',
    exampleCode:
      '#include <iostream>\n' +
      '#include <string>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    string name = "CodeCraft";\n' +
      '    int level = 1;\n' +
      '    cout << name << " Level " << level << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'CodeCraft Level 1',
    lineByLine: [
      {
        code: '#include <iostream>',
        explanation: 'Adds cout for console output.'
      },
      {
        code: '#include <string>',
        explanation: 'Allows using the string type.'
      },
      {
        code: 'using namespace std;',
        explanation: 'Lets you write cout and string without std::.'
      },
      {
        code: 'string name = "CodeCraft";',
        explanation: 'Creates a text variable named name.'
      },
      {
        code: 'int level = 1;',
        explanation: 'Creates a whole-number variable named level.'
      },
      {
        code: 'cout << name << " Level " << level << endl;',
        explanation: 'Chains multiple values into output with a newline.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    cout << "Hello, C++!" << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which operator sends data to cout?',
      options: ['>>', '<<', '->', '::'],
      correctIndex: 1,
      explanation: '<< is the stream insertion operator.'
    }
  },
  {
    id: 'cpp-b2',
    chapter: 'Chapter 1: Basics',
    title: 'Data Types & Simple Math',
    xp: 50,
    content:
      'C++ asks you to declare each variable type: int for ' +
      'whole numbers, double for decimals, char for one letter ' +
      'in single quotes, and bool for true/false. Do basic math ' +
      'with +, -, *, and / (dividing two ints drops decimals). ' +
      'By default, cout prints true as 1 and false as 0.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int a = 10;\n' +
      '    int b = 5;\n' +
      '    double price = 9.5;\n' +
      '    char grade = \'A\';\n' +
      '    bool isOpen = true;\n' +
      '    cout << a + b << endl;\n' +
      '    cout << price << " " << grade << " " ' +
      '<< isOpen << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '15\n9.5 A 1',
    lineByLine: [
      {
        code: 'int a = 10; int b = 5;',
        explanation: 'Two whole-number variables ready for math.'
      },
      {
        code: 'double price = 9.5;',
        explanation: 'Stores a decimal number with double.'
      },
      {
        code: 'char grade = \'A\';',
        explanation: 'Stores one character inside single quotes.'
      },
      {
        code: 'bool isOpen = true;',
        explanation: 'Stores true or false (cout prints 1 for true).'
      },
      {
        code: 'cout << a + b << endl;',
        explanation: 'Adds a and b (15), then prints the sum.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int x = 8;\n' +
      '    int y = 4;\n' +
      '    cout << x + y << endl;\n' +
      '    cout << x * y << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'Which data type stores decimal numbers like 9.5 in C++?',
      options: ['int', 'char', 'double', 'bool'],
      correctIndex: 2,
      explanation: 'double stores floating-point decimal numbers.'
    }
  },
  {
    id: 'cpp-b3',
    chapter: 'Chapter 2: Control Flow',
    title: 'Comparisons & Simple if / else',
    xp: 55,
    content:
      'Programs make choices with if and else. Put your check ' +
      'inside round brackets ( ) and the lines to run inside ' +
      'curly braces { }. Common comparisons are == (equal to), ' +
      '!= (not equal), >, <, >=, and <=. Remember: a single = ' +
      'stores a value, while == compares two values.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int score = 70;\n' +
      '    if (score >= 40) {\n' +
      '        cout << "Pass" << endl;\n' +
      '    } else {\n' +
      '        cout << "Try again" << endl;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Pass',
    lineByLine: [
      {
        code: 'int score = 70;',
        explanation: 'Stores 70 in score.'
      },
      {
        code: 'if (score >= 40) {',
        explanation: 'Checks if score is 40 or higher (true here).'
      },
      {
        code: '    cout << "Pass" << endl;',
        explanation: 'Runs only when the if condition is true.'
      },
      {
        code: '} else {',
        explanation: 'Backup branch when the if condition is false.'
      },
      {
        code: '    cout << "Try again" << endl;',
        explanation: 'Runs only when score is below 40.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int age = 20;\n' +
      '    if (age >= 18) {\n' +
      '        cout << "Adult" << endl;\n' +
      '    } else {\n' +
      '        cout << "Minor" << endl;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'Which operator checks whether two values are equal in C++?',
      options: ['=', '==', '=>', ';'],
      correctIndex: 1,
      explanation: 'Use == to compare values; a single = assigns one.'
    }
  },
  {
    id: 'cpp-b4',
    chapter: 'Chapter 2: Control Flow',
    title: 'Repeating Tasks with while Loops',
    xp: 60,
    content:
      'A while loop repeats a block of code as long as its ' +
      'condition stays true. Always update your counter inside ' +
      'the loop (like count = count + 1;). If the condition ' +
      'never becomes false, the loop gets stuck repeating ' +
      'forever (an infinite loop).',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int count = 1;\n' +
      '    while (count <= 3) {\n' +
      '        cout << "Step " << count << endl;\n' +
      '        count = count + 1;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Step 1\nStep 2\nStep 3',
    lineByLine: [
      {
        code: 'int count = 1;',
        explanation: 'Starts the counter at 1 before the loop begins.'
      },
      {
        code: 'while (count <= 3) {',
        explanation: 'Checks if count is 3 or less before each repeat.'
      },
      {
        code: '    cout << "Step " << count << endl;',
        explanation: 'Prints the current step number.'
      },
      {
        code: '    count = count + 1;',
        explanation: 'Increases count so the loop stops after Step 3.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int count = 1;\n' +
      '    while (count <= 3) {\n' +
      '        cout << "Round " << count << endl;\n' +
      '        count = count + 1;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'What happens if you forget count = count + 1; inside ' +
        'while (count <= 3)?',
      options: [
        'It stops after 1 run',
        'It repeats forever (infinite loop)',
        'C++ adds 1 automatically',
        'It prints 3 and stops'
      ],
      correctIndex: 1,
      explanation:
        'If count stays 1, count <= 3 remains true forever.'
    }
  },
  {
    id: 'cpp-b5',
    chapter: 'Chapter 2: Control Flow',
    title: 'For Loops & Remainder (%)',
    xp: 65,
    content:
      'A for loop puts the start (int i = 1), stop check ' +
      '(i <= 3), and step (i++, which adds 1) on one line. ' +
      'The modulo operator % gives the remainder after ' +
      'division - 5 % 2 is 1, while even numbers leave 0.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 3; i++) {\n' +
      '        cout << i << " rem: " << (i % 2) << endl;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '1 rem: 1\n2 rem: 0\n3 rem: 1',
    lineByLine: [
      {
        code: 'for (int i = 1; i <= 3; i++) {',
        explanation: 'Counts i from 1 to 3, adding 1 each round.'
      },
      {
        code: '(i % 2)',
        explanation: 'Remainder when i is divided by 2 (0 even, 1 odd).'
      },
      {
        code: 'cout << i << " rem: " << (i % 2) << endl;',
        explanation: 'Prints both i and its remainder.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 4; i++) {\n' +
      '        cout << i << endl;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'What is the result of 5 % 2 in C++?',
      options: ['2', '1', '0', '2.5'],
      correctIndex: 1,
      explanation: '5 divided by 2 leaves a remainder of 1.'
    }
  },
  {
    id: 'cpp-2',
    chapter: 'Chapter 2: Control Flow',
    title: 'Conditions & Loops',
    xp: 70,
    content:
      'Combine if/else with for loops to process sequences of ' +
      'numbers. Putting if (i % 2 == 0) inside a loop lets your ' +
      'program check every number and print only the even ones.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 5; i++) {\n' +
      '        if (i % 2 == 0)\n' +
      '            cout << i << " even" << endl;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '2 even\n4 even',
    lineByLine: [
      {
        code: 'for (int i = 1; i <= 5; i++) {',
        explanation: 'Loops i from 1 to 5.'
      },
      {
        code: 'if (i % 2 == 0)',
        explanation: 'True when i is divisible by 2.'
      },
      {
        code: 'cout << i << " even" << endl;',
        explanation: 'Prints 2 even and 4 even.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 3; i++)\n' +
      '        cout << i << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'What does i % 2 == 0 test?',
      options: [
        'i is odd',
        'i is even',
        'i is zero',
        'i is positive'
      ],
      correctIndex: 1,
      explanation: 'Even numbers have remainder 0 when divided by 2.'
    }
  },
  {
    id: 'cpp-b6',
    chapter: 'Chapter 3: Functions & References',
    title: 'Writing Simple Functions',
    xp: 65,
    content:
      'A function is a reusable named block of code. Put the ' +
      'return type before its name (int returns a whole number; ' +
      'void means it returns nothing and just runs actions). ' +
      'List inputs inside ( ) and define helper functions above ' +
      'main() so C++ sees them first.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int add(int a, int b) {\n' +
      '    return a + b;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    int result = add(4, 6);\n' +
      '    cout << "Sum: " << result << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Sum: 10',
    lineByLine: [
      {
        code: 'int add(int a, int b) {',
        explanation: 'Defines add taking two ints and returning an int.'
      },
      {
        code: '    return a + b;',
        explanation: 'Sends the calculated sum back to the caller.'
      },
      {
        code: 'int result = add(4, 6);',
        explanation: 'Calls add(4, 6) and stores 10 in result.'
      },
      {
        code: 'cout << "Sum: " << result << endl;',
        explanation: 'Prints Sum: 10.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int doubleNum(int n) {\n' +
      '    return n * 2;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    cout << doubleNum(5) << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which return type means a function sends back NO value?',
      options: ['int', 'void', 'string', 'return'],
      correctIndex: 1,
      explanation: 'void declares that a function does not return a value.'
    }
  },
  {
    id: 'cpp-b7',
    chapter: 'Chapter 3: Functions & References',
    title: 'Copies (Pass by Value) vs. Originals',
    xp: 70,
    content:
      'By default, C++ passes a COPY of your variable into a ' +
      'function (called pass by value). If the function changes ' +
      'that parameter, the original variable inside main() ' +
      'stays untouched. Seeing this makes references in the next ' +
      'lesson clear right away.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'void tryAdd(int x) {\n' +
      '    x = x + 50;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    int score = 100;\n' +
      '    tryAdd(score);\n' +
      '    cout << score << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '100',
    lineByLine: [
      {
        code: 'void tryAdd(int x) {',
        explanation: 'Receives a copy of the caller number (returns void).'
      },
      {
        code: '    x = x + 50;',
        explanation: 'Changes only the local copy x; main score stays 100.'
      },
      {
        code: 'tryAdd(score);',
        explanation: 'Passes a copy of 100 into tryAdd.'
      },
      {
        code: 'cout << score << endl;',
        explanation: 'Still prints 100 because score was never changed.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'void addTen(int x) {\n' +
      '    x = x + 10;\n' +
      '    cout << "Inside: " << x << endl;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    int num = 5;\n' +
      '    addTen(num);\n' +
      '    cout << "Outside: " << num << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'When you pass score into void tryAdd(int x), what does ' +
        'tryAdd receive?',
      options: [
        'A copy of score',
        'Permission to delete score',
        'A string version',
        'The original variable'
      ],
      correctIndex: 0,
      explanation:
        'Without &, C++ passes a copy so the original stays unchanged.'
    }
  },
  {
    id: 'cpp-3',
    chapter: 'Chapter 3: Functions & References',
    title: 'Functions & Pass by Reference',
    xp: 80,
    content:
      'Adding & to a parameter lets a function link directly to ' +
      'the original variable instead of a copy. Any change made ' +
      'inside the function (like xp += 50;, shorthand for ' +
      'xp = xp + 50;) updates the variable back in main().',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'void addBonus(int &xp) {\n' +
      '    xp += 50;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    int score = 100;\n' +
      '    addBonus(score);\n' +
      '    cout << score << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '150',
    lineByLine: [
      {
        code: 'void addBonus(int &xp) {',
        explanation: '& passes xp by reference so changes affect the caller.'
      },
      {
        code: 'xp += 50;',
        explanation: 'Adds 50 directly to the original variable.'
      },
      {
        code: 'addBonus(score);',
        explanation: 'Modifies score from 100 to 150.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int square(int n) { return n * n; }\n\n' +
      'int main() {\n' +
      '    cout << square(5) << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'What does & do in a C++ parameter list?',
      options: [
        'Makes a copy',
        'Passes by reference',
        'Deletes it',
        'Multiplies it'
      ],
      correctIndex: 1,
      explanation: '& binds directly to the caller variable.'
    }
  },
  {
    id: 'cpp-b8',
    chapter: 'Chapter 4: STL',
    title: 'Basic Arrays & Zero-Based Indexing',
    xp: 65,
    content:
      'Before using resizable vectors, start with a fixed array. ' +
      'An array holds multiple values of the same type under ' +
      'one name, written with size in [ ] and items in { }. ' +
      'Indexes start at 0, so a 3-item array uses positions 0, ' +
      '1, and 2.',
    exampleCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int nums[3] = {10, 20, 30};\n' +
      '    cout << "First: " << nums[0] << endl;\n' +
      '    cout << "Last: " << nums[2] << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'First: 10\nLast: 30',
    lineByLine: [
      {
        code: 'int nums[3] = {10, 20, 30};',
        explanation: 'Creates a fixed-size array holding 3 integers.'
      },
      {
        code: 'nums[0]',
        explanation: 'Index 0 reads the first item (10).'
      },
      {
        code: 'nums[2]',
        explanation: 'Index 2 reads the third and final item (30).'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    int nums[3] = {5, 10, 15};\n' +
      '    cout << nums[1] << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which index reads the first item in a C++ array?',
      options: ['1', '0', '-1', '3'],
      correctIndex: 1,
      explanation: 'C++ arrays are zero-indexed, starting at 0.'
    }
  },
  {
    id: 'cpp-4',
    chapter: 'Chapter 4: STL',
    title: 'Vectors (Dynamic Arrays)',
    xp: 85,
    content:
      'Fixed arrays cannot grow later. std::vector is a resizable ' +
      'array from the C++ Standard Template Library (STL). Use ' +
      'push_back() to add new items, size() to check the count, ' +
      'and a range-based for loop (for (int n : nums)) to visit ' +
      'every item cleanly.',
    exampleCode:
      '#include <iostream>\n' +
      '#include <vector>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    vector<int> nums = {10, 20};\n' +
      '    nums.push_back(30);\n' +
      '    for (int n : nums) cout << n << " ";\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '10 20 30 ',
    lineByLine: [
      {
        code: '#include <vector>',
        explanation: 'Imports the vector container.'
      },
      {
        code: 'nums.push_back(30);',
        explanation: 'Appends 30 to the end of the vector.'
      },
      {
        code: 'for (int n : nums) cout << n << " ";',
        explanation: 'Range-based loop prints each element.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      '#include <vector>\n' +
      'using namespace std;\n\n' +
      'int main() {\n' +
      '    vector<int> v = {1, 2, 3};\n' +
      '    cout << v.size() << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which method adds an item to the end of a vector?',
      options: [
        'append()',
        'add()',
        'push_back()',
        'insert_end()'
      ],
      correctIndex: 2,
      explanation: 'push_back() appends an element to a std::vector.'
    }
  },
  {
    id: 'cpp-b9',
    chapter: 'Chapter 5: OOP',
    title: 'Understanding Classes & Objects',
    xp: 75,
    content:
      'A class is a blueprint that bundles related data into one ' +
      'custom type - for example, a Player holding both a name ' +
      'and xp. An object (like p) is one item built from that ' +
      'blueprint. Always put a semicolon ; after the closing } ' +
      'of a class, and use a dot . (p.name) to access public ' +
      'members.',
    exampleCode:
      '#include <iostream>\n' +
      '#include <string>\n' +
      'using namespace std;\n\n' +
      'class Player {\n' +
      'public:\n' +
      '    string name;\n' +
      '    int xp;\n' +
      '};\n\n' +
      'int main() {\n' +
      '    Player p;\n' +
      '    p.name = "Asha";\n' +
      '    p.xp = 100;\n' +
      '    cout << p.name << ": " << p.xp << endl;\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Asha: 100',
    lineByLine: [
      {
        code: 'class Player {',
        explanation: 'Starts defining a custom blueprint named Player.'
      },
      {
        code: 'public:',
        explanation: 'Allows main() to read and set the fields below.'
      },
      {
        code: '};',
        explanation: 'Closes the class definition - semicolon is required.'
      },
      {
        code: 'Player p;',
        explanation: 'Creates one Player object named p.'
      },
      {
        code: 'p.name = "Asha"; p.xp = 100;',
        explanation: 'Uses dot notation to fill in p fields.'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      '#include <string>\n' +
      'using namespace std;\n\n' +
      'class Book {\n' +
      'public:\n' +
      '    string title;\n' +
      '};\n\n' +
      'int main() {\n' +
      '    Book b;\n' +
      '    b.title = "C++ Guide";\n' +
      '    cout << b.title << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'Which symbol separates an object name from its member ' +
        'variable (like p.name)?',
      options: ['.', '::', '=>', '#'],
      correctIndex: 0,
      explanation: 'Dot notation accesses public members on an object.'
    }
  },
  {
    id: 'cpp-5',
    chapter: 'Chapter 5: OOP',
    title: 'Classes & Constructors',
    xp: 90,
    content:
      'A constructor is a special setup function with the exact ' +
      'same name as the class - it runs automatically when you ' +
      'create an object so you can pass starting values right ' +
      'away. C++ classes can hide internal data under private: ' +
      'and expose safe controls under public: (here brand, the ' +
      'constructor, and honk() are kept public for simplicity).',
    exampleCode:
      '#include <iostream>\n' +
      '#include <string>\n' +
      'using namespace std;\n\n' +
      'class Car {\n' +
      'public:\n' +
      '    string brand;\n' +
      '    Car(string b) : brand(b) {}\n' +
      '    void honk() {\n' +
      '        cout << brand << ": Beep!" << endl;\n' +
      '    }\n' +
      '};\n\n' +
      'int main() {\n' +
      '    Car c("Toyota");\n' +
      '    c.honk();\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Toyota: Beep!',
    lineByLine: [
      {
        code: 'class Car { public:',
        explanation: 'Defines Car with public members usable outside.'
      },
      {
        code: 'Car(string b) : brand(b) {}',
        explanation: 'Constructor that initializes brand to b right away.'
      },
      {
        code: 'void honk() { ... }',
        explanation: 'Member function (method) belonging to each Car.'
      },
      {
        code: 'Car c("Toyota"); c.honk();',
        explanation: 'Builds Car c with brand Toyota and calls honk().'
      }
    ],
    starterCode:
      '#include <iostream>\n' +
      'using namespace std;\n\n' +
      'class Box { public: int size; };\n\n' +
      'int main() {\n' +
      '    Box b{10};\n' +
      '    cout << b.size << endl;\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'Which access specifier lets outside code call a method?',
      options: ['private', 'public', 'hidden', 'local'],
      correctIndex: 1,
      explanation: 'Members marked public are accessible outside.'
    }
  },
  {
    id: 'cpp-project',
    chapter: 'Chapter 7: Guided Mini-Project',
    title: 'Mini-Project: Build a CLI Calculator',
    xp: 120,
    content: 'Use C++ variables, classes or functions, loops, and conditionals to create a four-operation calculator.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Create input variables', detail: 'Store two numbers and an operator.' },
      { title: 'Write a calculator function', detail: 'Accept values and return or print the answer.' },
      { title: 'Select an operation', detail: 'Use switch or if statements.' },
      { title: 'Reject division by zero', detail: 'Display a clear warning.' },
      { title: 'Test all operations', detail: 'Verify +, -, *, and /.' }
    ],
    exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n    double a = 12, b = 3;\n    char op = \'/\';\n    if (op == \'/\' && b != 0) cout << a / b << endl;\n    return 0;\n}',
    exampleOutput: '4',
    lineByLine: [
      { code: 'double a = 12, b = 3;', explanation: 'Stores decimal-capable calculator values.' },
      { code: 'char op = \'/\';', explanation: 'Stores the operation as a character.' },
      { code: 'cout << a / b << endl;', explanation: 'Prints the division result.' }
    ],
    starterCode: '#include <iostream>\nusing namespace std;\nint main() {\n    // Build your calculator here\n    return 0;\n}\n',
    quiz: {
      type: 'bugfix',
      drillType: 'fix-the-bug',
      code: 'cout << "Hello" << endl',
      question: 'Which character is missing at the end?',
      acceptedAnswers: ['cout << "Hello" << endl;'],
      correctIndex: 0,
      options: ['cout << "Hello" << endl', 'cout << "Hello" << endl;', 'print("Hello");', 'cout("Hello");'],
      explanation: 'C++ statements normally end with a semicolon.'
    }
  }
];
