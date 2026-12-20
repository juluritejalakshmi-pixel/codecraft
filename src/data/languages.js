export const LANGUAGES = [
  {
    slug: 'python',
    name: 'Python',
    monaco: 'python',
    level: 'Beginner',
    color: '#3776ab',
    description: 'Master automation, logic, and data structures with clean syntax.',
    starterCode: 'print("Hello, CodeCraft!")\n'
  },
  {
    slug: 'c',
    name: 'C',
    monaco: 'c',
    level: 'Intermediate',
    color: '#94a3b8',
    description: 'Understand memory, pointers, and how computers execute code.',
    starterCode: '#include <stdio.h>\n\nint main() {\n    printf("Hello, C!\\n");\n    return 0;\n}\n'
  },
  {
    slug: 'cpp',
    name: 'C++',
    monaco: 'cpp',
    level: 'Intermediate',
    color: '#00599c',
    description: 'Build high-performance apps with OOP and the STL.',
    starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, C++!" << endl;\n    return 0;\n}\n'
  },
  {
    slug: 'java',
    name: 'Java',
    monaco: 'java',
    level: 'Beginner',
    color: '#f89820',
    description: 'Learn object-oriented programming for enterprise and Android.',
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}\n'
  },
  {
    slug: 'html',
    name: 'HTML',
    monaco: 'html',
    level: 'Beginner',
    color: '#e34f26',
    description: 'Structure modern, accessible web pages from scratch.',
    starterCode: '<h1>Hello, Web!</h1>\n<p>Start building with HTML.</p>\n'
  },
  {
    slug: 'css',
    name: 'CSS',
    monaco: 'css',
    level: 'Beginner',
    color: '#1572b6',
    description: 'Design responsive layouts with Flexbox, Grid, and animations.',
    starterCode: '<style>\n  h1 { color: #06b6d4; font-family: sans-serif; }\n  p { color: #334155; }\n</style>\n<h1>Styled with CSS</h1>\n<p>Edit the color and tap Run.</p>\n'
  },
  {
    slug: 'javascript',
    name: 'JavaScript',
    monaco: 'javascript',
    level: 'Beginner',
    color: '#f7df1e',
    description: 'Add interactivity, logic, and dynamic features to the web.',
    starterCode: 'console.log("Hello, JavaScript!");\n'
  }
];

export const getLanguageBySlug = (slug) =>
  LANGUAGES.find((l) => l.slug === slug) || LANGUAGES[0];
