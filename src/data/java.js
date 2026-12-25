export const javaLessons = [
  {
    id: 'java-b1',
    chapter: 'Chapter 1: Basics',
    title: 'Comments & Semicolons',
    xp: 40,
    content: 'Java compiles code and ends statements with ;. Use // or /* */ for comments.',
    exampleCode: '// Comment\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println("Hi!");\n  }\n}',
    exampleOutput: 'Hi!',
    lineByLine: [
      { code: '// Comment', explanation: 'Ignored note in code.' },
      { code: 'System.out.println("Hi!");', explanation: 'Prints text and ends with ;.' }
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello!");\n  }\n}\n',
    quiz: {
      question: 'Which symbol ends statements in Java?',
      options: [':', ';', '.', ','],
      correctIndex: 1,
      explanation: 'Statements in Java end with a semicolon (;).'
    }
  },
  {
    id: 'java-1',
    chapter: 'Chapter 1: Basics',
    title: 'Classes & main Method',
    xp: 60,
    content: 'Every Java program runs inside a class. Execution begins at public static void main(String[] args).',
    exampleCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}',
    exampleOutput: 'Hello, Java!',
    lineByLine: [
      { code: 'public class Main {', explanation: 'Declares the Main class container.' },
      { code: 'public static void main(String[] args) {', explanation: 'Entry point Java runs first.' },
      { code: 'System.out.println("Hello, Java!");', explanation: 'Prints a line of text to the console.' }
    ],
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}\n',
    quiz: {
      question: 'Which statement prints a line in Java?',
      options: ['print()', 'System.out.println()', 'console.log()', 'cout <<'],
      correctIndex: 1,
      explanation: 'System.out.println() prints text followed by a newline.'
    }
  },
  {
    id: 'java-b2',
    chapter: 'Chapter 1: Basics',
    title: 'Variables & Simple Math',
    xp: 50,
    content: 'Declare types like int, double, and String before storing values.',
    exampleCode: 'public class Main {\n  public static void main(String[] args) {\n    int a = 10;\n    int b = 5;\n    System.out.println(a + b);\n  }\n}',
    exampleOutput: '15',
    lineByLine: [
      { code: 'int a = 10; int b = 5;', explanation: 'Stores two whole numbers.' },
      { code: 'System.out.println(a + b);', explanation: 'Adds a and b and prints 15.' }
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int x = 6;\n    System.out.println(x * 2);\n  }\n}\n',
    quiz: {
      question: 'Which keyword stores whole numbers in Java?',
      options: ['int', 'String', 'boolean', 'char'],
      correctIndex: 0,
      explanation: 'int holds integer (whole) numbers.'
    }
  },
  {
    id: 'java-2',
    chapter: 'Chapter 1: Basics',
    title: 'Data Types & Conditions',
    xp: 70,
    content: 'Java is statically typed: declare int, double, boolean, or String before assigning values.',
    exampleCode: 'public class Main {\n    public static void main(String[] args) {\n        int marks = 85;\n        if (marks >= 50) {\n            System.out.println("Passed");\n        } else {\n            System.out.println("Failed");\n        }\n    }\n}',
    exampleOutput: 'Passed',
    lineByLine: [
      { code: 'int marks = 85;', explanation: 'Creates an integer variable named marks.' },
      { code: 'if (marks >= 50) {', explanation: 'Checks if marks is at least 50.' },
      { code: 'else { ... }', explanation: 'Runs if marks is below 50.' }
    ],
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        int x = 10;\n        System.out.println(x > 5);\n    }\n}\n',
    quiz: {
      question: 'Which type stores true/false in Java?',
      options: ['bool', 'boolean', 'bit', 'flag'],
      correctIndex: 1,
      explanation: 'Java uses the full keyword boolean.'
    }
  },
  {
    id: 'java-b3',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'while Loops',
    xp: 60,
    content: 'A while loop repeats while its condition is true. Update your counter inside the loop.',
    exampleCode: 'public class Main {\n  public static void main(String[] args) {\n    int n = 1;\n    while (n <= 3) {\n      System.out.println(n);\n      n++;\n    }\n  }\n}',
    exampleOutput: '1\n2\n3',
    lineByLine: [
      { code: 'while (n <= 3) {', explanation: 'Repeats while n is 3 or less.' },
      { code: 'n++;', explanation: 'Adds 1 to n each round.' }
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    int n = 1;\n    while (n <= 2) { System.out.println(n); n++; }\n  }\n}\n',
    quiz: {
      question: 'What does n++ do in a loop?',
      options: ['Adds 1 to n', 'Subtracts 1 from n', 'Stops the loop', 'Prints n'],
      correctIndex: 0,
      explanation: 'n++ increases n by 1.'
    }
  },
  {
    id: 'java-3',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'For Loops & Arrays',
    xp: 75,
    content: 'Use enhanced for-each loops to iterate cleanly over Java arrays.',
    exampleCode: 'public class Main {\n    public static void main(String[] args) {\n        int[] nums = {2, 4, 6};\n        int sum = 0;\n        for (int n : nums) sum += n;\n        System.out.println("Sum: " + sum);\n    }\n}',
    exampleOutput: 'Sum: 12',
    lineByLine: [
      { code: 'int[] nums = {2, 4, 6};', explanation: 'Creates an integer array with 3 elements.' },
      { code: 'for (int n : nums) sum += n;', explanation: 'Adds each element n in nums to sum.' },
      { code: 'System.out.println("Sum: " + sum);', explanation: 'Prints Sum: 12.' }
    ],
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) System.out.println(i);\n    }\n}\n',
    quiz: {
      question: 'What is the output of {2, 4, 6} summed?',
      options: ['10', '12', '14', '6'],
      correctIndex: 1,
      explanation: '2 + 4 + 6 = 12.'
    }
  },
  {
    id: 'java-b4',
    chapter: 'Chapter 3: OOP',
    title: 'Methods & return',
    xp: 65,
    content: 'Methods group reusable steps and can return a value using return.',
    exampleCode: 'public class Main {\n  static int add(int a, int b) { return a + b; }\n  public static void main(String[] args) {\n    System.out.println(add(2, 3));\n  }\n}',
    exampleOutput: '5',
    lineByLine: [
      { code: 'static int add(int a, int b)', explanation: 'Method taking two ints and returning an int.' },
      { code: 'return a + b;', explanation: 'Sends the sum back to the caller.' }
    ],
    starterCode: 'public class Main {\n  static int mul(int a, int b) { return a * b; }\n  public static void main(String[] args) { System.out.println(mul(3, 4)); }\n}\n',
    quiz: {
      question: 'Which keyword sends a value back from a method?',
      options: ['return', 'send', 'give', 'out'],
      correctIndex: 0,
      explanation: 'return passes the result back from a method.'
    }
  },
  {
    id: 'java-4',
    chapter: 'Chapter 3: OOP',
    title: 'Classes, Methods & Objects',
    xp: 85,
    content: 'Define helper methods and instantiate objects using the new keyword.',
    exampleCode: 'class Greeter {\n    String greet(String name) {\n        return "Hi, " + name + "!";\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Greeter g = new Greeter();\n        System.out.println(g.greet("Java"));\n    }\n}',
    exampleOutput: 'Hi, Java!',
    lineByLine: [
      { code: 'class Greeter {', explanation: 'Defines a helper class.' },
      { code: 'Greeter g = new Greeter();', explanation: 'Creates an instance using new.' },
      { code: 'System.out.println(g.greet("Java"));', explanation: 'Calls the method and prints Hi, Java!.' }
    ],
    starterCode: 'public class Main {\n    static int add(int a, int b) { return a + b; }\n    public static void main(String[] args) { System.out.println(add(3, 4)); }\n}\n',
    quiz: {
      question: 'Which keyword creates a new object in Java?',
      options: ['create', 'make', 'new', 'init'],
      correctIndex: 2,
      explanation: 'new allocates and constructs a new object instance.'
    }
  },
  {
    id: 'java-b5',
    chapter: 'Chapter 4: Collections',
    title: 'Safe Code with try / catch',
    xp: 75,
    content: 'Use try and catch to handle runtime errors without crashing.',
    exampleCode: 'public class Main {\n  public static void main(String[] args) {\n    try {\n      System.out.println(10 / 0);\n    } catch (ArithmeticException e) {\n      System.out.println("Error");\n    }\n  }\n}',
    exampleOutput: 'Error',
    lineByLine: [
      { code: 'try { ... }', explanation: 'Runs risky code that might throw an exception.' },
      { code: 'catch (ArithmeticException e)', explanation: 'Handles divide-by-zero errors safely.' }
    ],
    starterCode: 'public class Main {\n  public static void main(String[] args) {\n    try { System.out.println(10 / 2); } catch (Exception e) { System.out.println("Err"); }\n  }\n}\n',
    quiz: {
      question: 'Which block catches errors in Java?',
      options: ['catch', 'rescue', 'except', 'fix'],
      correctIndex: 0,
      explanation: 'Java uses try / catch to handle exceptions.'
    }
  },
  {
    id: 'java-5',
    chapter: 'Chapter 4: Collections',
    title: 'ArrayList & Exceptions',
    xp: 90,
    content: 'ArrayList is a resizable list from java.util. Wrap risky code in try / catch to handle exceptions.',
    exampleCode: 'import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> list = new ArrayList<>();\n        list.add("Python");\n        list.add("Java");\n        System.out.println(list);\n    }\n}',
    exampleOutput: '[Python, Java]',
    lineByLine: [
      { code: 'import java.util.ArrayList;', explanation: 'Imports ArrayList from Java standard library.' },
      { code: 'ArrayList<String> list = new ArrayList<>();', explanation: 'Creates a resizable list of strings.' },
      { code: 'list.add("Python"); list.add("Java");', explanation: 'Adds two items to the list.' }
    ],
    starterCode: 'import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(10); System.out.println(a.size());\n    }\n}\n',
    quiz: {
      question: 'Which package contains ArrayList?',
      options: ['java.io', 'java.util', 'java.math', 'java.net'],
      correctIndex: 1,
      explanation: 'ArrayList lives in java.util.'
    }
  },
  {
    id: 'java-project',
    chapter: 'Chapter 6: Guided Mini-Project',
    title: 'Mini-Project: Build a Student Roster',
    xp: 120,
    content: 'Combine arrays or ArrayList, loops, classes, and methods to manage a small student roster.',
    isMiniProject: true,
    projectSteps: [
      { title: 'Create a Student class', detail: 'Store name and score fields.' },
      { title: 'Build the roster', detail: 'Use an ArrayList to hold Student objects.' },
      { title: 'Add students', detail: 'Create objects and add them to the list.' },
      { title: 'Calculate an average', detail: 'Loop through scores and sum them.' },
      { title: 'Print the roster', detail: 'Display every student with a formatted result.' }
    ],
    exampleCode: 'import java.util.ArrayList;\npublic class Main {\n  static class Student { String name; int xp; Student(String n,int x){name=n;xp=x;} }\n  public static void main(String[] args) {\n    ArrayList<Student> roster = new ArrayList<>();\n    roster.add(new Student("Asha", 120));\n    for (Student s : roster) System.out.println(s.name + ": " + s.xp);\n  }\n}',
    exampleOutput: 'Asha: 120',
    lineByLine: [
      { code: 'static class Student', explanation: 'Defines the data shape for a student.' },
      { code: 'ArrayList<Student> roster', explanation: 'Creates a resizable roster of Student objects.' },
      { code: 'for (Student s : roster)', explanation: 'Loops through each student.' }
    ],
    starterCode: 'import java.util.ArrayList;\npublic class Main {\n  public static void main(String[] args) {\n    // Build your roster here\n  }\n}\n',
    quiz: {
      type: 'prediction',
      drillType: 'prediction',
      code: 'int[] nums = {2, 4, 6};\nSystem.out.println(nums.length);',
      question: 'What will this Java code print?',
      acceptedAnswers: ['3'],
      correctIndex: 0,
      options: ['2', '3', '6', '12'],
      explanation: 'The array has three elements, so length is 3.'
    }
  }
];
