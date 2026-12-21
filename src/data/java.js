export const javaLessons = [
  {
    id: 'java-1',
    chapter: 'Chapter 1: Basics',
    title: 'Classes & main Method',
    xp: 60,
    content: "Every Java program runs inside a class. Execution begins at public static void main(String[] args).",
    exampleCode: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}",
    exampleOutput: "Hello, Java!",
    lineByLine: [
      { code: "public class Main {", explanation: "Declares the Main class container." },
      { code: "public static void main(String[] args) {", explanation: "Entry point Java runs first." },
      { code: "System.out.println(\"Hello, Java!\");", explanation: "Prints a line of text to the console." }
    ],
    starterCode: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}\n",
    quiz: {
      question: "Which statement prints a line in Java?",
      options: ["print()", "System.out.println()", "console.log()", "cout <<"],
      correctIndex: 1,
      explanation: "System.out.println() prints text followed by a newline."
    }
  },
  {
    id: 'java-2',
    chapter: 'Chapter 1: Basics',
    title: 'Data Types & Conditions',
    xp: 70,
    content: "Java is statically typed: declare int, double, boolean, or String before assigning values.",
    exampleCode: "public class Main {\n    public static void main(String[] args) {\n        int marks = 85;\n        if (marks >= 50) {\n            System.out.println(\"Passed\");\n        } else {\n            System.out.println(\"Failed\");\n        }\n    }\n}",
    exampleOutput: "Passed",
    lineByLine: [
      { code: "int marks = 85;", explanation: "Creates an integer variable named marks." },
      { code: "if (marks >= 50) {", explanation: "Checks if marks is at least 50." },
      { code: "else { ... }", explanation: "Runs if marks is below 50." }
    ],
    starterCode: "public class Main {\n    public static void main(String[] args) {\n        int x = 10;\n        System.out.println(x > 5);\n    }\n}\n",
    quiz: {
      question: "Which type stores true/false in Java?",
      options: ["bool", "boolean", "bit", "flag"],
      correctIndex: 1,
      explanation: "Java uses the full keyword boolean."
    }
  },
  {
    id: 'java-3',
    chapter: 'Chapter 2: Loops & Arrays',
    title: 'For Loops & Arrays',
    xp: 75,
    content: "Use enhanced for-each loops to iterate cleanly over Java arrays.",
    exampleCode: "public class Main {\n    public static void main(String[] args) {\n        int[] nums = {2, 4, 6};\n        int sum = 0;\n        for (int n : nums) sum += n;\n        System.out.println(\"Sum: \" + sum);\n    }\n}",
    exampleOutput: "Sum: 12",
    lineByLine: [
      { code: "int[] nums = {2, 4, 6};", explanation: "Creates an integer array with 3 elements." },
      { code: "for (int n : nums) sum += n;", explanation: "Adds each element n in nums to sum." },
      { code: "System.out.println(\"Sum: \" + sum);", explanation: "Prints Sum: 12." }
    ],
    starterCode: "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) System.out.println(i);\n    }\n}\n",
    quiz: {
      question: "What is the output of {2, 4, 6} summed?",
      options: ["10", "12", "14", "6"],
      correctIndex: 1,
      explanation: "2 + 4 + 6 = 12."
    }
  },
  {
    id: 'java-4',
    chapter: 'Chapter 3: OOP',
    title: 'Classes, Methods & Objects',
    xp: 85,
    content: "Define helper methods and instantiate objects using the new keyword.",
    exampleCode: "class Greeter {\n    String greet(String name) {\n        return \"Hi, \" + name + \"!\";\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Greeter g = new Greeter();\n        System.out.println(g.greet(\"Java\"));\n    }\n}",
    exampleOutput: "Hi, Java!",
    lineByLine: [
      { code: "class Greeter {", explanation: "Defines a helper class." },
      { code: "Greeter g = new Greeter();", explanation: "Creates an instance using new." },
      { code: "System.out.println(g.greet(\"Java\"));", explanation: "Calls the method and prints Hi, Java!." }
    ],
    starterCode: "public class Main {\n    static int add(int a, int b) { return a + b; }\n    public static void main(String[] args) { System.out.println(add(3, 4)); }\n}\n",
    quiz: {
      question: "Which keyword creates a new object in Java?",
      options: ["create", "make", "new", "init"],
      correctIndex: 2,
      explanation: "new allocates and constructs a new object instance."
    }
  },
  {
    id: 'java-5',
    chapter: 'Chapter 4: Collections',
    title: 'ArrayList & Exceptions',
    xp: 90,
    content: "ArrayList is a resizable list from java.util. Wrap risky code in try / catch to handle exceptions.",
    exampleCode: "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> list = new ArrayList<>();\n        list.add(\"Python\");\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}",
    exampleOutput: "[Python, Java]",
    lineByLine: [
      { code: "import java.util.ArrayList;", explanation: "Imports ArrayList from Java's standard library." },
      { code: "ArrayList<String> list = new ArrayList<>();", explanation: "Creates a resizable list of strings." },
      { code: "list.add(\"Python\"); list.add(\"Java\");", explanation: "Adds two items to the list." }
    ],
    starterCode: "import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> a = new ArrayList<>();\n        a.add(10); System.out.println(a.size());\n    }\n}\n",
    quiz: {
      question: "Which package contains ArrayList?",
      options: ["java.io", "java.util", "java.math", "java.net"],
      correctIndex: 1,
      explanation: "ArrayList lives in java.util."
    }
  }
];
