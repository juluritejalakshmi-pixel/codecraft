export const CHALLENGES = [
  {
    id: 'ch-py-sum',
    title: 'Sum of First 10 Numbers',
    language: 'python',
    difficulty: 'Easy',
    xp: 100,
    prompt: 'Write a Python program that prints the sum of integers from 1 to 10.',
    starterCode: '# Print only the number\ntotal = sum(range(1, 11))\nprint(total)\n',
    expectedOutput: '55'
  },
  {
    id: 'ch-js-even',
    title: 'Count Even Numbers',
    language: 'javascript',
    difficulty: 'Easy',
    xp: 100,
    prompt: 'Log how many even numbers are in [3, 6, 9, 12, 15, 18].',
    starterCode: 'const nums = [3, 6, 9, 12, 15, 18];\n// Print only the count\nconst count = nums.filter(n => n % 2 === 0).length;\nconsole.log(count);\n',
    expectedOutput: '3'
  },
  {
    id: 'ch-cpp-fact',
    title: 'Factorial of 5',
    language: 'cpp',
    difficulty: 'Medium',
    xp: 150,
    prompt: 'Write a C++ program that calculates and prints 5! (factorial of 5).',
    starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int fact = 1;\n    for (int i = 1; i <= 5; i++) fact *= i;\n    cout << fact << endl;\n    return 0;\n}\n',
    expectedOutput: '120'
  },
  {
    id: 'ch-java-max',
    title: 'Max of Three Numbers',
    language: 'java',
    difficulty: 'Medium',
    xp: 150,
    prompt: 'Print the largest number among 14, 42, and 27 in Java.',
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        int a = 14, b = 42, c = 27;\n        int max = Math.max(a, Math.max(b, c));\n        System.out.println(max);\n    }\n}\n',
    expectedOutput: '42'
  }
];
