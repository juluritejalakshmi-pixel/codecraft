export const cLessons = [
  {
    id: 'c-1',
    chapter: 'Chapter 1: Basics',
    title: 'Structure of a C Program',
    xp: 60,
    content: "Every C program starts inside main(). Include <stdio.h> to use printf() for screen output.",
    exampleCode: "#include <stdio.h>\n\nint main() {\n    printf(\"Hello, C!\\n\");\n    return 0;\n}",
    exampleOutput: "Hello, C!",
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
    exampleOutput: "Age: 18, GPA: 3.85, Grade: A",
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
    exampleOutput: "1 odd\n2 even\n3 odd\n4 even",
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
    exampleOutput: "Sum: 60",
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
    exampleOutput: "Value: 42\nVia pointer: 42",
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
    exampleOutput: "Ravi: 92",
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
];
