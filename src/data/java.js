export const javaLessons = [
  {
    id: 'java-b1',
    chapter: 'Chapter 1: Absolute Basics',
    title: 'What Is Java, Comments & Semicolons',
    xp: 40,
    content:
      "Java is a popular language used for Android apps, web " +
      "backends, and large business software. Like C and C++, " +
      "Java compiles your code before running it. Every " +
      "statement ends with a semicolon ; so Java knows where " +
      "each instruction stops. Capitalization matters too: " +
      "Main and main are treated as different names. Write " +
      "hidden notes using // (one line) or /* ... */ " +
      "(multiple lines)—Java ignores them.",
    exampleCode:
      "// Single-line comment\n" +
      "/* Multi-line\n" +
      "   comment */\n" +
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        System.out.println(\"Welcome to Java!\");\n" +
      "    }\n" +
      "}",
    exampleOutput: "Welcome to Java!",
    lineByLine: [
      {
        code: "// Single-line comment",
        explanation: "Note ignored until the end of that line."
      },
      {
        code: "/* Multi-line ... */",
        explanation: "Note ignored across multiple lines."
      },
      {
        code: "public class Main { ... }",
        explanation: "Wrapper holding all code in this Java file."
      },
      {
        code: "System.out.println(\"Welcome to Java!\");",
        explanation: "Prints the text inside quotes; ends with ;."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        // Change the greeting below\n" +
      "        System.out.println(\"Hello, CodeCraft!\");\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which symbol ends most statements in Java?",
      options: [":", ";", ".", ","],
      correctIndex: 1,
      explanation: "Java uses a semicolon (;) to end statements."
    }
  },
  {
    id: 'java-1',
    chapter: 'Chapter 1: Basics',
    title: 'Classes & main Method',
    xp: 60,
    content:
      "Every Java program runs inside a class (here Main). " +
      "Execution begins at public static void main(String[] " +
      "args). Treat that header as your program's starting " +
      "door for now—later chapters explain classes and methods " +
      "step by step. Inside main(), System.out.println() " +
      "prints text and moves to a new line. Keep the capital " +
      "S in System and String.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        System.out.println(\"Hello, Java!\");\n" +
      "    }\n" +
      "}",
    exampleOutput: "Hello, Java!",
    lineByLine: [
      {
        code: "public class Main {",
        explanation: "Declares the Main class container."
      },
      {
        code: "public static void main(String[] args) {",
        explanation: "Entry point Java runs first."
      },
      {
        code: "System.out.println(\"Hello, Java!\");",
        explanation: "Prints a line of text to the console."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        System.out.println(\"Hello, Java!\");\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which statement prints a line in Java?",
      options: [
        "print()",
        "System.out.println()",
        "console.log()",
        "cout <<"
      ],
      correctIndex: 1,
      explanation:
        "System.out.println() prints text followed by a newline."
    }
  },
  {
    id: 'java-b2',
    chapter: 'Chapter 1: Basics',
    title: 'Variables, Types & Simple Math',
    xp: 50,
    content:
      "A variable is a labeled box that holds a value. Java " +
      "makes you name the type first: int (whole numbers), " +
      "double (decimals), boolean (true or false), char (one " +
      "letter in single quotes), and String (text in double " +
      "quotes—capital S). Do math with +, -, *, and / " +
      "(dividing two ints drops decimals). Using + with a " +
      "String joins text and values together.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int a = 10;\n" +
      "        int b = 5;\n" +
      "        double price = 9.5;\n" +
      "        String name = \"Java\";\n" +
      "        boolean isOpen = true;\n" +
      "        System.out.println(a + b);\n" +
      "        System.out.println(name + \" \" + price);\n" +
      "        System.out.println(isOpen);\n" +
      "    }\n" +
      "}",
    exampleOutput: "15\nJava 9.5\ntrue",
    lineByLine: [
      {
        code: "int a = 10; int b = 5;",
        explanation: "Two whole-number variables ready for math."
      },
      {
        code: "double price = 9.5;",
        explanation: "Stores a decimal number using double."
      },
      {
        code: "String name = \"Java\";",
        explanation: "Stores text inside double quotes (capital S)."
      },
      {
        code: "boolean isOpen = true;",
        explanation: "Stores true or false (lowercase)."
      },
      {
        code: "System.out.println(name + \" \" + price);",
        explanation: "Joins text, a space, and price into one line."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int x = 8;\n" +
      "        int y = 4;\n" +
      "        System.out.println(x + y);\n" +
      "        System.out.println(x * y);\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which type stores text in double quotes in Java?",
      options: ["int", "double", "String", "boolean"],
      correctIndex: 2,
      explanation: "String (with a capital S) holds text values."
    }
  },
  {
    id: 'java-b3',
    chapter: 'Chapter 1: Basics',
    title: 'Comparisons & if / else',
    xp: 55,
    content:
      "Programs make decisions using if and else. Put the " +
      "check inside round brackets ( ) and the lines to run " +
      "inside curly braces { }. Common comparisons are == " +
      "(equal to), != (not equal), >, <, >=, and <=. " +
      "Remember: a single = stores a value, while == compares " +
      "two numbers or booleans.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int age = 20;\n" +
      "        if (age >= 18) {\n" +
      "            System.out.println(\"Adult\");\n" +
      "        } else {\n" +
      "            System.out.println(\"Minor\");\n" +
      "        }\n" +
      "    }\n" +
      "}",
    exampleOutput: "Adult",
    lineByLine: [
      {
        code: "int age = 20;",
        explanation: "Stores 20 inside age."
      },
      {
        code: "if (age >= 18) {",
        explanation: "Checks if age is 18 or more (true here)."
      },
      {
        code: "    System.out.println(\"Adult\");",
        explanation: "Runs only when the if condition is true."
      },
      {
        code: "} else {",
        explanation: "Backup block when the if check is false."
      },
      {
        code: "    System.out.println(\"Minor\");",
        explanation: "Runs only when age is below 18."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int score = 70;\n" +
      "        if (score >= 40) {\n" +
      "            System.out.println(\"Pass\");\n" +
      "        } else {\n" +
      "            System.out.println(\"Try again\");\n" +
      "        }\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question:
        "Which operator checks whether two numbers are equal?",
      options: ["=", "==", "=>", ";"],
      correctIndex: 1,
      explanation: "Use == to compare values; = assigns a value."
    }
  },
  {
    id: 'java-2',
    chapter: 'Chapter 1: Basics',
    title: 'Data Types & Conditions',
    xp: 70,
    content:
      "Java is statically typed: declare int, double, boolean, " +
      "or String before assigning values. Put conditions like " +
      "marks >= 50 inside if (...) to pick which branch runs. " +
      "In the starter code below, printing x > 5 directly " +
      "outputs true or false.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int marks = 85;\n" +
      "        if (marks >= 50) {\n" +
      "            System.out.println(\"Passed\");\n" +
      "        } else {\n" +
      "            System.out.println(\"Failed\");\n" +
      "        }\n" +
      "    }\n" +
      "}",
    exampleOutput: "Passed",
    lineByLine: [
      {
        code: "int marks = 85;",
        explanation: "Creates an integer variable named marks."
      },
      {
        code: "if (marks >= 50) {",
        explanation: "Checks if marks is at least 50."
      },
      {
        code: "else { ... }",
        explanation: "Runs if marks is below 50."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int x = 10;\n" +
      "        System.out.println(x > 5);\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which type stores true/false in Java?",
      options: ["bool", "boolean", "bit", "flag"],
      correctIndex: 1,
      explanation: "Java uses the full keyword boolean."
    }
  },
  {
    id: 'java-b4',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'Repeating Tasks with while Loops',
    xp: 60,
    content:
      "A while loop repeats a block of code as long as its " +
      "condition stays true. Always update your counter inside " +
      "the loop (like count = count + 1;). If the condition " +
      "never becomes false, the loop gets stuck repeating " +
      "forever (an infinite loop).",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int count = 1;\n" +
      "        while (count <= 3) {\n" +
      "            System.out.println(\"Step \" + count);\n" +
      "            count = count + 1;\n" +
      "        }\n" +
      "    }\n" +
      "}",
    exampleOutput: "Step 1\nStep 2\nStep 3",
    lineByLine: [
      {
        code: "int count = 1;",
        explanation: "Starts the counter at 1 before looping."
      },
      {
        code: "while (count <= 3) {",
        explanation: "Checks if count is 3 or less each round."
      },
      {
        code: "System.out.println(\"Step \" + count);",
        explanation: "Prints the current step number."
      },
      {
        code: "count = count + 1;",
        explanation: "Increases count so the loop ends at Step 3."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int count = 1;\n" +
      "        while (count <= 3) {\n" +
      "            System.out.println(\"Round \" + count);\n" +
      "            count = count + 1;\n" +
      "        }\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question:
        "What happens if you forget count = count + 1; inside " +
        "while (count <= 3)?",
      options: [
        "It stops after 1 run",
        "It repeats forever (infinite loop)",
        "Java adds 1 automatically",
        "It prints 3 and stops"
      ],
      correctIndex: 1,
      explanation:
        "If count stays 1, count <= 3 remains true forever."
    }
  },
  {
    id: 'java-b5',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'Counting with for Loops',
    xp: 65,
    content:
      "A standard for loop puts the start (int i = 1), stop " +
      "check (i <= 3), and step (i++, shorthand for adding 1) " +
      "all on one line. Use it when you know how many times " +
      "you want a block of code to repeat.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        for (int i = 1; i <= 3; i++) {\n" +
      "            System.out.println(\"Count: \" + i);\n" +
      "        }\n" +
      "    }\n" +
      "}",
    exampleOutput: "Count: 1\nCount: 2\nCount: 3",
    lineByLine: [
      {
        code: "for (int i = 1; i <= 3; i++) {",
        explanation: "Counts i from 1 to 3, adding 1 each round."
      },
      {
        code: "i++",
        explanation: "Shorthand for i = i + 1."
      },
      {
        code: "System.out.println(\"Count: \" + i);",
        explanation: "Prints Count: 1, Count: 2, and Count: 3."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        for (int i = 1; i <= 4; i++) {\n" +
      "            System.out.println(i);\n" +
      "        }\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "What does i++ do at the end of a for loop step?",
      options: [
        "Subtracts 1 from i",
        "Adds 1 to i",
        "Doubles i",
        "Stops the loop"
      ],
      correctIndex: 1,
      explanation: "i++ increments i by 1 after each loop pass."
    }
  },
  {
    id: 'java-b6',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'Arrays: Storing Lists of Values',
    xp: 65,
    content:
      "An array stores multiple values of the same type under " +
      "one name using int[] and curly braces { }. Counting " +
      "(indexes) starts at 0—so in a 3-item array, the slots " +
      "are nums[0], nums[1], and nums[2]. Read nums.length to " +
      "find how many items are inside.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int[] nums = {10, 20, 30};\n" +
      "        System.out.println(\"First: \" + nums[0]);\n" +
      "        System.out.println(\"Last: \" + nums[2]);\n" +
      "        System.out.println(\"Count: \" + nums.length);\n" +
      "    }\n" +
      "}",
    exampleOutput: "First: 10\nLast: 30\nCount: 3",
    lineByLine: [
      {
        code: "int[] nums = {10, 20, 30};",
        explanation: "Creates an int array containing 3 numbers."
      },
      {
        code: "nums[0]",
        explanation: "Index 0 reads the first item (10)."
      },
      {
        code: "nums[2]",
        explanation: "Index 2 reads the third and last item (30)."
      },
      {
        code: "nums.length",
        explanation: "Gives the total count of items (3)."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int[] nums = {5, 10, 15};\n" +
      "        System.out.println(nums[1]);\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which index reads the first item in a Java array?",
      options: ["1", "0", "-1", "3"],
      correctIndex: 1,
      explanation: "Java arrays are zero-indexed, starting at 0."
    }
  },
  {
    id: 'java-3',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'For Loops & Arrays',
    xp: 75,
    content:
      "When you want to visit every item in an array without " +
      "managing an index variable i, use an enhanced for-each " +
      "loop: for (int n : nums). Writing sum += n; is shorthand " +
      "for sum = sum + n;.",
    exampleCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int[] nums = {2, 4, 6};\n" +
      "        int sum = 0;\n" +
      "        for (int n : nums) sum += n;\n" +
      "        System.out.println(\"Sum: \" + sum);\n" +
      "    }\n" +
      "}",
    exampleOutput: "Sum: 12",
    lineByLine: [
      {
        code: "int[] nums = {2, 4, 6};",
        explanation: "Creates an integer array with 3 elements."
      },
      {
        code: "for (int n : nums) sum += n;",
        explanation: "Adds each element n in nums to sum."
      },
      {
        code: "System.out.println(\"Sum: \" + sum);",
        explanation: "Prints Sum: 12."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        for (int i = 1; i <= 3; i++)\n" +
      "            System.out.println(i);\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "What is the output of {2, 4, 6} summed?",
      options: ["10", "12", "14", "6"],
      correctIndex: 1,
      explanation: "2 + 4 + 6 = 12."
    }
  },
  {
    id: 'java-b7',
    chapter: 'Chapter 3: OOP',
    title: 'Simple Methods & return',
    xp: 65,
    content:
      "A method is a named block of reusable code inside a " +
      "class. List the return type before the method name " +
      "(int sends back a whole number; void sends back " +
      "nothing). Marking a helper method static lets main() " +
      "call it directly without creating an object first.",
    exampleCode:
      "public class Main {\n" +
      "    static int add(int a, int b) {\n" +
      "        return a + b;\n" +
      "    }\n" +
      "\n" +
      "    public static void main(String[] args) {\n" +
      "        int result = add(4, 6);\n" +
      "        System.out.println(\"Sum: \" + result);\n" +
      "    }\n" +
      "}",
    exampleOutput: "Sum: 10",
    lineByLine: [
      {
        code: "static int add(int a, int b) {",
        explanation: "Method taking two ints and returning an int."
      },
      {
        code: "    return a + b;",
        explanation: "Sends the calculated sum back to main()."
      },
      {
        code: "int result = add(4, 6);",
        explanation: "Calls add(4, 6) and stores 10 in result."
      },
      {
        code: "System.out.println(\"Sum: \" + result);",
        explanation: "Prints Sum: 10."
      }
    ],
    starterCode:
      "public class Main {\n" +
      "    static int doubleNum(int n) {\n" +
      "        return n * 2;\n" +
      "    }\n" +
      "\n" +
      "    public static void main(String[] args) {\n" +
      "        System.out.println(doubleNum(5));\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which return type means a method sends back NO value?",
      options: ["int", "void", "String", "return"],
      correctIndex: 1,
      explanation: "void indicates a method returns nothing."
    }
  },
  {
    id: 'java-b8',
    chapter: 'Chapter 3: OOP',
    title: 'Understanding Objects & Classes',
    xp: 70,
    content:
      "A class is a blueprint describing what data and actions " +
      "something has—for instance, a Player with a name and " +
      "xp. An object (like p) is one real item built from " +
      "that blueprint using the new keyword. Read or set an " +
      "object's fields using a dot . (like p.name).",
    exampleCode:
      "class Player {\n" +
      "    String name;\n" +
      "    int xp;\n" +
      "}\n" +
      "\n" +
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Player p = new Player();\n" +
      "        p.name = \"Asha\";\n" +
      "        p.xp = 100;\n" +
      "        System.out.println(p.name + \": \" + p.xp);\n" +
      "    }\n" +
      "}",
    exampleOutput: "Asha: 100",
    lineByLine: [
      {
        code: "class Player {",
        explanation: "Defines a blueprint class named Player."
      },
      {
        code: "Player p = new Player();",
        explanation: "Uses new to create one Player object named p."
      },
      {
        code: "p.name = \"Asha\"; p.xp = 100;",
        explanation: "Uses dot notation to fill in p's fields."
      }
    ],
    starterCode:
      "class Book {\n" +
      "    String title;\n" +
      "}\n" +
      "\n" +
      "public class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Book b = new Book();\n" +
      "        b.title = \"Java Guide\";\n" +
      "        System.out.println(b.title);\n" +
      "    }\n" +
      "}\n",
    quiz: {
      question: "Which keyword creates an object from a class?",
      options: ["class", "new", "this", "static"],
      correctIndex: 1,
      explanation: "new builds a fresh object from the class blueprint."
    }
  }
];
