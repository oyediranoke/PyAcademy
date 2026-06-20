// PyAcademy Course Curriculum & Application Controller

// 1. Modules Curriculum Data
const MODULES = [
  {
    id: 1,
    title: "Hello, Python!",
    tag: "Module 1",
    icon: "🐍",
    description: "Start coding with print(), messages, comments, and your first mini project.",
    xpValue: 60,
    badge: "Print Master",
    steps: [
      {
        type: "theory",
        title: "What is Coding?",
        body: "Coding means giving instructions to a computer. A computer is very fast, but it needs clear instructions. Python lets us write those instructions in a simple way.",
        code: "# This is a tiny Python instruction\nprint(\"Hello, coder!\")"
      },
      {
        type: "theory",
        title: "Meet print()",
        body: "The <code>print()</code> command shows words or numbers on the screen. It is usually the first Python command students learn.",
        code: "print(\"Hello, World!\")\nprint(\"Welcome to Python!\")"
      },
      {
        type: "quiz",
        title: "Checking print()",
        question: "Which of these correctly outputs 'Learn Python' on the screen?",
        options: ["show(\"Learn Python\")", "print(\"Learn Python\")", "output(\"Learn Python\")"],
        answerIndex: 1,
        hint: "Python uses the built-in function named print()."
      },
      {
        type: "theory",
        title: "Text Needs Quotes",
        body: "When we want Python to display words, we put the words inside quotation marks. The quoted words are called a string.",
        code: "print(\"My name is David\")\nprint(\"Python is fun\")"
      },
      {
        type: "blank",
        title: "Fill in the Blank",
        question: "Fill in the missing command to display 'Python is fun!'.",
        codeTemplate: "[blank](\"Python is fun!\")",
        answer: "print",
        hint: "The command starts with a p and uses parentheses."
      },
      {
        type: "theory",
        title: "Printing More Than One Line",
        body: "Every <code>print()</code> command can create a new line. This helps us build small messages and simple screens.",
        code: "print(\"I love coding\")\nprint(\"Python makes me creative\")\nprint(\"I can build projects\")"
      },
      {
        type: "code",
        title: "Write Your Code!",
        question: "Complete the code below to print the message 'I am coding!' to the terminal.",
        starterCode: "# Print 'I am coding!' below\n",
        expectedOutput: ["I am coding!"],
        hint: "Write: print(\"I am coding!\")"
      },
      {
        type: "theory",
        title: "Comments Are Notes",
        body: "A comment is a note for humans. Python ignores comments when it runs your code. Comments start with <code>#</code>.",
        code: "# This line is a note\nprint(\"The computer runs this line\")"
      },
      {
        type: "project",
        title: "Mini Project: My Introduction Card",
        question: "Create a simple introduction card. Print your name, age, favorite thing, and one sentence that says you are learning Python.",
        starterCode: "# My Introduction Card\n# Print 4 lines about yourself\n",
        expectedOutputCount: 4,
        requiredWords: ["Python"],
        hint: "Use four print() commands. Example: print(\"My name is David\")"
      },
      {
        type: "review",
        title: "Module 1 Review Challenge"
      }
    ]
  },
  {
    id: 2,
    title: "Variables, Input & Math",
    tag: "Module 2",
    icon: "📦",
    description: "Store text and numbers, change values, collect input, and do simple Python math.",
    xpValue: 75,
    badge: "Variable Hero",
    steps: [
      {
        type: "theory",
        title: "What is a Variable?",
        body: "Variables are like labelled storage boxes. You give the box a name and put data inside it. Later, Python can look inside the box and use the value.",
        code: "toy = \"Robot\"\nprint(toy)\n\npoints = 100\nprint(points)"
      },
      {
        type: "quiz",
        title: "Storing Numbers",
        question: "How do you store the number 42 inside a variable named magic_number?",
        options: ["magic_number = 42", "42 = magic_number", "magic_number == 42"],
        answerIndex: 0,
        hint: "In Python, we use a single equals sign (=) to put a value in a variable."
      },
      {
        type: "theory",
        title: "Text Variables",
        body: "A variable can store text. Text values are strings, so we put them inside quotation marks.",
        code: "name = \"Esther\"\npet = \"Dog\"\nprint(name)\nprint(pet)"
      },
      {
        type: "blank",
        title: "Fill in the Variable",
        question: "Fill in the blank to print the value of the score variable.",
        codeTemplate: "score = 500\nprint([blank])",
        answer: "score",
        hint: "Use the variable name without quotation marks."
      },
      {
        type: "theory",
        title: "Number Variables",
        body: "Variables can also store numbers. Numbers do not need quotation marks. Python can use number variables in calculations.",
        code: "age = 10\ncoins = 25\nprint(age)\nprint(coins)"
      },
      {
        type: "code",
        title: "Create a Variable",
        question: "Create a variable named age and set its value to 10. Then print the variable.",
        starterCode: "# 1. Create a variable age and set it to 10\n# 2. Print it below\n",
        expectedVars: { age: 10 },
        expectedOutput: ["10"],
        hint: "Write:\nage = 10\nprint(age)"
      },
      {
        type: "theory",
        title: "Changing a Variable",
        body: "A variable can change. If you give it a new value, Python remembers the latest value.",
        code: "score = 5\nprint(score)\n\nscore = 10\nprint(score)"
      },
      {
        type: "theory",
        title: "Input from Users",
        body: "In real Python, <code>input()</code> asks the user to type something. This lets programs talk with people. In this beginner app, we learn the idea first, then later we can add live input practice.",
        code: "# Real Python example\nname = input(\"What is your name? \")\nprint(name)"
      },
      {
        type: "theory",
        title: "Operators and Operands",
        body: "Operators are symbols that do work. Operands are the values the operator works on. In <code>3 + 2</code>, the plus sign is the operator, and 3 and 2 are operands.",
        code: "print(3 + 2)  # addition\nprint(8 - 3)  # subtraction\nprint(4 * 2)  # multiplication\nprint(10 / 2) # division"
      },
      {
        type: "quiz",
        title: "Math Symbols",
        question: "Which operator is used for multiplication in Python?",
        options: ["x", "*", "multiply"],
        answerIndex: 1,
        hint: "Python uses the star symbol for multiplication."
      },
      {
        type: "code",
        title: "Math with Variables",
        question: "Create coins with value 5, add 2 to coins, then print coins.",
        starterCode: "# Start with 5 coins\n# Add 2 more coins\n# Print the final number\n",
        expectedVars: { coins: 7 },
        expectedOutput: ["7"],
        hint: "Write:\ncoins = 5\ncoins = coins + 2\nprint(coins)"
      },
      {
        type: "project",
        title: "Mini Project: Game Character Creator",
        question: "Create a game character using variables. Store a name, health, and coins. Then print all three values.",
        starterCode: "# Game Character Creator\n# Create name, health, and coins variables\n",
        expectedVars: { health: 100, coins: 50 },
        expectedOutputCount: 3,
        requiredWords: [],
        hint: "Example:\nname = \"Super David\"\nhealth = 100\ncoins = 50\nprint(name)\nprint(health)\nprint(coins)"
      },
      {
        type: "review",
        title: "Module 2 Review Challenge"
      }
    ]
  },
  {
    id: 3,
    title: "Making Decisions",
    tag: "Module 3",
    icon: "🚦",
    description: "Make decisions in code using if, else, and comparisons.",
    xpValue: 60,
    badge: "Decision Maker",
    steps: [
      {
        type: "theory",
        title: "Checking Choices",
        body: "We use <code>if</code> statements to check conditions and make decisions. If a condition is true, Python runs the indented code under it.",
        code: "score = 80\nif score > 50:\n    print(\"Winner!\")\nelse:\n    print(\"Try again!\")"
      },
      {
        type: "quiz",
        title: "Understanding Indentation",
        question: "How does Python identify which lines of code run inside an if block?",
        options: ["By looking at curly brackets {}", "By adding 4 spaces of indentation", "By writing END at the end"],
        answerIndex: 1,
        hint: "Python uses spacing/indentation to define blocks of code."
      },
      {
        type: "blank",
        title: "Condition Check",
        question: "Fill in the missing statement to check if temperature is cold.",
        codeTemplate: "temp = 10\n[blank] temp < 15:\n    print(\"Brrr!\")",
        answer: "if",
        hint: "We use if followed by a condition to start a decision check."
      },
      {
        type: "code",
        title: "Decision Challenge",
        question: "Finish the code to print 'Unlocked' if password is equal to 'secret'.",
        starterCode: "password = \"secret\"\n# Write your if block below\n",
        expectedOutput: ["Unlocked"],
        hint: "Write:\nif password == \"secret\":\n    print(\"Unlocked\")"
      },
      {
        type: "project",
        title: "Mini Project: Movie Ticket Checker",
        question: "Create an age variable. If age is 10 or more, print 'Allowed'. Otherwise, print 'Ask a parent'.",
        starterCode: "# Movie Ticket Checker\nage = 12\n",
        expectedOutput: ["Allowed"],
        hint: "Use if age >= 10: and remember to indent print()."
      },
      {
        type: "review",
        title: "Module 3 Review Challenge"
      }
    ]
  },
  {
    id: 4,
    title: "Repeat Loops",
    tag: "Module 4",
    icon: "🔁",
    description: "Automate code repetition using for loops and ranges.",
    xpValue: 70,
    badge: "Loop Champion",
    steps: [
      {
        type: "theory",
        title: "Introducing Loops",
        body: "Loops tell Python to do something multiple times. Instead of typing the same command again and again, we put it inside a loop.",
        code: "for i in range(3):\n    print(\"Happy Coding!\")"
      },
      {
        type: "quiz",
        title: "Loop Iterations",
        question: "How many times will a loop starting with for i in range(6): run?",
        options: ["6 times", "5 times", "0 times"],
        answerIndex: 0,
        hint: "range(N) repeats N times."
      },
      {
        type: "blank",
        title: "Loop Syntax",
        question: "Fill in the missing loop keyword.",
        codeTemplate: "[blank] i in range(3):\n    print(\"Repetitions!\")",
        answer: "for",
        hint: "A standard loop statement in Python begins with for."
      },
      {
        type: "code",
        title: "Loop Master",
        question: "Use a for loop to print 'Awesome' 4 times.",
        starterCode: "# Use a loop to print 'Awesome' 4 times\n",
        expectedOutput: ["Awesome", "Awesome", "Awesome", "Awesome"],
        hint: "Write:\nfor i in range(4):\n    print(\"Awesome\")"
      },
      {
        type: "project",
        title: "Mini Project: Birthday Countdown",
        question: "Use a loop to print 'Happy Birthday!' 5 times.",
        starterCode: "# Birthday Countdown\n",
        expectedOutput: ["Happy Birthday!", "Happy Birthday!", "Happy Birthday!", "Happy Birthday!", "Happy Birthday!"],
        hint: "Use for i in range(5): then indent print(\"Happy Birthday!\")."
      },
      {
        type: "review",
        title: "Module 4 Review Challenge"
      }
    ]
  }
];

// Review Question Bank: 20 questions per module.
// The app randomly selects 10 review questions each time a module is started.
const REVIEW_QUESTION_BANK = {
  1: [
    { type: "mcq", question: "Which Python command displays a message on the screen?", options: ["show()", "print()", "say()"], answerIndex: 1 },
    { type: "mcq", question: "Which code correctly prints Hello?", options: ["print(\"Hello\")", "print Hello", "show(\"Hello\")"], answerIndex: 0 },
    { type: "mcq", question: "What do quotation marks usually mean in Python?", options: ["A number", "Text/string", "A loop"], answerIndex: 1 },
    { type: "mcq", question: "What will print(\"Python\") display?", options: ["print", "Python", "Nothing"], answerIndex: 1 },
    { type: "mcq", question: "Which symbol opens and closes the print command?", options: ["Parentheses ()", "Square brackets []", "Curly braces {}"], answerIndex: 0 },
    { type: "mcq", question: "Which line is a comment in Python?", options: ["# This is a note", "// This is a note", "comment This is a note"], answerIndex: 0 },
    { type: "mcq", question: "What does Python use to run commands?", options: ["Code", "Paint", "Music"], answerIndex: 0 },
    { type: "mcq", question: "Which one is text?", options: ["100", "\"100\"", "print"], answerIndex: 1 },
    { type: "mcq", question: "What should go inside print() when printing words?", options: ["Quotation marks", "A padlock", "A picture"], answerIndex: 0 },
    { type: "mcq", question: "What does print(5) display?", options: ["5", "print", "Nothing"], answerIndex: 0 },
    { type: "mcq", question: "Which code prints two lines?", options: ["print(\"A\")\nprint(\"B\")", "print A B", "two print"], answerIndex: 0 },
    { type: "mcq", question: "Why do programmers use comments?", options: ["To write notes", "To delete Python", "To make the screen dark"], answerIndex: 0 },
    { type: "blank", question: "Fill in the command to display Hello.", codeTemplate: "[blank](\"Hello\")", answer: "print" },
    { type: "blank", question: "Fill in the missing text to display Welcome.", codeTemplate: "print([blank])", answer: "\"Welcome\"" },
    { type: "blank", question: "Complete the comment symbol.", codeTemplate: "[blank] This is a comment", answer: "#" },
    { type: "blank", question: "Complete the command.", codeTemplate: "print[blank]\"Hi\")", answer: "(" },
    { type: "blank", question: "Fill in the missing closing parenthesis.", codeTemplate: "print(\"Hi\"[blank]", answer: ")" },
    { type: "blank", question: "Fill in the missing word to print your name.", codeTemplate: "[blank](\"David\")", answer: "print" },
    { type: "blank", question: "Fill in the missing quote.", codeTemplate: "print([blank]Python\")", answer: "\"" },
    { type: "blank", question: "Fill in the word shown by this code.", codeTemplate: "print(\"Robot\")  # Output: [blank]", answer: "Robot" }
  ],
  2: [
    { type: "mcq", question: "What is a variable?", options: ["A storage box for data", "A Python error", "A screen"], answerIndex: 0 },
    { type: "mcq", question: "Which symbol assigns a value to a variable?", options: ["==", "=", "+"], answerIndex: 1 },
    { type: "mcq", question: "Which is a valid variable name?", options: ["my_score", "my score", "2score"], answerIndex: 0 },
    { type: "mcq", question: "What will toy = \"Robot\" store?", options: ["Robot", "toy", "print"], answerIndex: 0 },
    { type: "mcq", question: "What does print(age) do?", options: ["Displays the value inside age", "Deletes age", "Changes age"], answerIndex: 0 },
    { type: "mcq", question: "Which value is a string?", options: ["10", "\"Dog\"", "True"], answerIndex: 1 },
    { type: "mcq", question: "Can variables store numbers?", options: ["Yes", "No", "Only with print"], answerIndex: 0 },
    { type: "mcq", question: "Which code stores 500 in score?", options: ["score = 500", "500 = score", "score == 500"], answerIndex: 0 },
    { type: "mcq", question: "What does input() do in real Python?", options: ["Asks the user to type something", "Deletes a variable", "Draws a box"], answerIndex: 0 },
    { type: "mcq", question: "Which operator adds numbers?", options: ["+", "-", "*"], answerIndex: 0 },
    { type: "mcq", question: "Which operator multiplies numbers?", options: ["x", "*", "plus"], answerIndex: 1 },
    { type: "mcq", question: "In 3 + 2, what is +?", options: ["An operator", "A string", "A comment"], answerIndex: 0 },
    { type: "mcq", question: "In 3 + 2, what are 3 and 2?", options: ["Operands", "Comments", "File names"], answerIndex: 0 },
    { type: "blank", question: "Fill in the variable name to print the score.", codeTemplate: "score = 50\nprint([blank])", answer: "score" },
    { type: "blank", question: "Fill in the missing assignment symbol.", codeTemplate: "name [blank] \"Esther\"", answer: "=" },
    { type: "blank", question: "Fill in the value stored in age.", codeTemplate: "age = [blank]", answer: "10" },
    { type: "blank", question: "Fill in the variable name.", codeTemplate: "[blank] = \"Robot\"", answer: "toy" },
    { type: "blank", question: "Fill in the operator to add 2.", codeTemplate: "coins = coins [blank] 2", answer: "+" },
    { type: "blank", question: "Fill in the operator to multiply by 3.", codeTemplate: "points = points [blank] 3", answer: "*" },
    { type: "blank", question: "Fill in the command that gets user text.", codeTemplate: "name = [blank](\"What is your name? \")", answer: "input" }
  ],
  3: [
    { type: "mcq", question: "Which keyword starts a decision in Python?", options: ["if", "when", "choose"], answerIndex: 0 },
    { type: "mcq", question: "Which keyword runs when the if condition is false?", options: ["else", "other", "finish"], answerIndex: 0 },
    { type: "mcq", question: "Which operator checks equality?", options: ["=", "==", "=>"], answerIndex: 1 },
    { type: "mcq", question: "What does > mean?", options: ["Less than", "Greater than", "Equal to"], answerIndex: 1 },
    { type: "mcq", question: "What does < mean?", options: ["Less than", "Greater than", "Not equal"], answerIndex: 0 },
    { type: "mcq", question: "What does >= mean?", options: ["Greater than or equal to", "Less than", "Assignment"], answerIndex: 0 },
    { type: "mcq", question: "Why is indentation important?", options: ["It shows which lines belong inside a block", "It changes the computer color", "It deletes spaces"], answerIndex: 0 },
    { type: "mcq", question: "What should come at the end of an if line?", options: ["Colon :", "Question mark ?", "Comma ,"], answerIndex: 0 },
    { type: "mcq", question: "If score = 80 and condition is score > 50, is it true?", options: ["Yes", "No", "Only on Monday"], answerIndex: 0 },
    { type: "mcq", question: "Which code checks a password?", options: ["if password == \"secret\":", "password if secret", "check password"], answerIndex: 0 },
    { type: "blank", question: "Fill in the keyword.", codeTemplate: "[blank] age > 10:\n    print(\"Older\")", answer: "if" },
    { type: "blank", question: "Fill in the equality operator.", codeTemplate: "password [blank] \"secret\"", answer: "==" },
    { type: "blank", question: "Fill in the else keyword.", codeTemplate: "if score > 50:\n    print(\"Win\")\n[blank]:\n    print(\"Try\")", answer: "else" },
    { type: "blank", question: "Fill in the greater than sign.", codeTemplate: "score [blank] 50", answer: ">" },
    { type: "blank", question: "Fill in the colon.", codeTemplate: "if age >= 10[blank]\n    print(\"Allowed\")", answer: ":" },
    { type: "mcq", question: "Which line is correctly indented inside if?", options: ["    print(\"Yes\")", "print(\"Yes\")", "if print"], answerIndex: 0 },
    { type: "mcq", question: "What happens when an if condition is false and there is no else?", options: ["Python skips the indented if block", "Python always prints", "Python shuts down"], answerIndex: 0 },
    { type: "blank", question: "Fill in the operator for age 10 or older.", codeTemplate: "age [blank] 10", answer: ">=" },
    { type: "mcq", question: "Which value makes age >= 10 true?", options: ["12", "8", "5"], answerIndex: 0 },
    { type: "blank", question: "Fill in the print output.", codeTemplate: "score = 80\nif score > 50:\n    print(\"Winner\")\n# Output: [blank]", answer: "Winner" }
  ],
  4: [
    { type: "mcq", question: "Which keyword starts a for loop?", options: ["for", "loop", "repeat"], answerIndex: 0 },
    { type: "mcq", question: "How many times does range(3) repeat?", options: ["3", "4", "2"], answerIndex: 0 },
    { type: "mcq", question: "What numbers does range(3) use?", options: ["0, 1, 2", "1, 2, 3", "3, 2, 1"], answerIndex: 0 },
    { type: "mcq", question: "What symbol ends a for line?", options: ["Colon :", "Full stop .", "Slash /"], answerIndex: 0 },
    { type: "mcq", question: "What must happen to code inside a loop?", options: ["It must be indented", "It must be red", "It must use quotes"], answerIndex: 0 },
    { type: "mcq", question: "Why use loops?", options: ["To repeat code", "To delete files", "To turn off Python"], answerIndex: 0 },
    { type: "mcq", question: "How many times does range(5) repeat?", options: ["5", "6", "4"], answerIndex: 0 },
    { type: "mcq", question: "Which code repeats Hello 2 times?", options: ["for i in range(2):\n    print(\"Hello\")", "repeat Hello", "print(\"Hello\") only once"], answerIndex: 0 },
    { type: "mcq", question: "What is i in for i in range(3)?", options: ["A loop variable", "A picture", "A password"], answerIndex: 0 },
    { type: "mcq", question: "Which line is inside the loop?", options: ["    print(\"Hi\")", "print(\"Hi\")", "range print"], answerIndex: 0 },
    { type: "blank", question: "Fill in the loop keyword.", codeTemplate: "[blank] i in range(3):\n    print(\"Hi\")", answer: "for" },
    { type: "blank", question: "Fill in the repeat number.", codeTemplate: "for i in range([blank]):\n    print(\"Hi\")", answer: "3" },
    { type: "blank", question: "Fill in the colon.", codeTemplate: "for i in range(4)[blank]\n    print(\"Go\")", answer: ":" },
    { type: "blank", question: "Fill in the output count.", codeTemplate: "for i in range(2):\n    print(\"Yes\")\n# Prints [blank] times", answer: "2" },
    { type: "blank", question: "Fill in the missing function.", codeTemplate: "for i in range(5):\n    [blank](\"Loop\")", answer: "print" },
    { type: "mcq", question: "What happens if we forget indentation after a for loop?", options: ["Python may show an error", "Python sings", "Nothing ever happens"], answerIndex: 0 },
    { type: "mcq", question: "Which is best for printing Happy Birthday five times?", options: ["A loop", "Typing nothing", "A comment only"], answerIndex: 0 },
    { type: "blank", question: "Fill in the loop variable.", codeTemplate: "for [blank] in range(3):\n    print(\"Hi\")", answer: "i" },
    { type: "mcq", question: "A loop helps programmers write...", options: ["Less repeated code", "More mistakes only", "Only comments"], answerIndex: 0 },
    { type: "blank", question: "Fill in the output word.", codeTemplate: "for i in range(1):\n    print(\"Awesome\")\n# Output: [blank]", answer: "Awesome" }
  ]
};

function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getRandomReviewQuestions(moduleId, count = 10) {
  const bank = REVIEW_QUESTION_BANK[moduleId] || [];
  return shuffleArray(bank).slice(0, Math.min(count, bank.length));
}

// 2. Audio Effects Synthesis
let audioCtx = null;
let soundEnabled = true;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSound(type) {
  if (!soundEnabled) return;
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;
    
    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'error') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.setValueAtTime(90, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'complete') {
      // Triumphant chord
      const chord = [523.25, 659.25, 783.99, 1046.50];
      chord.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, now + idx * 0.06);
        o.frequency.exponentialRampToValueAtTime(freq * 1.3, now + idx * 0.06 + 0.35);
        g.gain.setValueAtTime(0.05, now + idx * 0.06);
        g.gain.linearRampToValueAtTime(0.001, now + idx * 0.06 + 0.45);
        o.start(now + idx * 0.06);
        o.stop(now + idx * 0.06 + 0.45);
      });
    }
  } catch (e) {
    console.error("Synth error:", e);
  }
}

// 3. Python-to-JavaScript Transpiler & Sandbox Evaluator
function transpilePythonToJS(pyCode) {
  const lines = pyCode.split('\n');
  let jsCode = '';
  let variables = new Set();
  
  // Identify variable names assigned
  for (const line of lines) {
    const match = line.match(/^\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*=[^=]/);
    if (match) {
      variables.add(match[1]);
    }
  }
  
  // Prefix declarations
  if (variables.size > 0) {
    jsCode += `let ${Array.from(variables).join(', ')};\n`;
  }
  
  let indentLevel = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    let trimmed = rawLine.trim();
    
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }
    
    // Manage curly brackets by indentation changes
    const lineIndent = rawLine.match(/^(\s*)/)[0].length;
    const currentLineLevel = Math.floor(lineIndent / 4);
    
    while (indentLevel > currentLineLevel) {
      jsCode += '}\n';
      indentLevel--;
    }
    
    // Transpile print()
    if (trimmed.startsWith('print(') && trimmed.endsWith(')')) {
      trimmed = trimmed.replace(/^print\((.*)\)$/, '__print_capture($1)');
    }
    
    // Transpile loops: for i in range(x):
    const forMatch = trimmed.match(/^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+range\((\d+)\)\s*:/);
    if (forMatch) {
      const v = forMatch[1];
      const count = forMatch[2];
      trimmed = `for (let ${v} = 0; ${v} < ${count}; ${v}++) {`;
      indentLevel++;
    }
    
    // Transpile conditionals: if condition:
    const ifMatch = trimmed.match(/^if\s+(.+)\s*:/);
    if (ifMatch) {
      let cond = ifMatch[1];
      // Convert python comparison operators to JS equivalents
      cond = cond.replace(/\band\b/g, '&&')
                 .replace(/\bor\b/g, '||')
                 .replace(/\bnot\b/g, '!');
      trimmed = `if (${cond}) {`;
      indentLevel++;
    }
    
    // Transpile else:
    if (trimmed === 'else:') {
      trimmed = `else {`;
      indentLevel++;
    }
    
    jsCode += ' '.repeat(currentLineLevel * 4) + trimmed + ';\n';
  }
  
  while (indentLevel > 0) {
    jsCode += '}\n';
    indentLevel--;
  }
  
  return jsCode;
}

function evaluatePython(pyCode) {
  const jsCode = transpilePythonToJS(pyCode);
  
  // Extract variable declarations
  const varDeclarations = jsCode.match(/^let\s+([^;]+);/);
  let returnVarsObj = '{}';
  if (varDeclarations) {
    const vars = varDeclarations[1].split(',').map(v => v.trim());
    returnVarsObj = '{' + vars.map(v => `"${v}": typeof ${v} !== 'undefined' ? ${v} : undefined`).join(', ') + '}';
  }
  
  const executableJS = `
    const consoleOutputs = [];
    function __print_capture(...args) {
      consoleOutputs.push(args.map(a => String(a)).join(' '));
    }
    try {
      ${jsCode}
      return { success: true, outputs: consoleOutputs, vars: ${returnVarsObj} };
    } catch (e) {
      return { success: false, error: e.message };
    }
  `;
  
  try {
    const runner = new Function(executableJS);
    return runner();
  } catch (err) {
    return { success: false, error: `SyntaxError: ${err.message}` };
  }
}

// 4. Learning State Controller
// Version 1.2 foundation: each learner now has a separate local profile.
// This keeps David, Esther, or any new student from sharing the same XP/progress.
const PROFILE_STORAGE_KEY = "pyacademy_profiles";
const ACTIVE_PROFILE_KEY = "pyacademy_active_profile_id";
const DEFAULT_AVATARS = ["🧑‍🚀", "🧙", "🤖", "🐍", "🚀", "🦸", "🦄", "🐱"];

let activeStudentProfile = null;
let totalXP = 0;
let completedModuleIds = [];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getProfiles() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveProfiles(profiles) {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profiles));
}

function createProfile(name, avatar) {
  const profile = {
    id: `student_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    name: name.trim(),
    avatar,
    totalXP: 0,
    completedModuleIds: [],
    badges: [],
    achievements: [],
    createdAt: new Date().toISOString(),
    lastActiveAt: new Date().toISOString()
  };

  const profiles = getProfiles();
  profiles.push(profile);
  saveProfiles(profiles);
  return profile;
}

function setActiveProfile(profile) {
  activeStudentProfile = profile;
  totalXP = profile.totalXP || 0;
  completedModuleIds = profile.completedModuleIds || [];
  localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);

  // Keep old keys updated as a fallback for earlier app versions.
  localStorage.setItem("pyacademy_xp", totalXP.toString());
  localStorage.setItem("pyacademy_completed_modules", JSON.stringify(completedModuleIds));

  updateProfileUI();
}

function saveActiveProfile() {
  if (!activeStudentProfile) return;

  const profiles = getProfiles();
  const index = profiles.findIndex(p => p.id === activeStudentProfile.id);

  activeStudentProfile.totalXP = totalXP;
  activeStudentProfile.completedModuleIds = completedModuleIds;
  activeStudentProfile.lastActiveAt = new Date().toISOString();

  if (index >= 0) {
    profiles[index] = activeStudentProfile;
  } else {
    profiles.push(activeStudentProfile);
  }

  saveProfiles(profiles);
  localStorage.setItem("pyacademy_xp", totalXP.toString());
  localStorage.setItem("pyacademy_completed_modules", JSON.stringify(completedModuleIds));
}

function unlockBadge(badgeName) {
  if (!activeStudentProfile || !badgeName) return false;

  activeStudentProfile.badges = activeStudentProfile.badges || [];
  activeStudentProfile.achievements = activeStudentProfile.achievements || [];

  if (!activeStudentProfile.badges.includes(badgeName)) {
    activeStudentProfile.badges.push(badgeName);
    activeStudentProfile.achievements.push({
      title: badgeName,
      type: "badge",
      unlockedAt: new Date().toISOString()
    });
    saveActiveProfile();
    return true;
  }

  return false;
}

function loadLastActiveProfile() {
  const profiles = getProfiles();
  const activeId = localStorage.getItem(ACTIVE_PROFILE_KEY);
  return profiles.find(p => p.id === activeId) || null;
}

let currentActiveModuleIndex = null;
let currentStepIndex = null;
let selectedQuizOption = null;
let selectedReviewAnswers = {};
let activeReviewQuestions = {};

// DOM Cache
const dashboardView = document.getElementById("dashboard-view");
const lessonView = document.getElementById("lesson-view");
const sandboxView = document.getElementById("sandbox-view");

const navLearnBtn = document.getElementById("nav-learn-btn");
const navSandboxBtn = document.getElementById("nav-sandbox-btn");

const modulesList = document.getElementById("modules-list");
const totalXpLabel = document.getElementById("total-xp");

const lessonCloseBtn = document.getElementById("lesson-close-btn");
const lessonProgress = document.getElementById("lesson-progress");
const stepCounter = document.getElementById("step-counter");
const lessonCard = document.getElementById("lesson-card");

const checkBtn = document.getElementById("check-btn");
const continueBtn = document.getElementById("continue-btn");
const feedbackPanel = document.getElementById("feedback-panel");
const feedbackSuccessInfo = document.getElementById("feedback-success-info");
const feedbackErrorInfo = document.getElementById("feedback-error-info");
const feedbackHintText = document.getElementById("feedback-hint-text");

const congratsModal = document.getElementById("congrats-modal");
const congratsModuleName = document.getElementById("congrats-module-name");
const congratsDoneBtn = document.getElementById("congrats-done-btn");
const xpEarnedNum = document.getElementById("xp-earned-num");

const soundToggleBtn = document.getElementById("sound-toggle-btn");
const soundOnIcon = document.getElementById("sound-on-icon");
const soundOffIcon = document.getElementById("sound-off-icon");

// Sandbox Elements Cache
const sandboxTextarea = document.getElementById("sandbox-textarea");
const sandboxLineNumbers = document.getElementById("sandbox-line-numbers");
const sandboxRunBtn = document.getElementById("sandbox-run-btn");
const sandboxClearBtn = document.getElementById("sandbox-clear-btn");
const sandboxClearConsoleBtn = document.getElementById("sandbox-clear-console-btn");
const sandboxConsole = document.getElementById("sandbox-console");

function createProfileHeaderControls() {
  if (document.getElementById("student-profile-pill")) return;

  const headerActions = document.querySelector(".header-actions");
  if (!headerActions) return;

  const profilePill = document.createElement("button");
  profilePill.id = "student-profile-pill";
  profilePill.className = "student-profile-pill";
  profilePill.type = "button";
  profilePill.title = "Switch student";
  profilePill.addEventListener("click", () => {
    playSound("click");
    showProfileScreen();
  });

  headerActions.insertBefore(profilePill, headerActions.firstChild);
}

function updateProfileUI() {
  createProfileHeaderControls();
  totalXpLabel.textContent = `${totalXP} XP`;

  const profilePill = document.getElementById("student-profile-pill");
  if (profilePill) {
    if (activeStudentProfile) {
      profilePill.innerHTML = `
        <span class="student-avatar-small">${activeStudentProfile.avatar}</span>
        <span>${escapeHtml(activeStudentProfile.name)}</span>
      `;
      profilePill.classList.remove("hidden");
    } else {
      profilePill.classList.add("hidden");
    }
  }
}

function getLevelFromXP(xp) {
  if (xp >= 250) return "Level 4: Python Explorer";
  if (xp >= 150) return "Level 3: Code Builder";
  if (xp >= 60) return "Level 2: Rising Coder";
  return "Level 1: New Coder";
}

function renderWelcomeBanner() {
  const banner = document.querySelector(".welcome-banner");
  if (!banner || !activeStudentProfile) return;

  const badges = activeStudentProfile.badges || [];
  banner.innerHTML = `
    <div class="student-welcome-row">
      <div class="student-welcome-main">
        <div class="student-avatar-large">${activeStudentProfile.avatar}</div>
        <div>
          <h2>Welcome back, ${escapeHtml(activeStudentProfile.name)}! 🚀</h2>
          <p>${getLevelFromXP(totalXP)} • ${totalXP} XP • ${completedModuleIds.length}/${MODULES.length} modules completed</p>
        </div>
      </div>
      <button class="switch-student-btn" id="switch-student-btn">Switch Student</button>
    </div>
    <div class="badge-shelf">
      ${badges.length > 0
        ? badges.map(b => `<span class="earned-badge">🏅 ${escapeHtml(b)}</span>`).join("")
        : `<span class="empty-badge-note">Complete a module to earn your first badge.</span>`
      }
    </div>
  `;

  const switchBtn = document.getElementById("switch-student-btn");
  if (switchBtn) {
    switchBtn.addEventListener("click", () => {
      playSound("click");
      showProfileScreen();
    });
  }
}

function showProfileScreen() {
  let overlay = document.getElementById("profile-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "profile-overlay";
    overlay.className = "profile-overlay";
    document.body.appendChild(overlay);
  }

  const profiles = getProfiles();
  const avatarButtons = DEFAULT_AVATARS.map((avatar, index) => `
    <button type="button" class="avatar-choice ${index === 0 ? 'selected' : ''}" data-avatar="${avatar}">${avatar}</button>
  `).join("");

  overlay.innerHTML = `
    <div class="profile-card glassmorphic animate-zoom">
      <div class="profile-title-icon">🐍</div>
      <h2>Welcome to PyAcademy</h2>
      <p class="profile-subtitle">Who is learning today?</p>

      ${profiles.length > 0 ? `
        <div class="profile-list">
          ${profiles.map(profile => `
            <button type="button" class="existing-profile-btn" data-id="${profile.id}">
              <span class="profile-avatar">${profile.avatar}</span>
              <span>
                <strong>${escapeHtml(profile.name)}</strong>
                <small>${profile.totalXP || 0} XP • ${(profile.completedModuleIds || []).length} modules</small>
              </span>
            </button>
          `).join("")}
        </div>
      ` : ""}

      <div class="new-profile-panel">
        <h3>Create a new student</h3>
        <input id="student-name-input" class="student-name-input" type="text" placeholder="Enter your name" maxlength="24">
        <div class="avatar-choice-list">${avatarButtons}</div>
        <button id="create-profile-btn" class="action-btn btn-primary full-width">Start Learning ➔</button>
      </div>
    </div>
  `;

  overlay.classList.remove("hidden");

  let chosenAvatar = DEFAULT_AVATARS[0];

  overlay.querySelectorAll(".avatar-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      playSound("click");
      overlay.querySelectorAll(".avatar-choice").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      chosenAvatar = btn.getAttribute("data-avatar");
    });
  });

  overlay.querySelectorAll(".existing-profile-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      playSound("success");
      const profile = getProfiles().find(p => p.id === btn.getAttribute("data-id"));
      if (profile) {
        setActiveProfile(profile);
        overlay.classList.add("hidden");
        switchView("learn");
      }
    });
  });

  const input = document.getElementById("student-name-input");
  const createBtn = document.getElementById("create-profile-btn");

  createBtn.addEventListener("click", () => {
    const name = input.value.trim();
    if (!name) {
      playSound("error");
      alert("Please enter your name first.");
      input.focus();
      return;
    }

    const profile = createProfile(name, chosenAvatar);
    setActiveProfile(profile);
    playSound("success");
    overlay.classList.add("hidden");
    switchView("learn");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      createBtn.click();
    }
  });

  input.focus();
}

// Initialize state UI
updateProfileUI();

// 5. Dashboard Card Renderer
function renderDashboard() {
  if (!activeStudentProfile) {
    showProfileScreen();
    return;
  }

  renderWelcomeBanner();
  modulesList.innerHTML = '';
  
  MODULES.forEach((mod, idx) => {
    const isCompleted = completedModuleIds.includes(mod.id);
    const isUnlocked = idx === 0 || completedModuleIds.includes(MODULES[idx - 1].id);
    
    // Compute progress % based on local module scores (simple mock or fully completed)
    const cardProgress = isCompleted ? 100 : 0;
    
    const card = document.createElement('div');
    card.className = `module-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`;
    
    card.innerHTML = `
      <div class="module-icon-wrapper">${mod.icon}</div>
      <div class="module-details">
        <span class="module-tag">${isCompleted ? '✓ Completed' : mod.tag}</span>
        <h3>${mod.title}</h3>
        <p>${mod.description}</p>
        ${isCompleted && mod.badge ? `<span class="module-badge-chip">🏅 ${mod.badge}</span>` : ''}
      </div>
      
      <div class="module-progress-wrapper">
        <div class="module-progress-info">
          <span>Progress</span>
          <span>${cardProgress}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${cardProgress}%"></div>
        </div>
      </div>
      
      ${isUnlocked 
        ? `<button class="module-action-btn btn-primary start-mod-btn" data-index="${idx}">
            ${isCompleted ? 'Review Module' : 'Start Lesson ➔'}
           </button>`
        : `<div class="locked-badge">🔒</div>`
      }
    `;
    
    modulesList.appendChild(card);
  });
  
  // Add listeners
  document.querySelectorAll(".start-mod-btn").forEach(btn => {
    btn.addEventListener('click', (e) => {
      playSound('click');
      const idx = parseInt(btn.getAttribute("data-index"), 10);
      startModule(idx);
    });
  });
}

// 6. Navigation Controls
function switchView(viewName) {
  playSound('click');
  
  navLearnBtn.classList.remove('active');
  navSandboxBtn.classList.remove('active');
  
  dashboardView.classList.add('hidden');
  lessonView.classList.add('hidden');
  sandboxView.classList.add('hidden');
  
  if (viewName === 'learn') {
    navLearnBtn.classList.add('active');
    dashboardView.classList.remove('hidden');
    renderDashboard();
  } else if (viewName === 'sandbox') {
    navSandboxBtn.classList.add('active');
    sandboxView.classList.remove('hidden');
    updateSandboxLineNumbers();
  }
}

navLearnBtn.addEventListener('click', () => switchView('learn'));
navSandboxBtn.addEventListener('click', () => switchView('sandbox'));

// 7. Active Lesson Slides Engine
function startModule(modIndex) {
  currentActiveModuleIndex = modIndex;
  currentStepIndex = 0;
  selectedReviewAnswers = {};
  activeReviewQuestions = {};
  
  dashboardView.classList.add('hidden');
  lessonView.classList.remove('hidden');
  
  renderStep();
}

function renderStep() {
  selectedQuizOption = null;
  resetFeedbackPanel();
  
  const activeModule = MODULES[currentActiveModuleIndex];
  const step = activeModule.steps[currentStepIndex];
  
  // Update step stats and counters
  const totalSteps = activeModule.steps.length;
  stepCounter.textContent = `Step ${currentStepIndex + 1}/${totalSteps}`;
  
  const progressPercent = ((currentStepIndex) / totalSteps) * 100;
  lessonProgress.style.width = `${progressPercent}%`;
  
  // Render card based on step type
  lessonCard.className = `lesson-card glassmorphic animate-zoom`;
  
  if (step.type === 'theory') {
    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="lesson-body">
        <p>${step.body}</p>
        <div class="python-code-box">
          ${highlightCode(step.code)}
        </div>
      </div>
    `;
    // Theory cards only need a simple "Continue" to proceed, no check required
    checkBtn.classList.add('hidden');
    continueBtn.classList.remove('hidden');
  } 
  else if (step.type === 'quiz') {
    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="lesson-body">
        <p class="question-prompt">${step.question}</p>
        <div class="quiz-options-list">
          ${step.options.map((opt, i) => `
            <button class="quiz-option-btn" data-index="${i}">${opt}</button>
          `).join('')}
        </div>
      </div>
    `;
    
    checkBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');
    
    // Bind option selections
    document.querySelectorAll(".quiz-option-btn").forEach(btn => {
      btn.addEventListener('click', () => {
        playSound('click');
        document.querySelectorAll(".quiz-option-btn").forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedQuizOption = parseInt(btn.getAttribute("data-index"), 10);
      });
    });
  } 
  else if (step.type === 'blank') {
    const codeHTML = highlightTemplateCode(step.codeTemplate);
    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="lesson-body">
        <p class="question-prompt">${step.question}</p>
        <div class="blank-code-container">
          ${codeHTML}
        </div>
      </div>
    `;
    
    checkBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');
    
    // Auto-focus the blank input field
    const input = lessonCard.querySelector('.blank-input');
    if (input) input.focus();
  } 
  else if (step.type === 'code' || step.type === 'project') {
    const projectIntro = step.type === 'project'
      ? `<div class="project-badge">🏆 End-of-Module Mini Project</div>`
      : '';

    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="lesson-body">
        ${projectIntro}
        <p class="question-prompt">${step.question}</p>
        <div class="completion-editor-wrapper">
          <div class="completion-editor">
            <div class="line-numbers" id="completion-line-numbers">
              <span>1</span>
            </div>
            <textarea id="completion-textarea" spellcheck="false" autocomplete="off">${step.starterCode}</textarea>
          </div>
        </div>
      </div>
    `;
    
    checkBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');
    
    const textarea = document.getElementById("completion-textarea");
    const numbersDiv = document.getElementById("completion-line-numbers");
    
    const updateLines = () => {
      const cnt = textarea.value.split('\n').length;
      numbersDiv.innerHTML = '';
      for (let i = 1; i <= cnt; i++) {
        const span = document.createElement('span');
        span.textContent = i;
        numbersDiv.appendChild(span);
      }
    };
    
    textarea.addEventListener('input', updateLines);
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, start) + "    " + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 4;
        updateLines();
      }
    });
    
    updateLines();
  }
  else if (step.type === 'review') {
    const moduleId = activeModule.id;
    if (!activeReviewQuestions[moduleId]) {
      activeReviewQuestions[moduleId] = getRandomReviewQuestions(moduleId, 10);
    }
    const questions = activeReviewQuestions[moduleId];
    selectedReviewAnswers = {};

    lessonCard.className = `lesson-card glassmorphic animate-zoom review-card`;
    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="review-intro">
        <span>🎯 Random 10-question challenge</span>
        <span>Pass mark: 7/10</span>
      </div>
      <div class="lesson-body review-body">
        ${questions.map((q, qIndex) => `
          <div class="review-question-card">
            <p class="question-prompt">${qIndex + 1}. ${q.question}</p>
            ${q.type === 'mcq' ? `
              <div class="quiz-options-list">
                ${q.options.map((opt, i) => `
                  <button class="review-option-btn" data-q="${qIndex}" data-index="${i}">${opt}</button>
                `).join('')}
              </div>
            ` : `
              <div class="blank-code-container review-blank">
                ${highlightTemplateCode(q.codeTemplate)}
              </div>
            `}
          </div>
        `).join('')}
      </div>
    `;

    checkBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');

    document.querySelectorAll(".review-option-btn").forEach(btn => {
      btn.addEventListener('click', () => {
        playSound('click');
        const q = btn.getAttribute("data-q");
        document.querySelectorAll(`.review-option-btn[data-q="${q}"]`).forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedReviewAnswers[q] = parseInt(btn.getAttribute("data-index"), 10);
      });
    });
  }
}
// 8. Python syntax highlighter helper for strings
function highlightCode(code) {
  let escaped = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  
  // 1. Highlight strings first
  escaped = escaped.replace(/(".*?"|'.*?')/g, '<span class="code-string">$1</span>');
  
  // 2. Highlight comments
  escaped = escaped.replace(/(#.*)/g, '<span class="code-comment">$1</span>');
  
  // 3. Highlight builtins, keywords, numbers
  return escaped
    .replace(/(print)/g, '<span class="code-builtin">$1</span>')
    .replace(/\b(for|in|if|else)\b/g, '<span class="code-keyword">$1</span>')
    .replace(/\b(range)\b/g, '<span class="code-builtin">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="code-number">$1</span>');
}

function highlightTemplateCode(template) {
  let escaped = template.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  
  // 1. Highlight strings first
  escaped = escaped.replace(/(".*?"|'.*?')/g, '<span class="code-string">$1</span>');
  
  // 2. Highlight comments
  escaped = escaped.replace(/(#.*)/g, '<span class="code-comment">$1</span>');
  
  // 3. Highlight builtins, keywords, numbers
  escaped = escaped
    .replace(/(print)/g, '<span class="code-builtin">$1</span>')
    .replace(/\b(for|in|if|else)\b/g, '<span class="code-keyword">$1</span>')
    .replace(/\b(range)\b/g, '<span class="code-builtin">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="code-number">$1</span>');
  
  // 4. Replace the placeholder [blank] with the actual input box
  const code = escaped.replace(/\[blank\]/g, `<input type="text" class="blank-input" placeholder="?" style="width: 70px;">`);
  
  return code;
}

// 9. Verification & Answers Validator
checkBtn.addEventListener('click', () => {
  const activeModule = MODULES[currentActiveModuleIndex];
  const step = activeModule.steps[currentStepIndex];
  
  let isCorrect = false;
  let customHint = step.hint || "Check your details and try again!";
  
  if (step.type === 'quiz') {
    if (selectedQuizOption === null) {
      playSound('error');
      alert("Please select one of the options first!");
      return;
    }
    isCorrect = (selectedQuizOption === step.answerIndex);
  } 
  else if (step.type === 'blank') {
    const input = lessonCard.querySelector(".blank-input");
    const val = input ? input.value.trim() : "";
    isCorrect = (val.toLowerCase() === step.answer.toLowerCase());
  } 
  else if (step.type === 'code' || step.type === 'project') {
    const textarea = document.getElementById("completion-textarea");
    const userCode = textarea ? textarea.value : "";
    const result = evaluatePython(userCode);
    
    if (result.success) {
      isCorrect = true;
      
      if (step.expectedOutput) {
        if (result.outputs.length !== step.expectedOutput.length) {
          isCorrect = false;
          customHint = `Expected code to print exactly ${step.expectedOutput.length} line(s). Your output: ${result.outputs.join(', ') || 'nothing'}`;
        } else {
          for (let i = 0; i < step.expectedOutput.length; i++) {
            if (result.outputs[i] !== step.expectedOutput[i]) {
              isCorrect = false;
              customHint = `Line ${i+1} output should be '${step.expectedOutput[i]}'. You printed '${result.outputs[i] || 'nothing'}`;
            }
          }
        }
      }

      if (isCorrect && step.expectedOutputCount) {
        if (result.outputs.length !== step.expectedOutputCount) {
          isCorrect = false;
          customHint = `Your project should print exactly ${step.expectedOutputCount} line(s). You printed ${result.outputs.length}.`;
        }
      }
      
      if (isCorrect && step.expectedVars) {
        for (const key in step.expectedVars) {
          if (result.vars[key] !== step.expectedVars[key]) {
            isCorrect = false;
            customHint = `Expected variable '${key}' to equal ${step.expectedVars[key]}. Current: ${result.vars[key] || 'undefined'}`;
          }
        }
      }

      if (isCorrect && step.requiredWords && step.requiredWords.length > 0) {
        const combinedOutput = result.outputs.join(' ').toLowerCase();
        for (const word of step.requiredWords) {
          if (!combinedOutput.includes(word.toLowerCase())) {
            isCorrect = false;
            customHint = `Your project output should include the word '${word}'.`;
            break;
          }
        }
      }
    } else {
      isCorrect = false;
      customHint = `Code Error: ${result.error}`;
    }
  }
  else if (step.type === 'review') {
    const moduleId = activeModule.id;
    const questions = activeReviewQuestions[moduleId] || [];
    let score = 0;
    let unanswered = 0;

    questions.forEach((q, qIndex) => {
      if (q.type === 'mcq') {
        const selected = selectedReviewAnswers[qIndex];
        if (selected === undefined) {
          unanswered++;
        } else if (selected === q.answerIndex) {
          score++;
        }
      } else if (q.type === 'blank') {
        const card = lessonCard.querySelectorAll('.review-question-card')[qIndex];
        const input = card ? card.querySelector('.blank-input') : null;
        const val = input ? input.value.trim() : "";
        if (!val) {
          unanswered++;
        } else if (val.toLowerCase() === q.answer.toLowerCase()) {
          score++;
        }
      }
    });

    if (unanswered > 0) {
      playSound('error');
      alert(`Please answer all questions first. You still have ${unanswered} unanswered question(s).`);
      return;
    }

    isCorrect = score >= 7;
    if (isCorrect) {
      customHint = `Great work! You scored ${score}/10.`;
    } else {
      customHint = `You scored ${score}/10. You need at least 7/10 to complete this module. Review the lesson and try again.`;
      activeReviewQuestions[moduleId] = getRandomReviewQuestions(moduleId, 10);
    }
  }
  
  // Apply feedback animations & styles
  if (isCorrect) {
    playSound('success');
    feedbackPanel.className = 'feedback-panel success';
    feedbackSuccessInfo.classList.remove('hidden');
    feedbackErrorInfo.classList.add('hidden');
    
    checkBtn.classList.add('hidden');
    continueBtn.classList.remove('hidden');
  } else {
    playSound('error');
    feedbackPanel.className = 'feedback-panel error';
    feedbackErrorInfo.classList.remove('hidden');
    feedbackSuccessInfo.classList.add('hidden');
    feedbackHintText.textContent = customHint;
  }
});

continueBtn.addEventListener('click', () => {
  playSound('click');
  const activeModule = MODULES[currentActiveModuleIndex];
  
  if (currentStepIndex + 1 < activeModule.steps.length) {
    currentStepIndex++;
    renderStep();
  } else {
    // Completed the module!
    completeModule();
  }
});

function resetFeedbackPanel() {
  feedbackPanel.className = 'feedback-panel';
  feedbackSuccessInfo.classList.add('hidden');
  feedbackErrorInfo.classList.add('hidden');
  checkBtn.classList.remove('hidden');
  continueBtn.classList.add('hidden');
}

lessonCloseBtn.addEventListener('click', () => {
  playSound('click');
  switchView('learn');
});

// 10. Module Completion Celebrator
function completeModule() {
  playSound('complete');
  lessonView.classList.add('hidden');
  
  const activeModule = MODULES[currentActiveModuleIndex];
  
  // Award XP points and badge to the active student profile.
  const alreadyCompleted = completedModuleIds.includes(activeModule.id);
  let earnedXp = 0;
  let badgeUnlocked = false;

  if (!alreadyCompleted) {
    earnedXp = activeModule.xpValue;
    totalXP += earnedXp;
    completedModuleIds.push(activeModule.id);
    badgeUnlocked = unlockBadge(activeModule.badge);
    saveActiveProfile();
  }
  
  updateProfileUI();
  
  congratsModuleName.innerHTML = `
    ${escapeHtml(activeModule.title)}
    <br>
    <span class="victory-student-line">${activeStudentProfile ? `${activeStudentProfile.avatar} Great job, ${escapeHtml(activeStudentProfile.name)}!` : 'Great job!'}</span>
    ${badgeUnlocked ? `<br><span class="victory-badge-line">🏅 ${escapeHtml(activeModule.badge)} badge unlocked!</span>` : ''}
  `;
  xpEarnedNum.textContent = earnedXp > 0 ? `+${earnedXp}` : "Reviewed";
  congratsModal.classList.remove("hidden");
}

congratsDoneBtn.addEventListener('click', () => {
  playSound('click');
  congratsModal.classList.add("hidden");
  switchView('learn');
});

// 11. Sandbox Mode Controller
function updateSandboxLineNumbers() {
  const linesCount = sandboxTextarea.value.split('\n').length;
  sandboxLineNumbers.innerHTML = '';
  for (let i = 1; i <= linesCount; i++) {
    const span = document.createElement('span');
    span.textContent = i;
    sandboxLineNumbers.appendChild(span);
  }
}

sandboxTextarea.addEventListener('input', updateSandboxLineNumbers);
sandboxTextarea.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = sandboxTextarea.selectionStart;
    const end = sandboxTextarea.selectionEnd;
    sandboxTextarea.value = sandboxTextarea.value.substring(0, start) + "    " + sandboxTextarea.value.substring(end);
    sandboxTextarea.selectionStart = sandboxTextarea.selectionEnd = start + 4;
    updateSandboxLineNumbers();
  }
});

sandboxRunBtn.addEventListener('click', () => {
  playSound('click');
  const code = sandboxTextarea.value;
  
  sandboxConsole.innerHTML = '';
  const runLine = document.createElement('div');
  runLine.className = 'console-line run-msg';
  runLine.textContent = '>>> Running code...';
  sandboxConsole.appendChild(runLine);
  
  const result = evaluatePython(code);
  
  if (result.success) {
    if (result.outputs.length === 0) {
      const line = document.createElement('div');
      line.className = 'console-line system-msg';
      line.textContent = '>>> Code completed successfully with no output.';
      sandboxConsole.appendChild(line);
    } else {
      result.outputs.forEach(out => {
        const line = document.createElement('div');
        line.className = 'console-line';
        line.textContent = out;
        sandboxConsole.appendChild(line);
      });
    }
    playSound('success');
  } else {
    const line = document.createElement('div');
    line.className = 'console-line error-msg';
    line.textContent = `>>> RuntimeError: ${result.error}`;
    sandboxConsole.appendChild(line);
    playSound('error');
  }
  
  sandboxConsole.scrollTop = sandboxConsole.scrollHeight;
});

sandboxClearBtn.addEventListener('click', () => {
  playSound('click');
  sandboxTextarea.value = '';
  updateSandboxLineNumbers();
});

sandboxClearConsoleBtn.addEventListener('click', () => {
  playSound('click');
  sandboxConsole.innerHTML = '';
});

// Sound Toggle
soundToggleBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    soundOnIcon.classList.remove('hidden');
    soundOffIcon.classList.add('hidden');
    playSound('click');
  } else {
    soundOnIcon.classList.add('hidden');
    soundOffIcon.classList.remove('hidden');
  }
});

// Return home when logo clicked
document.getElementById("logo-trigger").addEventListener('click', () => {
  playSound('click');
  switchView('learn');
});

// Initialize dashboard on load
window.addEventListener('DOMContentLoaded', () => {
  createProfileHeaderControls();

  const lastProfile = loadLastActiveProfile();
  if (lastProfile) {
    setActiveProfile(lastProfile);
    renderDashboard();
  } else {
    updateProfileUI();
    showProfileScreen();
  }
});
