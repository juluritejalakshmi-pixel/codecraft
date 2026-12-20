export const COURSE_LESSONS = {
  python: [
    {
      id: 'py-1',
      chapter: 'Chapter 1: Getting Started',
      title: 'Hello, World & Output',
      xp: 50,
      content: 'In Python, a program runs from top to bottom. Whenever you want to show text or a calculation on the screen, you use the built-in print() function. Text must be wrapped in quotes so Python knows it is a string and not a command.',
      exampleCode: `message = "Hello, Python!"
year = 2026
print(message)
print("Welcome to coding in", year)`,
      lineByLine: [
        { code: 'message = "Hello, Python!"', explanation: 'Creates a variable named message and stores the text "Hello, Python!" inside it.' },
        { code: 'year = 2026', explanation: 'Creates a variable named year and stores the number 2026 (no quotes needed for numbers).' },
        { code: 'print(message)', explanation: 'Displays the value stored inside message on the screen.' },
        { code: 'print("Welcome to coding in", year)', explanation: 'Prints multiple items separated by a space using a comma.' }
      ],
      starterCode: 'message = "Hello, Python!"\nprint(message)\n',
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
      content: 'Variables store data you can reuse later. An f-string starts with the letter f before the opening quote, letting you put variables or math right inside curly braces {}.',
      exampleCode: `name = "Coder"
score = 18
bonus = 2
print(f"{name} scored {score + bonus} points!")`,
      lineByLine: [
        { code: 'name = "Coder"', explanation: 'Stores a string (text) in the variable name.' },
        { code: 'score = 18', explanation: 'Stores the integer 18 in score.' },
        { code: 'bonus = 2', explanation: 'Stores the integer 2 in bonus.' },
        { code: 'print(f"{name} scored {score + bonus} points!")', explanation: 'Replaces {name} with Coder, calculates score + bonus (20), and prints the full sentence.' }
      ],
      starterCode: 'name = "Coder"\nscore = 18\nprint(f"{name} scored {score} points!")\n',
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
      content: 'A for loop repeats code automatically so you do not have to copy-paste lines. range(start, stop) generates numbers starting at start and stopping right before stop.',
      exampleCode: `total = 0
for i in range(1, 5):
    total = total + i
    print(f"Added {i}, total is {total}")`,
      lineByLine: [
        { code: 'total = 0', explanation: 'Starts a running total at 0 before the loop begins.' },
        { code: 'for i in range(1, 5):', explanation: 'Repeats the indented lines with i equal to 1, 2, 3, and 4 (stops before 5).' },
        { code: '    total = total + i', explanation: 'Adds the current value of i to total on each pass.' },
        { code: '    print(f"Added {i}, total is {total}")', explanation: 'Shows the progress after each addition.' }
      ],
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
      content: 'C is a compiled language where every program starts running inside the main() function. To use printf() for output, you must include the standard input/output header file <stdio.h>.',
      exampleCode: `#include <stdio.h>

int main() {
    printf("Hello, C!\\n");
    return 0;
}`,
      lineByLine: [
        { code: '#include <stdio.h>', explanation: 'Imports the Standard Input/Output library so printf() is available.' },
        { code: 'int main() {', explanation: 'Declares the main function where execution begins and opens its code block.' },
        { code: '    printf("Hello, C!\\n");', explanation: 'Prints "Hello, C!" to the console; \\n moves to a new line.' },
        { code: '    return 0;', explanation: 'Tells the operating system the program finished successfully.' },
        { code: '}', explanation: 'Closes the main() function block.' }
      ],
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
      content: 'In C, every variable must declare its type (like int for whole numbers). When printing variables with printf(), use a placeholder called a format specifier such as %d for integers.',
      exampleCode: `#include <stdio.h>

int main() {
    int score = 95;
    printf("Score: %d\\n", score);
    return 0;
}`,
      lineByLine: [
        { code: '#include <stdio.h>', explanation: 'Loads printf() from the standard I/O library.' },
        { code: 'int main() {', explanation: 'Entry point of the program.' },
        { code: '    int score = 95;', explanation: 'Creates an integer variable named score and sets it to 95.' },
        { code: '    printf("Score: %d\\n", score);', explanation: 'Replaces %d with the integer value of score and prints it.' },
        { code: '    return 0; }', explanation: 'Ends main() cleanly.' }
      ],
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
      content: 'C++ builds on C and adds easier input/output using <iostream>. You send text or numbers to cout with the << insertion operator—no format specifiers needed.',
      exampleCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++!" << endl;
    return 0;
}`,
      lineByLine: [
        { code: '#include <iostream>', explanation: 'Includes the input/output stream library for cout.' },
        { code: 'using namespace std;', explanation: 'Lets you write cout and endl instead of std::cout and std::endl.' },
        { code: 'int main() {', explanation: 'Starts the main function where execution begins.' },
        { code: '    cout << "Hello, C++!" << endl;', explanation: 'Sends the text to the console and adds a newline with endl.' },
        { code: '    return 0; }', explanation: 'Signals successful program exit.' }
      ],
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
      content: 'Combine a for loop with an if statement to repeat a check over many numbers. The modulo operator (%) gives the remainder after division.',
      exampleCode: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i % 2 == 0) cout << i << " is even" << endl;
    }
    return 0;
}`,
      lineByLine: [
        { code: 'for (int i = 1; i <= 5; i++) {', explanation: 'Loops i from 1 through 5, adding 1 each time.' },
        { code: '    if (i % 2 == 0)', explanation: 'Checks if dividing i by 2 leaves remainder 0 (meaning i is even).' },
        { code: '        cout << i << " is even" << endl;', explanation: 'Prints only the even numbers (2 and 4).' },
        { code: '}', explanation: 'Closes the for loop.' }
      ],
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
      content: 'In Java, all code lives inside a class. When you run the program, Java looks for public static void main(String[] args) as the starting point.',
      exampleCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`,
      lineByLine: [
        { code: 'public class Main {', explanation: 'Defines a class named Main to hold the program.' },
        { code: '    public static void main(String[] args) {', explanation: 'The required starting method Java calls first.' },
        { code: '        System.out.println("Hello, Java!");', explanation: 'Prints text to the console and moves to a new line.' },
        { code: '    } }', explanation: 'Closes the main method and the Main class.' }
      ],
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
      content: 'Java is statically typed, meaning you declare each variable\'s type (int, double, String, boolean) before using it.',
      exampleCode: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i;
        }
        System.out.println("Sum: " + sum);
    }
}`,
      lineByLine: [
        { code: 'int sum = 0;', explanation: 'Creates an integer variable named sum initialized to 0.' },
        { code: 'for (int i = 1; i <= 5; i++) {', explanation: 'Repeats the loop for i = 1, 2, 3, 4, and 5.' },
        { code: '    sum += i;', explanation: 'Shorthand for sum = sum + i; adds each number to sum.' },
        { code: 'System.out.println("Sum: " + sum);', explanation: 'Joins the text "Sum: " with the final total (15) and prints it.' }
      ],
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
      content: 'HTML structures the content of a web page using opening and closing tags. Use <h1> for the main title, <p> for paragraphs, and <button> for clickable buttons.',
      exampleCode: `<h1>Welcome to CodeCraft</h1>
<p>This is a live HTML preview!</p>
<button>Click Me</button>`,
      lineByLine: [
        { code: '<h1>Welcome to CodeCraft</h1>', explanation: 'Creates the largest, most important visible heading on the page.' },
        { code: '<p>This is a live HTML preview!</p>', explanation: 'Creates a normal paragraph of text.' },
        { code: '<button>Click Me</button>', explanation: 'Adds a clickable button element.' }
      ],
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
      content: 'Group related items using an unordered list <ul> with list items <li>. Create clickable links with the <a> tag and its href attribute.',
      exampleCode: `<h3>Learning Checklist</h3>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>`,
      lineByLine: [
        { code: '<h3>Learning Checklist</h3>', explanation: 'Displays a smaller section heading above the list.' },
        { code: '<ul>', explanation: 'Starts a bulleted (unordered) list.' },
        { code: '  <li>HTML</li>', explanation: 'Each <li> tag creates one bullet item.' },
        { code: '</ul>', explanation: 'Closes the bulleted list.' }
      ],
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
      content: 'CSS controls how HTML elements look—colors, spacing, rounded corners, and fonts. Target elements by class name using a dot (like .card).',
      exampleCode: `<style>
  .card { background: #1e293b; color: #f8fafc; padding: 16px; border-radius: 12px; }
  .title { color: #38bdf8; margin: 0 0 6px; }
</style>
<div class="card">
  <h2 class="title">Styled Card</h2>
  <p>Clean modern CSS.</p>
</div>`,
      lineByLine: [
        { code: '.card { background: #1e293b; ... }', explanation: 'Styles any element with class="card" to have a dark background, white text, inner spacing, and rounded corners.' },
        { code: '.title { color: #38bdf8; ... }', explanation: 'Sets the heading color to light blue and adds 6px of space below it.' },
        { code: '<div class="card">', explanation: 'Creates a container box that receives the .card styles.' }
      ],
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
      content: 'Flexbox arranges items in a row or column cleanly. Set display: flex on the parent and use gap to control the space between children.',
      exampleCode: `<style>
  .row { display: flex; gap: 10px; }
  .box { flex: 1; background: #6366f1; color: white; padding: 14px; border-radius: 8px; }
</style>
<div class="row">
  <div class="box">One</div>
  <div class="box">Two</div>
</div>`,
      lineByLine: [
        { code: '.row { display: flex; gap: 10px; }', explanation: 'Turns .row into a horizontal flex container with 10px spacing between items.' },
        { code: '.box { flex: 1; ... }', explanation: 'Makes every box grow equally to fill the available row width.' },
        { code: '<div class="row">...</div>', explanation: 'Places the two boxes side by side.' }
      ],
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
      content: 'In JavaScript, use const for values that stay the same and let for values that change. Print output to the console using console.log().',
      exampleCode: `const platform = "CodeCraft";
let xp = 50;
xp = xp + 25;
console.log(platform, "XP:", xp);`,
      lineByLine: [
        { code: 'const platform = "CodeCraft";', explanation: 'Declares a constant variable whose value cannot be reassigned.' },
        { code: 'let xp = 50;', explanation: 'Declares a changeable variable starting at 50.' },
        { code: 'xp = xp + 25;', explanation: 'Updates xp to 75 by adding 25.' },
        { code: 'console.log(platform, "XP:", xp);', explanation: 'Prints: CodeCraft XP: 75.' }
      ],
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
      content: 'The map() method loops through an array and builds a brand-new array by applying an arrow function (n => ...) to every item.',
      exampleCode: `const nums = [1, 2, 3, 4];
const doubled = nums.map(n => n * 2);
console.log(doubled);`,
      lineByLine: [
        { code: 'const nums = [1, 2, 3, 4];', explanation: 'Creates an array containing four numbers.' },
        { code: 'const doubled = nums.map(n => n * 2);', explanation: 'Multiplies each number n by 2 and stores the new array [2, 4, 6, 8].' },
        { code: 'console.log(doubled);', explanation: 'Outputs [2, 4, 6, 8] to the console.' }
      ],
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
