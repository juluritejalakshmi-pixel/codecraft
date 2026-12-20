export const COURSE_LESSONS = {
  python: [
    {
      id: 'py-1',
      chapter: 'Chapter 1: Getting Started',
      title: 'Hello, World & Output',
      xp: 50,
      content: 'In Python, use the `print()` function to display text or values to the console. Python does not need semicolons at the end of lines.',
      starterCode: '# Print a welcome message\nprint("Hello, Python!")\n',
      quiz: {
        question: 'Which function outputs text to the console in Python?',
        options: ['echo()', 'print()', 'console.log()', 'printf()'],
        correctIndex: 1,
        explanation: 'print() is Python\'s built-in function for displaying output.'
      }
    },
    {
      id: 'py-2',
      chapter: 'Chapter 1: Getting Started',
      title: 'Variables & f-Strings',
      xp: 60,
      content: 'Python detects variable types automatically. Prefix a string with `f` to embed variables directly inside curly braces `{}`.',
      starterCode: 'name = "Coder"\nlevel = 1\nprint(f"{name} is at level {level}")\n',
      quiz: {
        question: 'What is the output of f"{2 + 3}"?',
        options: ['{2 + 3}', '2 + 3', '5', 'Error'],
        correctIndex: 2,
        explanation: 'f-strings evaluate expressions inside {} and insert the result.'
      }
    },
    {
      id: 'py-3',
      chapter: 'Chapter 2: Control Flow',
      title: 'For Loops & range()',
      xp: 75,
      content: 'Use `for i in range(n):` to repeat an indented block of code `n` times, starting from 0 up to `n - 1`.',
      starterCode: 'for i in range(1, 6):\n    print(f"Step {i}")\n',
      quiz: {
        question: 'How many numbers does range(1, 5) generate?',
        options: ['3', '4', '5', '6'],
        correctIndex: 1,
        explanation: 'range(1, 5) produces 1, 2, 3, and 4 (stopping before 5).'
      }
    }
  ],
  c: [
    {
      id: 'c-1',
      chapter: 'Chapter 1: C Basics',
      title: 'Structure of a C Program',
      xp: 60,
      content: 'Every C program starts execution inside `main()`. Include `<stdio.h>` to use `printf()` for output.',
      starterCode: '#include <stdio.h>\n\nint main() {\n    printf("Hello, C!\\n");\n    return 0;\n}\n',
      quiz: {
        question: 'Which header file provides printf()?',
        options: ['<math.h>', '<stdio.h>', '<string.h>', '<stdlib.h>'],
        correctIndex: 1,
        explanation: 'stdio.h stands for Standard Input Output header.'
      }
    },
    {
      id: 'c-2',
      chapter: 'Chapter 1: C Basics',
      title: 'Variables & Format Specifiers',
      xp: 70,
      content: 'Use `%d` for integers, `%f` for floats, and `%s` for strings inside `printf()`.',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int score = 95;\n    printf("Score: %d\\n", score);\n    return 0;\n}\n',
      quiz: {
        question: 'Which specifier prints an int in C?',
        options: ['%s', '%c', '%d', '%f'],
        correctIndex: 2,
        explanation: '%d formats signed decimal integers.'
      }
    }
  ],
  cpp: [
    {
      id: 'cpp-1',
      chapter: 'Chapter 1: C++ Basics',
      title: 'Console Output with cout',
      xp: 60,
      content: 'C++ uses `<iostream>` and `std::cout <<` to print output cleanly without format specifiers.',
      starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, C++!" << endl;\n    return 0;\n}\n',
      quiz: {
        question: 'Which operator is used with cout?',
        options: ['>>', '<<', '->', '::'],
        correctIndex: 1,
        explanation: 'The insertion operator (<<) sends data to cout.'
      }
    },
    {
      id: 'cpp-2',
      chapter: 'Chapter 1: C++ Basics',
      title: 'Loops & Conditions',
      xp: 75,
      content: 'Combine `for` loops with `if` checks to filter values efficiently.',
      starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i % 2 == 0) cout << i << " is even" << endl;\n    }\n    return 0;\n}\n',
      quiz: {
        question: 'What does i % 2 == 0 check?',
        options: ['i is prime', 'i is negative', 'i is even', 'i equals 2'],
        correctIndex: 2,
        explanation: 'Modulo 2 equals 0 whenever a number is evenly divisible by 2.'
      }
    }
  ],
  java: [
    {
      id: 'java-1',
      chapter: 'Chapter 1: Java Basics',
      title: 'Classes & main Method',
      xp: 60,
      content: 'In Java, code lives inside a class. The entry point is `public static void main(String[] args)`.',
      starterCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}\n',
      quiz: {
        question: 'Which statement prints a line in Java?',
        options: ['print()', 'System.out.println()', 'console.log()', 'cout <<'],
        correctIndex: 1,
        explanation: 'System.out.println() outputs text followed by a newline.'
      }
    },
    {
      id: 'java-2',
      chapter: 'Chapter 1: Java Basics',
      title: 'Types & Loops',
      xp: 75,
      content: 'Java is statically typed—declare `int`, `double`, `boolean`, or `String` before using a variable.',
      starterCode: 'public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 5; i++) {\n            sum += i;\n        }\n        System.out.println("Sum: " + sum);\n    }\n}\n',
      quiz: {
        question: 'What is the sum of numbers from 1 to 5?',
        options: ['10', '12', '15', '20'],
        correctIndex: 2,
        explanation: '1 + 2 + 3 + 4 + 5 = 15.'
      }
    }
  ],
  html: [
    {
      id: 'html-1',
      chapter: 'Chapter 1: HTML Foundations',
      title: 'Headings & Paragraphs',
      xp: 50,
      content: 'HTML gives structure to web pages using semantic tags like `<h1>`, `<p>`, `<section>`, and `<button>`.',
      starterCode: '<h1>Welcome to CodeCraft</h1>\n<p>This is a live HTML preview!</p>\n<button>Click Me</button>\n',
      quiz: {
        question: 'Which tag represents the main page heading?',
        options: ['<head>', '<h1>', '<title>', '<header>'],
        correctIndex: 1,
        explanation: '<h1> is the highest-level visible heading on a page.'
      }
    },
    {
      id: 'html-2',
      chapter: 'Chapter 1: HTML Foundations',
      title: 'Lists & Links',
      xp: 55,
      content: 'Use `<ul>` and `<li>` for bullet lists, and `<a href="...">` for hyperlinks.',
      starterCode: '<h3>Learning Checklist</h3>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>\n',
      quiz: {
        question: 'Which attribute sets a link destination?',
        options: ['src', 'href', 'link', 'url'],
        correctIndex: 1,
        explanation: 'The href attribute specifies the URL an anchor tag links to.'
      }
    }
  ],
  css: [
    {
      id: 'css-1',
      chapter: 'Chapter 1: Styling Essentials',
      title: 'Colors & Typography',
      xp: 50,
      content: 'Use CSS rules inside `<style>` to control colors, fonts, padding, and borders.',
      starterCode: '<style>\n  .card { background: #1e293b; color: #f8fafc; padding: 16px; border-radius: 12px; }\n  .title { color: #38bdf8; margin: 0 0 6px; }\n</style>\n<div class="card">\n  <h2 class="title">Styled Card</h2>\n  <p style="margin:0;">Clean modern CSS.</p>\n</div>\n',
      quiz: {
        question: 'Which CSS property sets the text color?',
        options: ['text-color', 'font-color', 'color', 'foreground'],
        correctIndex: 2,
        explanation: 'The color property sets the foreground text color.'
      }
    },
    {
      id: 'css-2',
      chapter: 'Chapter 2: Layouts',
      title: 'Flexbox Alignment',
      xp: 65,
      content: 'Flexbox makes centering and spacing items easy with `display: flex`, `gap`, and `justify-content`.',
      starterCode: '<style>\n  .row { display: flex; gap: 10px; }\n  .box { flex: 1; background: #6366f1; color: white; padding: 14px; border-radius: 8px; text-align: center; }\n</style>\n<div class="row">\n  <div class="box">One</div>\n  <div class="box">Two</div>\n  <div class="box">Three</div>\n</div>\n',
      quiz: {
        question: 'Which property adds space between flex items?',
        options: ['gap', 'border', 'float', 'display'],
        correctIndex: 0,
        explanation: 'gap controls the spacing between flex or grid children.'
      }
    }
  ],
  javascript: [
    {
      id: 'js-1',
      chapter: 'Chapter 1: JS Fundamentals',
      title: 'Variables & console.log',
      xp: 50,
      content: 'Use `const` for values that do not change and `let` for values that can be reassigned.',
      starterCode: 'const platform = "CodeCraft";\nlet xp = 50;\nconsole.log(platform, "XP:", xp);\n',
      quiz: {
        question: 'Which keyword declares a constant variable?',
        options: ['var', 'let', 'const', 'static'],
        correctIndex: 2,
        explanation: 'const prevents reassigning the variable reference.'
      }
    },
    {
      id: 'js-2',
      chapter: 'Chapter 2: Functions & Arrays',
      title: 'Arrow Functions & map()',
      xp: 70,
      content: 'Use `map()` with an arrow function to transform every item in an array cleanly.',
      starterCode: 'const nums = [1, 2, 3, 4];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled);\n',
      quiz: {
        question: 'What does [1, 2, 3].map(x => x + 1) return?',
        options: ['[1, 2, 3]', '[2, 3, 4]', '6', 'undefined'],
        correctIndex: 1,
        explanation: 'map() returns a new array with each element transformed.'
      }
    }
  ]
};
