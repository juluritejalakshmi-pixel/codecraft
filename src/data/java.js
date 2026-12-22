export const javaLessons = [
  {
    id: 'java-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is Java, Comments & Semicolons',
    xp: 40,
    content:
      'Java is a popular language used for Android apps, web ' +
      'backends, and large business software. Like C and C++, ' +
      'Java compiles your code before running it. Every ' +
      'statement ends with a semicolon ; so Java knows where ' +
      'each instruction stops. Capitalization matters too: ' +
      'Main and main are treated as different names. Write ' +
      'hidden notes using // (one line) or /* ... */ ' +
      '(multiple lines) - Java ignores them.',
    exampleCode:
      '// Single-line comment\n' +
      '/* Multi-line\n' +
      '   comment */\n' +
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        System.out.println("Welcome to Java!");\n' +
      '    }\n' +
      '}',
    exampleOutput: 'Welcome to Java!',
    lineByLine: [
      {
        code: '// Single-line comment',
        explanation: 'Note ignored until the end of that line.'
      },
      {
        code: '/* Multi-line ... */',
        explanation: 'Note ignored across multiple lines.'
      },
      {
        code: 'public class Main { ... }',
        explanation: 'Wrapper holding all code in this Java file.'
      },
      {
        code: 'System.out.println("Welcome to Java!");',
        explanation: 'Prints the text inside quotes; ends with ;.'
      }
    ],
    starterCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        // Change the greeting below\n' +
      '        System.out.println("Hello, CodeCraft!");\n' +
      '    }\n' +
      '}\n',
    quiz: {
      question: 'Which symbol ends most statements in Java?',
      options: [':', ';', '.', ','],
      correctIndex: 1,
      explanation: 'Java uses a semicolon (;) to end statements.'
    }
  },
  {
    id: 'java-1',
    chapter: 'Chapter 1: Basics',
    title: 'Classes & main Method',
    xp: 60,
    content:
      'Every Java program runs inside a class (here Main). ' +
      'Execution begins at public static void main(String[] ' +
      'args). Treat that header as your program starting ' +
      'door for now - later chapters explain classes and methods ' +
      'step by step. Inside main(), System.out.println() ' +
      'prints text and moves to a new line. Keep the capital ' +
      'S in System and String.',
    exampleCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        System.out.println("Hello, Java!");\n' +
      '    }\n' +
      '}',
    exampleOutput: 'Hello, Java!',
    lineByLine: [
      {
        code: 'public class Main {',
        explanation: 'Declares the Main class container.'
      },
      {
        code: 'public static void main(String[] args) {',
        explanation: 'Entry point Java runs first.'
      },
      {
        code: 'System.out.println("Hello, Java!");',
        explanation: 'Prints a line of text to the console.'
      }
    ],
    starterCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        System.out.println("Hello, Java!");\n' +
      '    }\n' +
      '}\n',
    quiz: {
      question: 'Which statement prints a line in Java?',
      options: [
        'print()',
        'System.out.println()',
        'console.log()',
        'cout <<'
      ],
      correctIndex: 1,
      explanation:
        'System.out.println() prints text followed by a newline.'
    }
  },
  {
    id: 'java-b2',
    chapter: 'Chapter 1: Basics',
    title: 'Variables, Types & Simple Math',
    xp: 50,
    content:
      'A variable is a labeled box that holds a value. Java ' +
      'makes you name the type first: int (whole numbers), ' +
      'double (decimals), boolean (true or false), char (one ' +
      'letter in single quotes), and String (text in double ' +
      'quotes - capital S). Do math with +, -, *, and / ' +
      '(dividing two ints drops decimals). Using + with a ' +
      'String joins text and values together.',
    exampleCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int a = 10;\n' +
      '        int b = 5;\n' +
      '        double price = 9.5;\n' +
      '        String name = "Java";\n' +
      '        boolean isOpen = true;\n' +
      '        System.out.println(a + b);\n' +
      '        System.out.println(name + " " + price);\n' +
      '        System.out.println(isOpen);\n' +
      '    }\n' +
      '}',
    exampleOutput: '15\nJava 9.5\ntrue',
    lineByLine: [
      {
        code: 'int a = 10; int b = 5;',
        explanation: 'Two whole-number variables ready for math.'
      },
      {
        code: 'double price = 9.5;',
        explanation: 'Stores a decimal number using double.'
      },
      {
        code: 'String name = "Java";',
        explanation: 'Stores text inside double quotes (capital S).'
      },
      {
        code: 'boolean isOpen = true;',
        explanation: 'Stores true or false (lowercase).'
      },
      {
        code: 'System.out.println(name + " " + price);',
        explanation: 'Joins text, a space, and price into one line.'
      }
    ],
    starterCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int x = 8;\n' +
      '        int y = 4;\n' +
      '        System.out.println(x + y);\n' +
      '        System.out.println(x * y);\n' +
      '    }\n' +
      '}\n',
    quiz: {
      question: 'Which type stores text in double quotes in Java?',
      options: ['int', 'double', 'String', 'boolean'],
      correctIndex: 2,
      explanation: 'String (with a capital S) holds text values.'
    }
  },
  {
    id: 'java-b3',
    chapter: 'Chapter 1: Basics',
    title: 'Comparisons & if / else',
    xp: 55,
    content:
      'Programs make decisions using if and else. Put the ' +
      'check inside round brackets ( ) and the lines to run ' +
      'inside curly braces { }. Common comparisons are == ' +
      '(equal to), != (not equal), >, <, >=, and <=. ' +
      'Remember: a single = stores a value, while == compares ' +
      'two numbers or booleans.',
    exampleCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int age = 20;\n' +
      '        if (age >= 18) {\n' +
      '            System.out.println("Adult");\n' +
      '        } else {\n' +
      '            System.out.println("Minor");\n' +
      '        }\n' +
      '    }\n' +
      '}',
    exampleOutput: 'Adult',
    lineByLine: [
      {
        code: 'int age = 20;',
        explanation: 'Stores 20 inside age.'
      },
      {
        code: 'if (age >= 18) {',
        explanation: 'Checks if age is 18 or more (true here).'
      },
      {
        code: '    System.out.println("Adult");',
        explanation: 'Runs only when the if condition is true.'
      },
      {
        code: '} else {',
        explanation: 'Backup block when the if check is false.'
      },
      {
        code: '    System.out.println("Minor");',
        explanation: 'Runs only when age is below 18.'
      }
    ],
    starterCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int score = 70;\n' +
      '        if (score >= 40) {\n' +
      '            System.out.println("Pass");\n' +
      '        } else {\n' +
      '            System.out.println("Try again");\n' +
      '        }\n' +
      '    }\n' +
      '}\n',
    quiz: {
      question:
        'Which operator checks whether two numbers are equal?',
      options: ['=', '==', '=>', ';'],
      correctIndex: 1,
      explanation: 'Use == to compare values; = assigns a value.'
    }
  },
  {
    id: 'java-2',
    chapter: 'Chapter 1: Basics',
    title: 'Data Types & Conditions',
    xp: 70,
    content:
      'Java is statically typed: declare int, double, boolean, ' +
      'or String before assigning values. Put conditions like ' +
      'marks >= 50 inside if (...) to pick which branch runs. ' +
      'In the starter code below, printing x > 5 directly ' +
      'outputs true or false.',
    exampleCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int marks = 85;\n' +
      '        if (marks >= 50) {\n' +
      '            System.out.println("Passed");\n' +
      '        } else {\n' +
      '            System.out.println("Failed");\n' +
      '        }\n' +
      '    }\n' +
      '}',
    exampleOutput: 'Passed',
    lineByLine: [
      {
        code: 'int marks = 85;',
        explanation: 'Creates an integer variable named marks.'
      },
      {
        code: 'if (marks >= 50) {',
        explanation: 'Checks if marks is at least 50.'
      },
      {
        code: 'else { ... }',
        explanation: 'Runs if marks is below 50.'
      }
    ],
    starterCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int x = 10;\n' +
      '        System.out.println(x > 5);\n' +
      '    }\n' +
      '}\n',
    quiz: {
      question: 'Which type stores true/false in Java?',
      options: ['bool', 'boolean', 'bit', 'flag'],
      correctIndex: 1,
      explanation: 'Java uses the full keyword boolean.'
    }
  },
  {
    id: 'java-b4',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'Repeating Tasks with while Loops',
    xp: 60,
    content:
      'A while loop repeats a block of code as long as its ' +
      'condition stays true. Always update your counter inside ' +
      'the loop (like count = count + 1;). If the condition ' +
      'never becomes false, the loop gets stuck repeating ' +
      'forever (an infinite loop).',
    exampleCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int count = 1;\n' +
      '        while (count <= 3) {\n' +
      '            System.out.println("Step " + count);\n' +
      '            count = count + 1;\n' +
      '        }\n' +
      '    }\n' +
      '}',
    exampleOutput: 'Step 1\nStep 2\nStep 3',
    lineByLine: [
      {
        code: 'int count = 1;',
        explanation: 'Starts the counter at 1 before looping.'
      },
      {
        code: 'while (count <= 3) {',
        explanation: 'Keeps looping as long as count is 3 or less.'
      },
      {
        code: '    System.out.println("Step " + count);',
        explanation: 'Prints the current step number each round.'
      },
      {
        code: '    count = count + 1;',
        explanation: 'Increases count so the loop can end.'
      }
    ],
    starterCode:
      'public class Main {\n' +
      '    public static void main(String[] args) {\n' +
      '        int count = 1;\n' +
      '        while (count <= 5) {\n' +
      '            System.out.println("Count is " + count);\n' +
      '            count = count + 1;\n' +
      '        }\n' +
      '    }\n' +
      '}\n',
    quiz: {
      question: 'What happens if a while condition never becomes false?',
      options: [
        'The loop stops after 10 tries',
        'The loop never runs',
        'The loop repeats forever (infinite loop)',
        'Java adds the missing condition'
      ],
      correctIndex: 2,
      explanation:
        'A while loop only stops when its condition becomes false.'
    }
  }
];
