export const cLessons = [
  {
    id: 'c-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is C, Comments & Semicolons',
    xp: 40,
    content:
      'C is a fast, classic language used to build operating ' +
      'systems, games, and small hardware devices. Unlike Python ' +
      'or JavaScript, C translates your code into machine ' +
      'instructions before running it (compiling). Every ' +
      'statement ends with a semicolon ; so C knows where one ' +
      'instruction finishes. You can write hidden notes called ' +
      'comments using // for one line or /* ... */ for multiple ' +
      'lines - the compiler ignores them.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    // Single-line comment\n' +
      '    /* Multi-line\n' +
      '       comment */\n' +
      '    printf("Welcome to C!\\n");\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Welcome to C!',
    lineByLine: [
      {
        code: '#include <stdio.h>',
        explanation: 'Loads the standard toolset so you can print text.'
      },
      {
        code: 'int main() { ... }',
        explanation: 'Every C program begins running inside main().'
      },
      {
        code: '// Single-line comment',
        explanation: 'Note ignored by the compiler until the end of that line.'
      },
      {
        code: '/* Multi-line ... */',
        explanation: 'Note ignored by the compiler across multiple lines.'
      },
      {
        code: 'printf("Welcome to C!\\n");',
        explanation: 'Prints the text inside quotes; ends with a semicolon ;.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    // Change the greeting below\n' +
      '    printf("Hello, CodeCraft!\\n");\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which symbol ends most statements in C?',
      options: [':', ';', '.', ','],
      correctIndex: 1,
      explanation: 'C uses a semicolon (;) to mark the end of each statement.'
    }
  },
  {
    id: 'c-1',
    chapter: 'Chapter 1: Basics',
    title: 'Structure of a C Program',
    xp: 60,
    content:
      'Every C program starts inside main(). Include <stdio.h> ' +
      'at the top to use printf() for screen output. Inside ' +
      'double quotes, \\n tells printf() to move to a new ' +
      'line - without it, the next output prints right beside the ' +
      'previous one. Returning 0 at the end tells the computer ' +
      'the program finished smoothly.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    printf("Hello, C!\\n");\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Hello, C!',
    lineByLine: [
      {
        code: '#include <stdio.h>',
        explanation: 'Imports standard input/output functions like printf().'
      },
      {
        code: 'int main() {',
        explanation: 'Starting function where the program begins executing.'
      },
      {
        code: 'printf("Hello, C!\\n");',
        explanation: 'Prints text; \\n adds a new line.'
      },
      {
        code: 'return 0; }',
        explanation: 'Returns 0 to tell the OS the program succeeded.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    printf("Hello, C!\\n");\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which header provides printf()?',
      options: ['<math.h>', '<stdio.h>', '<string.h>', '<stdlib.h>'],
      correctIndex: 1,
      explanation: 'stdio.h stands for Standard Input Output.'
    }
  },
  {
    id: 'c-b2',
    chapter: 'Chapter 1: Basics',
    title: 'Variables & Simple Math',
    xp: 50,
    content:
      'A variable is a labeled box that stores a value so you ' +
      'can reuse or change it later. In C, you put the data type ' +
      'in front of the variable name (write int for whole ' +
      'numbers). You can do basic math with + (add), - ' +
      '(subtract), * (multiply), and / (divide). Note that ' +
      'dividing two int values drops any decimal remainder.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int a = 10;\n' +
      '    int b = 5;\n' +
      '    int total = a + b;\n' +
      '    printf("Total: %d\\n", total);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Total: 15',
    lineByLine: [
      {
        code: 'int a = 10;',
        explanation: 'Creates a whole-number box named a holding 10.'
      },
      {
        code: 'int b = 5;',
        explanation: 'Creates a whole-number box named b holding 5.'
      },
      {
        code: 'int total = a + b;',
        explanation: 'Adds a and b (15) and saves the result in total.'
      },
      {
        code: 'printf("Total: %d\\n", total);',
        explanation: '%d is a slot where C inserts the whole number total.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int x = 8;\n' +
      '    int y = 4;\n' +
      '    int sum = x + y;\n' +
      '    printf("%d\\n", sum);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which keyword creates a whole-number variable in C?',
      options: ['text', 'int', 'print', 'main'],
      correctIndex: 1,
      explanation: 'int stands for integer (a whole number with no decimal point).'
    }
  },
  {
    id: 'c-2',
    chapter: 'Chapter 1: Basics',
    title: 'Data Types & Format Specifiers',
    xp: 65,
    content:
      'C requires you to declare each variable type before ' +
      'using it. Inside printf(), use matching format specifiers ' +
      'as placeholders: %d for int (whole numbers), %.2f for ' +
      'float (decimal numbers rounded to 2 places), %c for char ' +
      '(one character in single quotes), and %s for strings ' +
      '(covered in Chapter 4).',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int age = 18;\n' +
      '    float gpa = 3.85;\n' +
      '    char grade = \'A\';\n' +
      '    printf("Age: %d, GPA: %.2f, Grade: %c\\n", ' +
      'age, gpa, grade);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Age: 18, GPA: 3.85, Grade: A',
    lineByLine: [
      {
        code: 'int age = 18;',
        explanation: 'Stores a whole number integer.'
      },
      {
        code: 'float gpa = 3.85;',
        explanation: 'Stores a decimal floating-point number.'
      },
      {
        code: 'char grade = \'A\';',
        explanation: 'Stores a single character inside single quotes.'
      },
      {
        code: 'printf("Age: %d...", age, gpa, grade);',
        explanation: 'Matches each placeholder with the variables in order.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int score = 95;\n' +
      '    printf("Score: %d\\n", score);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which specifier prints an int in C?',
      options: ['%s', '%c', '%d', '%f'],
      correctIndex: 2,
      explanation: '%d formats signed decimal integers.'
    }
  },
  {
    id: 'c-b3',
    chapter: 'Chapter 2: Control Flow',
    title: 'Comparisons & Simple if / else',
    xp: 55,
    content:
      'Programs make choices using if and else. Put the test ' +
      'inside round brackets ( ) and the code to run inside ' +
      'curly braces { }. Common comparisons are == (equal to), ' +
      '!= (not equal), > (greater than), < (less than), >= ' +
      '(greater or equal), and <= (less or equal). Remember: a ' +
      'single = stores a value, while == checks if two values ' +
      'match.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int score = 70;\n' +
      '    if (score >= 40) {\n' +
      '        printf("Pass\\n");\n' +
      '    } else {\n' +
      '        printf("Try again\\n");\n' +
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
        code: '    printf("Pass\\n");',
        explanation: 'Runs only when the if condition is true.'
      },
      {
        code: '} else {',
        explanation: 'Backup branch when the if condition is false.'
      },
      {
        code: '    printf("Try again\\n");',
        explanation: 'Runs only when score is less than 40.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int age = 20;\n' +
      '    if (age >= 18) {\n' +
      '        printf("Adult\\n");\n' +
      '    } else {\n' +
      '        printf("Minor\\n");\n' +
      '    }\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which operator checks whether two numbers are equal in C?',
      options: ['=', '==', '=>', ';'],
      correctIndex: 1,
      explanation: 'Use == to compare values; a single = assigns a value.'
    }
  },
  {
    id: 'c-b4',
    chapter: 'Chapter 2: Control Flow',
    title: 'Repeating Tasks with while Loops',
    xp: 60,
    content:
      'Instead of copying the same printf() line over and over, ' +
      'a while loop repeats a block of code as long as its ' +
      'condition stays true. Always update your counter inside ' +
      'the loop (like count = count + 1;). If the condition ' +
      'never turns false, the loop gets stuck repeating forever ' +
      '(an infinite loop).',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int count = 1;\n' +
      '    while (count <= 3) {\n' +
      '        printf("Step %d\\n", count);\n' +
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
        explanation: 'Checks if count is 3 or less before every repeat.'
      },
      {
        code: '    printf("Step %d\\n", count);',
        explanation: 'Prints the current step number.'
      },
      {
        code: '    count = count + 1;',
        explanation: 'Adds 1 to count so the loop stops after Step 3.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int count = 1;\n' +
      '    while (count <= 3) {\n' +
      '        printf("Round %d\\n", count);\n' +
      '        count = count + 1;\n' +
      '    }\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'What happens if you forget count = count + 1; inside while (count <= 3)?',
      options: [
        'It stops after 1 run',
        'It repeats forever (infinite loop)',
        'C adds 1 automatically',
        'It prints 3 and stops'
      ],
      correctIndex: 1,
      explanation:
        'If count stays 1, count <= 3 remains true and creates an infinite loop.'
    }
  },
  {
    id: 'c-b5',
    chapter: 'Chapter 2: Control Flow',
    title: 'For Loops & Remainder (%)',
    xp: 65,
    content:
      'A for loop puts the start (int i = 1), stop check ' +
      '(i <= 3), and step (i++, which adds 1) on one neat line. ' +
      'Another handy operator is modulo %, which gives the ' +
      'remainder left over after division. For example, 5 % 2 is ' +
      '1 (since 2 fits into 5 twice with 1 left over), while ' +
      'even numbers leave remainder 0.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 3; i++) {\n' +
      '        printf("Count: %d (rem %d)\\n", i, i % 2);\n' +
      '    }\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Count: 1 (rem 1)\nCount: 2 (rem 0)\nCount: 3 (rem 1)',
    lineByLine: [
      {
        code: 'for (int i = 1; i <= 3; i++) {',
        explanation:
          'Starts i at 1, keeps going while i <= 3, and adds 1 each round.'
      },
      {
        code: 'i % 2',
        explanation: 'Remainder when i is divided by 2 (0 even, 1 odd).'
      },
      {
        code: 'printf("Count: %d (rem %d)\\n", i, i % 2);',
        explanation: 'Prints both i and its remainder.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 4; i++) {\n' +
      '        printf("%d\\n", i);\n' +
      '    }\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'What is the result of 5 % 2 in C?',
      options: ['2', '1', '0', '2.5'],
      correctIndex: 1,
      explanation: '5 divided by 2 leaves a remainder of 1.'
    }
  },
  {
    id: 'c-3',
    chapter: 'Chapter 2: Control Flow',
    title: 'If / Else & Loops',
    xp: 75,
    content:
      'Now combine what you learned: put an if / else decision ' +
      'right inside a for loop so C tests each number as it ' +
      'counts. Using i % 2 == 0 lets the program label every ' +
      'number as even or odd automatically.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 4; i++) {\n' +
      '        if (i % 2 == 0) printf("%d even\\n", i);\n' +
      '        else printf("%d odd\\n", i);\n' +
      '    }\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: '1 odd\n2 even\n3 odd\n4 even',
    lineByLine: [
      {
        code: 'for (int i = 1; i <= 4; i++) {',
        explanation: 'Runs loop for i = 1, 2, 3, 4.'
      },
      {
        code: 'if (i % 2 == 0)',
        explanation: 'True when remainder divided by 2 is 0.'
      },
      {
        code: 'else printf("%d odd\\n", i);',
        explanation: 'Runs for odd numbers.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    for (int i = 1; i <= 3; i++) printf("%d\\n", i);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'What does i % 2 return?',
      options: ['Quotient', 'Remainder', 'Power', 'Average'],
      correctIndex: 1,
      explanation: 'The modulo operator % gives the remainder after division.'
    }
  },
  {
    id: 'c-b6',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Writing Simple Functions',
    xp: 65,
    content:
      'A function is a named block of code you write once and ' +
      'call whenever you need it. In C, put the return type ' +
      'before the function name (int means it sends back a ' +
      'whole number), list inputs inside ( ), and use return to ' +
      'pass the answer back to main(). Define helper functions ' +
      'above main() so C knows about them first.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int add(int a, int b) {\n' +
      '    return a + b;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    int result = add(4, 6);\n' +
      '    printf("Sum: %d\\n", result);\n' +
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
        explanation: 'Computes the sum and sends it back to the caller.'
      },
      {
        code: 'int result = add(4, 6);',
        explanation: 'Calls add(4, 6) and saves the returned 10 in result.'
      },
      {
        code: 'printf("Sum: %d\\n", result);',
        explanation: 'Prints Sum: 10.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int doubleNum(int n) {\n' +
      '    return n * 2;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    printf("%d\\n", doubleNum(5));\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which keyword sends a calculated answer back from a function?',
      options: ['printf', 'include', 'return', 'int'],
      correctIndex: 2,
      explanation: 'return exits the function and passes the result back.'
    }
  },
  {
    id: 'c-b7',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Arrays: Storing Multiple Values',
    xp: 65,
    content:
      'An array stores several values of the same type side by ' +
      'side under one name. Write the size inside square ' +
      'brackets [ ] and list starting values inside curly ' +
      'braces { }. Counting (indexes) starts at 0 - so in a ' +
      '3-item array, the slots are nums[0], nums[1], and ' +
      'nums[2].',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int nums[3] = {10, 20, 30};\n' +
      '    printf("First: %d\\n", nums[0]);\n' +
      '    printf("Last: %d\\n", nums[2]);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'First: 10\nLast: 30',
    lineByLine: [
      {
        code: 'int nums[3] = {10, 20, 30};',
        explanation: 'Creates an array holding 3 whole numbers in memory.'
      },
      {
        code: 'printf("First: %d\\n", nums[0]);',
        explanation: 'Index 0 reads the first item (10).'
      },
      {
        code: 'printf("Last: %d\\n", nums[2]);',
        explanation: 'Index 2 reads the third and final item (30).'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int nums[3] = {5, 10, 15};\n' +
      '    printf("%d\\n", nums[1]);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which index accesses the first item of an array in C?',
      options: ['1', '0', '-1', '3'],
      correctIndex: 1,
      explanation: 'C arrays are zero-indexed, so the first element is index 0.'
    }
  },
  {
    id: 'c-4',
    chapter: 'Chapter 3: Functions & Arrays',
    title: 'Functions & Arrays',
    xp: 80,
    content:
      'You can pass an array straight into a function so your ' +
      'logic stays reusable. In C, an array parameter does not ' +
      'carry its own length automatically, so you pass the ' +
      'count n as a second parameter and loop from index 0 up ' +
      'to i < n. Writing sum += arr[i] is shorthand for ' +
      'sum = sum + arr[i].',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int sumArray(int arr[], int n) {\n' +
      '    int sum = 0;\n' +
      '    for (int i = 0; i < n; i++) sum += arr[i];\n' +
      '    return sum;\n' +
      '}\n\n' +
      'int main() {\n' +
      '    int nums[3] = {10, 20, 30};\n' +
      '    printf("Sum: %d\\n", sumArray(nums, 3));\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Sum: 60',
    lineByLine: [
      {
        code: 'int sumArray(int arr[], int n) {',
        explanation: 'Declares a function taking an int array and its length.'
      },
      {
        code: 'for (int i = 0; i < n; i++) sum += arr[i];',
        explanation: 'Adds each element arr[i] to sum.'
      },
      {
        code: 'int nums[3] = {10, 20, 30};',
        explanation: 'Creates an array of 3 integers.'
      },
      {
        code: 'printf("Sum: %d\\n", sumArray(nums, 3));',
        explanation: 'Calls sumArray and prints 60.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int nums[3] = {5, 10, 15};\n' +
      '    printf("%d\\n", nums[0] + nums[2]);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'What is the index of the last element in an array of size 3?',
      options: ['1', '2', '3', '4'],
      correctIndex: 1,
      explanation: 'Indices are 0, 1, and 2.'
    }
  },
  {
    id: 'c-b8',
    chapter: 'Chapter 4: Memory & Structs',
    title: 'Memory Addresses Basics (&)',
    xp: 70,
    content:
      'Every variable you create lives in a specific spot ' +
      'inside your computer memory (RAM) - just like a house ' +
      'has a street address. Putting & in front of a variable ' +
      'name gives you its memory address instead of its value. ' +
      'Use the %p format specifier (with (void*) before &x) if ' +
      'you want to print that address.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int x = 42;\n' +
      '    printf("Value: %d\\n", x);\n' +
      '    printf("Address: %p\\n", (void*)&x);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput:
      'Value: 42\n' +
      'Address: 0x7ffd... (changes between runs)',
    lineByLine: [
      {
        code: 'int x = 42;',
        explanation: 'Stores 42 at some available spot in memory.'
      },
      {
        code: 'printf("Value: %d\\n", x);',
        explanation: 'Prints the value stored inside x (42).'
      },
      {
        code: '&x',
        explanation: 'The & (address-of) symbol asks where x lives in memory.'
      },
      {
        code: 'printf("Address: %p\\n", (void*)&x);',
        explanation: '%p prints an address; (void*) matches C %p rule.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int num = 7;\n' +
      '    printf("Value: %d\\n", num);\n' +
      '    printf("Address: %p\\n", (void*)&num);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question:
        'What does putting & in front of a variable (like &x) give you?',
      options: [
        'Its font color',
        'Where it lives in memory (its address)',
        'How many loops it runs',
        'Its file name'
      ],
      correctIndex: 1,
      explanation:
        '& is the address-of operator, returning the variable memory location.'
    }
  },
  {
    id: 'c-5',
    chapter: 'Chapter 4: Memory & Structs',
    title: 'Pointers (& and *)',
    xp: 90,
    content:
      'A pointer is simply a variable that stores another ' +
      'variable memory address. Notice that * plays two ' +
      'different roles: in a declaration (int *ptr) it means ' +
      '"ptr is a pointer to an int," while later (*ptr) it ' +
      'means "go to that address and read the value stored ' +
      'there" (dereferencing).',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int x = 42;\n' +
      '    int *ptr = &x;\n' +
      '    printf("Value: %d\\n", x);\n' +
      '    printf("Via pointer: %d\\n", *ptr);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Value: 42\nVia pointer: 42',
    lineByLine: [
      {
        code: 'int x = 42;',
        explanation: 'Stores 42 in integer variable x.'
      },
      {
        code: 'int *ptr = &x;',
        explanation: 'Creates pointer ptr holding the memory address of x.'
      },
      {
        code: 'printf("Value: %d\\n", x);',
        explanation: 'Prints 42 directly from x.'
      },
      {
        code: 'printf("Via pointer: %d\\n", *ptr);',
        explanation: 'Follows ptr with * to read 42 from memory.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    int x = 10;\n' +
      '    int *p = &x;\n' +
      '    printf("%d\\n", *p);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which operator gets a variable memory address?',
      options: ['*', '&', '%', '#'],
      correctIndex: 1,
      explanation: '& is the address-of operator in C.'
    }
  },
  {
    id: 'c-b9',
    chapter: 'Chapter 4: Memory & Structs',
    title: 'Strings in C (char Arrays)',
    xp: 70,
    content:
      'Unlike Python or JavaScript, C does not have a separate ' +
      'string type. Instead, a string is an array of char ' +
      'values wrapped in double quotes "..." (while a single ' +
      'character uses single quotes like \'A\'). Writing ' +
      'char name[20] reserves room for up to 19 letters plus ' +
      'one hidden \\0 end marker. Print strings with %s.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    char name[20] = "Ravi";\n' +
      '    printf("Hello, %s!\\n", name);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Hello, Ravi!',
    lineByLine: [
      {
        code: 'char name[20] = "Ravi";',
        explanation: 'Room for up to 19 chars plus the hidden \\0 end marker.'
      },
      {
        code: 'printf("Hello, %s!\\n", name);',
        explanation: '%s prints characters until it hits the hidden end marker.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'int main() {\n' +
      '    char city[20] = "Bengaluru";\n' +
      '    printf("City: %s\\n", city);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which format specifier prints a string (char array) in C?',
      options: ['%d', '%c', '%s', '%f'],
      correctIndex: 2,
      explanation: '%s prints strings, while %c prints one single character.'
    }
  },
  {
    id: 'c-6',
    chapter: 'Chapter 4: Memory & Structs',
    title: 'Structures (struct)',
    xp: 85,
    content:
      'An array only holds items of the same type. A struct lets ' +
      'you group different types - like a char array name and an ' +
      'int marks - under one custom record name. Once you create ' +
      'a struct variable, use a dot . to read each field inside ' +
      'it.',
    exampleCode:
      '#include <stdio.h>\n\n' +
      'struct Student {\n' +
      '    char name[20];\n' +
      '    int marks;\n' +
      '};\n\n' +
      'int main() {\n' +
      '    struct Student s = {"Ravi", 92};\n' +
      '    printf("%s: %d\\n", s.name, s.marks);\n' +
      '    return 0;\n' +
      '}',
    exampleOutput: 'Ravi: 92',
    lineByLine: [
      {
        code: 'struct Student {',
        explanation: 'Defines a new struct type named Student.'
      },
      {
        code: '    char name[20]; int marks;',
        explanation: 'Groups a string (up to 19 chars) and an int together.'
      },
      {
        code: 'struct Student s = {"Ravi", 92};',
        explanation: 'Creates and initializes a Student variable s.'
      },
      {
        code: 'printf("%s: %d\\n", s.name, s.marks);',
        explanation: 'Uses dot notation (s.name, s.marks) to access each field.'
      }
    ],
    starterCode:
      '#include <stdio.h>\n\n' +
      'struct Point { int x; int y; };\n\n' +
      'int main() {\n' +
      '    struct Point p = {3, 4};\n' +
      '    printf("%d,%d\\n", p.x, p.y);\n' +
      '    return 0;\n' +
      '}\n',
    quiz: {
      question: 'Which operator accesses a struct field?',
      options: ['.', '::', '=>', '#'],
      correctIndex: 0,
      explanation: 'Dot notation (s.marks) accesses fields on a struct variable.'
    }
  },
  {
    id: 'c-project',
    chapter: 'Chapter 7: Guided Mini-Project',
    title: 'Mini-Project: Build a CLI Calculator',
    xp: 120,
    content: 'Combine variables, functions, conditionals, and input/output to build a calculator command-line program.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Declare values', detail: 'Create variables for two numbers and an operator.' },
      { title: 'Read or assign input', detail: 'Use values directly or scanf for interactive input.' },
      { title: 'Branch by operator', detail: 'Use switch or if / else for each operation.' },
      { title: 'Handle division', detail: 'Check that the second number is not zero.' },
      { title: 'Print the result', detail: 'Format and display the answer clearly.' }
    ],
    exampleCode: '#include <stdio.h>\nint main() {\n    double a = 12, b = 3;\n    char op = \'/\';\n    if (op == \'+\') printf("%g\\n", a + b);\n    else if (op == \'/\' && b != 0) printf("%g\\n", a / b);\n    return 0;\n}',
    exampleOutput: '4',
    lineByLine: [
      { code: 'double a = 12, b = 3;', explanation: 'Stores the two calculator values.' },
      { code: 'char op = \'/\';', explanation: 'Stores the selected division operator.' },
      { code: 'b != 0', explanation: 'Protects against division by zero.' }
    ],
    starterCode: '#include <stdio.h>\nint main() {\n    // Build your calculator here\n    return 0;\n}\n',
    quiz: {
      type: 'bugfix',
      drillType: 'fix-the-bug',
      code: 'printf("Hello")',
      question: 'Find the missing character at the end of this C statement.',
      acceptedAnswers: ['printf("Hello");'],
      correctIndex: 0,
      options: ['printf("Hello")', 'printf("Hello");', 'print("Hello");', 'printf("Hello")/'],
      explanation: 'C statements end with a semicolon.'
    }
  }
];
