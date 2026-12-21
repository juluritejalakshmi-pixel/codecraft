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
  },

  // --- New Challenge & Guided Mini-Projects ---

  {
    id: 'ch-c-swap',
    type: 'challenge',
    title: 'Swap Two Numbers',
    language: 'c',
    difficulty: 'Easy',
    xp: 100,
    prompt: 'Swap the values of a (12) and b (29) using a temporary variable, then print them separated by a space.',
    steps: [
      'Create a temporary int variable to hold a.',
      'Assign b to a, then assign the temporary value to b.',
      'Print the updated values using printf.'
    ],
    hint: 'int temp = a; a = b; b = temp;',
    starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 12, b = 29;\n\n    // TODO: Swap a and b using a temp variable\n\n    printf("%d %d\\n", a, b);\n    return 0;\n}\n',
    expectedOutput: '29 12'
  },
  {
    id: 'mp-c-temp',
    type: 'mini-project',
    title: 'Mini-Project: Temperature Converter',
    language: 'c',
    difficulty: 'Medium',
    xp: 200,
    prompt: 'Build a C temperature report for 0, 25, and 100 Celsius. Step 1: Finish toFahrenheit(int c) using (c * 9 / 5) + 32. Step 2: Loop over temps and convert each value. Step 3: Print each result as C=F joined by " | ".',
    steps: [
      'Implement toFahrenheit(int c) returning (c * 9 / 5) + 32.',
      'Loop through temps[] and call toFahrenheit(temps[i]).',
      'Print " | " between entries in the format 0C=32F | 25C=77F | 100C=212F.'
    ],
    hint: 'Use if (i > 0) printf(" | "); before printf("%dC=%dF", temps[i], f); inside the loop.',
    starterCode: '#include <stdio.h>\n\nint toFahrenheit(int c) {\n    // TODO: Step 1 - Return (c * 9 / 5) + 32\n    return 0;\n}\n\nint main() {\n    int temps[] = {0, 25, 100};\n    int count = 3;\n\n    for (int i = 0; i < count; i++) {\n        // TODO: Step 2 - Convert temps[i] to Fahrenheit\n        int f = 0;\n\n        // TODO: Step 3 - Print " | " when i > 0, then "%dC=%dF"\n    }\n    printf("\\n");\n    return 0;\n}\n',
    expectedOutput: '0C=32F | 25C=77F | 100C=212F'
  },
  {
    id: 'mp-py-grades',
    type: 'mini-project',
    title: 'Mini-Project: Student Grade Analyzer',
    language: 'python',
    difficulty: 'Medium',
    xp: 200,
    prompt: 'Analyze [72, 88, 95, 64, 81]. Step 1: Compute the integer average. Step 2: Find the highest score. Step 3: Count how many scores are >= 80. Keep the final print format intact.',
    steps: [
      'Compute avg using integer division (//).',
      'Find the highest score using max().',
      'Count scores greater than or equal to 80.'
    ],
    hint: 'Use sum(scores) // len(scores), max(scores), and sum(1 for s in scores if s >= 80).',
    starterCode: 'scores = [72, 88, 95, 64, 81]\n\n# TODO: Step 1 - Integer average of scores\navg = 0\n\n# TODO: Step 2 - Highest score\nhighest = 0\n\n# TODO: Step 3 - Count of scores >= 80\npassed = 0\n\nprint(f"Avg: {avg} | High: {highest} | Pass: {passed}")\n',
    expectedOutput: 'Avg: 80 | High: 95 | Pass: 3'
  },
  {
    id: 'mp-py-expense',
    type: 'mini-project',
    title: 'Mini-Project: Expense Tracker Summary',
    language: 'python',
    difficulty: 'Hard',
    xp: 250,
    prompt: 'Group the expense tuples by category, compute the grand total, and find the highest-spending category and its amount.',
    steps: [
      'Loop through expenses and accumulate totals per category in a dict.',
      'Calculate the grand total across all expenses.',
      'Find top_category and top_amount from totals.'
    ],
    hint: 'totals[cat] = totals.get(cat, 0) + amount, then top_category = max(totals, key=totals.get).',
    starterCode: 'expenses = [\n    ("Food", 120),\n    ("Travel", 80),\n    ("Food", 60),\n    ("Books", 150),\n    ("Travel", 40),\n]\n\ntotals = {}\ntotal = 0\ntop_category = ""\ntop_amount = 0\n\n# TODO: Step 1 - Sum amounts per category into totals\n\n# TODO: Step 2 - Compute total spent\n\n# TODO: Step 3 - Find top_category and top_amount\n\nprint(f"Total: {total} | Top: {top_category} ({top_amount})")\n',
    expectedOutput: 'Total: 450 | Top: Food (180)'
  },
  {
    id: 'mp-js-cart',
    type: 'mini-project',
    title: 'Mini-Project: Shopping Cart Checkout',
    language: 'javascript',
    difficulty: 'Medium',
    xp: 200,
    prompt: 'Calculate total item count and subtotal for the cart. Apply a 10% discount when subtotal >= 500 to get finalTotal.',
    steps: [
      'Loop through cart to sum totalItems (qty) and subtotal (price * qty).',
      'If subtotal >= 500, subtract 10% to calculate finalTotal.',
      'Leave the console.log format unchanged.'
    ],
    hint: 'finalTotal = subtotal >= 500 ? subtotal - subtotal * 0.1 : subtotal;',
    starterCode: 'const cart = [\n  { item: "Notebook", price: 50, qty: 2 },\n  { item: "Pen", price: 15, qty: 4 },\n  { item: "Bag", price: 400, qty: 1 }\n];\n\nlet totalItems = 0;\nlet subtotal = 0;\nlet finalTotal = 0;\n\n// TODO: Step 1 - Compute totalItems and subtotal\n\n// TODO: Step 2 - Apply 10% discount if subtotal >= 500\n\nconsole.log(`Items: ${totalItems} | Final: ${finalTotal}`);\n',
    expectedOutput: 'Items: 7 | Final: 504'
  },
  {
    id: 'mp-js-words',
    type: 'mini-project',
    title: 'Mini-Project: Word Frequency Counter',
    language: 'javascript',
    difficulty: 'Hard',
    xp: 250,
    prompt: 'Split text into words, count how often each word appears, compute uniqueCount, and identify topWord and topCount.',
    steps: [
      'Split text on spaces and count each word inside counts.',
      'Set uniqueCount to Object.keys(counts).length.',
      'Loop over counts to find topWord and topCount.'
    ],
    hint: 'counts[word] = (counts[word] || 0) + 1;',
    starterCode: 'const text = "code learn build code practice learn code";\n\nconst counts = {};\nlet uniqueCount = 0;\nlet topWord = "";\nlet topCount = 0;\n\n// TODO: Step 1 - Split text and count occurrences in counts\n\n// TODO: Step 2 - Calculate uniqueCount\n\n// TODO: Step 3 - Find topWord and topCount\n\nconsole.log(`Unique: ${uniqueCount} | Top: ${topWord} (${topCount})`);\n',
    expectedOutput: 'Unique: 4 | Top: code (3)'
  },
  {
    id: 'mp-cpp-bank',
    type: 'mini-project',
    title: 'Mini-Project: Bank Account Simulator',
    language: 'cpp',
    difficulty: 'Medium',
    xp: 200,
    prompt: 'Start with balance = 1000 and process {500, -300, -1500, 200}. Decline any transaction that would push balance below 0 and count declined transactions.',
    steps: [
      'Loop through all 4 transactions in txns.',
      'If balance + t < 0, increment declined and skip updating balance.',
      'Otherwise add t to balance.'
    ],
    hint: 'Use for (int t : txns) with if (balance + t < 0) declined++; else balance += t;',
    starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int balance = 1000;\n    int declined = 0;\n    int txns[] = {500, -300, -1500, 200};\n\n    // TODO: Process each transaction; decline if balance would go negative\n\n    cout << "Balance: " << balance << " | Declined: " << declined << endl;\n    return 0;\n}\n',
    expectedOutput: 'Balance: 1400 | Declined: 1'
  },
  {
    id: 'mp-cpp-stats',
    type: 'mini-project',
    title: 'Mini-Project: Array Stats Dashboard',
    language: 'cpp',
    difficulty: 'Hard',
    xp: 250,
    prompt: 'Given {12, 4, 19, 8, 25, 16}, find the minimum, maximum, range (max - min), and count of numbers strictly greater than 10.',
    steps: [
      'Loop through nums to update minVal and maxVal.',
      'Increment above10 whenever nums[i] > 10.',
      'Calculate range = maxVal - minVal.'
    ],
    hint: 'Compare each nums[i] against minVal, maxVal, and 10 inside a single for loop.',
    starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int nums[] = {12, 4, 19, 8, 25, 16};\n    int n = 6;\n    int minVal = nums[0];\n    int maxVal = nums[0];\n    int above10 = 0;\n    int range = 0;\n\n    // TODO: Step 1 & 2 - Find minVal, maxVal, and count values > 10\n\n    // TODO: Step 3 - Compute range\n\n    cout << "Min: " << minVal << " | Max: " << maxVal << " | Range: " << range << " | Above10: " << above10 << endl;\n    return 0;\n}\n',
    expectedOutput: 'Min: 4 | Max: 25 | Range: 21 | Above10: 4'
  },
  {
    id: 'mp-java-salary',
    type: 'mini-project',
    title: 'Mini-Project: Employee Payroll Calculator',
    language: 'java',
    difficulty: 'Medium',
    xp: 200,
    prompt: 'An employee works 45 hours at rate 200/hr. First 40 hours pay regular rate; hours above 40 pay 1.5x rate. Compute regularPay, overtimePay, and totalPay.',
    steps: [
      'Compute regularHours = Math.min(hours, 40) and multiply by rate.',
      'Compute overtimeHours = Math.max(hours - 40, 0) and pay at (rate * 3) / 2.',
      'Add regularPay and overtimePay to get totalPay.'
    ],
    hint: 'Use integer math (rate * 3) / 2 so overtime rate is 300 with no decimal.',
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        int hours = 45;\n        int rate = 200;\n        int regularPay = 0;\n        int overtimePay = 0;\n        int totalPay = 0;\n\n        // TODO: Step 1 - Calculate regularPay (up to 40 hours)\n\n        // TODO: Step 2 - Calculate overtimePay (hours > 40 at 1.5x rate)\n\n        // TODO: Step 3 - Calculate totalPay\n\n        System.out.println("Regular: " + regularPay + " | Overtime: " + overtimePay + " | Total: " + totalPay);\n    }\n}\n',
    expectedOutput: 'Regular: 8000 | Overtime: 1500 | Total: 9500'
  },
  {
    id: 'mp-java-library',
    type: 'mini-project',
    title: 'Mini-Project: Library Checkout Tracker',
    language: 'java',
    difficulty: 'Hard',
    xp: 250,
    prompt: 'Track a small library inventory: count available books (true), borrowed books (false), and total late fines at 10 per late day.',
    steps: [
      'Loop from 0 to titles.length - 1.',
      'Increment availableCount when available[i] is true, else borrowedCount.',
      'Add daysLate[i] * 10 to totalFines.'
    ],
    hint: 'You can track counts and fines inside a single for loop over i.',
    starterCode: 'public class Main {\n    public static void main(String[] args) {\n        String[] titles = {"Clean Code", "Algorithms", "Java Core", "Data Structures"};\n        boolean[] available = {true, false, true, false};\n        int[] daysLate = {0, 4, 0, 2};\n\n        int availableCount = 0;\n        int borrowedCount = 0;\n        int totalFines = 0;\n\n        // TODO: Count available/borrowed books and sum late fines (10 per late day)\n\n        System.out.println("Available: " + availableCount + " | Borrowed: " + borrowedCount + " | Fines: " + totalFines);\n    }\n}\n',
    expectedOutput: 'Available: 2 | Borrowed: 2 | Fines: 60'
  }
];
