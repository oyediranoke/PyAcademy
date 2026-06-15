// PyAcademy Course Curriculum & Application Controller

// 1. Modules Curriculum Data
const MODULES = [
  {
    id: 1,
    title: "Hello, Python!",
    tag: "Module 1",
    icon: "🐍",
    description: "Learn how to output text and understand basic Python code syntax.",
    xpValue: 40,
    steps: [
      {
        type: "theory",
        title: "What is Python?",
        body: "Python is a very popular coding language. It is designed to look like simple English, which makes it perfect to learn! The most common starting command is <code>print()</code>, which displays messages on the screen.",
        code: "# The print command outputs messages\nprint(\"Hello, World!\")\nprint(\"Welcome to Python!\")"
      },
      {
        type: "quiz",
        title: "Checking print()",
        question: "Which of these is the correct way to output 'Learn Python' on the screen?",
        options: [
          "show(\"Learn Python\")",
          "print(\"Learn Python\")",
          "output(\"Learn Python\")"
        ],
        answerIndex: 1,
        hint: "Python uses the built-in function named 'print' to show text."
      },
      {
        type: "blank",
        title: "Fill in the Blank",
        question: "Fill in the missing command to display 'Python is fun!'.",
        codeTemplate: "[blank](\"Python is fun!\")",
        answer: "print",
        hint: "The command starts with a 'p' and is followed by parentheses."
      },
      {
        type: "code",
        title: "Write Your Code!",
        question: "Complete the code below to print the message 'I am coding!' to the terminal.",
        starterCode: "# Print 'I am coding!' below\n",
        expectedOutput: ["I am coding!"],
        hint: "Write: print(\"I am coding!\")"
      }
    ]
  },
  {
    id: 2,
    title: "Super Variables",
    tag: "Module 2",
    icon: "📦",
    description: "Learn how to store numbers, words, and secrets inside variable boxes.",
    xpValue: 50,
    steps: [
      {
        type: "theory",
        title: "What is a Variable?",
        body: "Variables are like magical storage boxes! You can write a label on the box and put data inside it. For example, <code>toy = 'Robot'</code>. Whenever you print <code>toy</code>, Python looks inside the box and shows 'Robot'!",
        code: "# Create a variable named toy and set it to \"Robot\"\ntoy = \"Robot\"\nprint(toy)\n\n# Storing a number\npoints = 100\nprint(points)"
      },
      {
        type: "quiz",
        title: "Storing Numbers",
        question: "How do you store the number 42 inside a variable named 'magic_number'?",
        options: [
          "magic_number = 42",
          "42 = magic_number",
          "magic_number == 42"
        ],
        answerIndex: 0,
        hint: "In Python, we use a single equals sign (=) to assign a value to a variable box."
      },
      {
        type: "blank",
        title: "Fill in the Variable",
        question: "Fill in the blank to print the value of the 'score' variable.",
        codeTemplate: "score = 500\nprint([blank])",
        answer: "score",
        hint: "Pass the variable name itself inside print() without using quotation marks."
      },
      {
        type: "code",
        title: "Create a Variable",
        question: "Create a variable named 'age' and set its value to 10. Then print the variable.",
        starterCode: "# 1. Create a variable age and set it to 10\n# 2. print it below\n",
        expectedVars: { age: 10 },
        expectedOutput: ["10"],
        hint: "Write:\nage = 10\nprint(age)"
      }
    ]
  },
  {
    id: 3,
    title: "Making Decisions",
    tag: "Module 3",
    icon: "🚦",
    description: "Make decisions in code using if, else, and comparisons.",
    xpValue: 50,
    steps: [
      {
        type: "theory",
        title: "Checking Choices",
        body: "We use <code>if</code> statements to check conditions and make decisions! For example, if a player's score is greater than 50, print 'Winner!'. In Python, you must indent (add 4 spaces) to show which lines of code run inside the decision block.",
        code: "score = 80\nif score > 50:\n    print(\"Winner!\")\nelse:\n    print(\"Try again!\")"
      },
      {
        type: "quiz",
        title: "Understanding Indentation",
        question: "How does Python identify which lines of code run inside an 'if' block?",
        options: [
          "By looking at curly brackets {}",
          "By adding 4 spaces of indentation",
          "By writing 'END' at the end of the block"
        ],
        answerIndex: 1,
        hint: "Python uses spacing (indentation) to define blocks of code."
      },
      {
        type: "blank",
        title: "Condition Check",
        question: "Fill in the missing statement to check if temperature is cold.",
        codeTemplate: "temp = 10\n[blank] temp < 15:\n    print(\"Brrr!\")",
        answer: "if",
        hint: "We use 'if' followed by a condition to start a decision check."
      },
      {
        type: "code",
        title: "Decision Challenge",
        question: "Finish the code to print 'Unlocked' if password is equal to 'secret'.",
        starterCode: "password = \"secret\"\n# Write your if block below (don't forget the colon and indentation!)\n",
        expectedOutput: ["Unlocked"],
        hint: "Write:\nif password == \"secret\":\n    print(\"Unlocked\")"
      }
    ]
  },
  {
    id: 4,
    title: "Repeat Loops",
    tag: "Module 4",
    icon: "🔁",
    description: "Automate code repetition using for loops and ranges.",
    xpValue: 60,
    steps: [
      {
        type: "theory",
        title: "Introducing Loops",
        body: "Loops tell Python to do something multiple times. Instead of typing print 3 times, we write a loop: <code>for i in range(3):</code>. This repeats the indented code inside it 3 times!",
        code: "# Repeat print 3 times\nfor i in range(3):\n    print(\"Happy Coding!\")"
      },
      {
        type: "quiz",
        title: "Loop Iterations",
        question: "How many times will a loop starting with 'for i in range(6):' run?",
        options: [
          "6 times",
          "5 times",
          "0 times"
        ],
        answerIndex: 0,
        hint: "range(N) creates a list of numbers from 0 to N-1, repeating N times."
      },
      {
        type: "blank",
        title: "Loop Syntax",
        question: "Fill in the missing loop keyword.",
        codeTemplate: "[blank] i in range(3):\n    print(\"Repetitions!\")",
        answer: "for",
        hint: "A standard loop statement in Python begins with 'for'."
      },
      {
        type: "code",
        title: "Loop Master",
        question: "Use a 'for' loop to print 'Awesome' 4 times.",
        starterCode: "# Use a loop to print 'Awesome' 4 times\n",
        expectedOutput: ["Awesome", "Awesome", "Awesome", "Awesome"],
        hint: "Write:\nfor i in range(4):\n    print(\"Awesome\")"
      }
    ]
  }
];


// Review Question Bank: each module has more than 10 questions.
// The app randomly selects 10 at the start of each module attempt.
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
    { type: "blank", question: "Fill in the command to display Hello.", codeTemplate: "[blank](\"Hello\")", answer: "print" },
    { type: "blank", question: "Fill in the missing text to display Welcome.", codeTemplate: "print([blank])", answer: "\"Welcome\"" },
    { type: "blank", question: "Complete the comment symbol.", codeTemplate: "[blank] This is a comment", answer: "#" },
    { type: "blank", question: "Complete the command.", codeTemplate: "print[blank]\"Hi\")", answer: "(" }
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
    { type: "blank", question: "Fill in the variable name to print the score.", codeTemplate: "score = 50\nprint([blank])", answer: "score" },
    { type: "blank", question: "Fill in the missing assignment symbol.", codeTemplate: "name [blank] \"Esther\"", answer: "=" },
    { type: "blank", question: "Fill in the value stored in age.", codeTemplate: "age = [blank]", answer: "10" },
    { type: "blank", question: "Fill in the variable name.", codeTemplate: "[blank] = \"Robot\"", answer: "toy" }
  ],
  3: [
    { type: "mcq", question: "Which keyword starts a decision in Python?", options: ["if", "when", "choose"], answerIndex: 0 },
    { type: "mcq", question: "Which keyword runs when the if condition is false?", options: ["else", "other", "finish"], answerIndex: 0 },
    { type: "mcq", question: "Which operator checks equality?", options: ["=", "==", "=>"], answerIndex: 1 },
    { type: "mcq", question: "What does > mean?", options: ["Less than", "Greater than", "Equal to"], answerIndex: 1 },
    { type: "mcq", question: "Why is indentation important?", options: ["It shows code blocks", "It changes colors", "It saves files"], answerIndex: 0 },
    { type: "mcq", question: "Which line is correct?", options: ["if score > 50:", "if score > 50", "if score > 50 then"], answerIndex: 0 },
    { type: "mcq", question: "What does <= mean?", options: ["Less than or equal to", "Greater than", "Not equal"], answerIndex: 0 },
    { type: "mcq", question: "What is the opposite of true in an if check?", options: ["False", "Print", "Range"], answerIndex: 0 },
    { type: "blank", question: "Fill in the keyword.", codeTemplate: "[blank] age > 10:\n    print(\"Older\")", answer: "if" },
    { type: "blank", question: "Fill in the missing equality operator.", codeTemplate: "password [blank] \"secret\"", answer: "==" },
    { type: "blank", question: "Fill in the else keyword.", codeTemplate: "if score > 50:\n    print(\"Win\")\n[blank]:\n    print(\"Try again\")", answer: "else" },
    { type: "blank", question: "Fill in the missing colon.", codeTemplate: "if temp < 15[blank]\n    print(\"Cold\")", answer: ":" }
  ],
  4: [
    { type: "mcq", question: "Which keyword starts a for loop?", options: ["for", "repeat", "loop"], answerIndex: 0 },
    { type: "mcq", question: "How many times does range(3) repeat?", options: ["2", "3", "4"], answerIndex: 1 },
    { type: "mcq", question: "What does a loop help you do?", options: ["Repeat code", "Delete code", "Change font"], answerIndex: 0 },
    { type: "mcq", question: "Which line is correct?", options: ["for i in range(4):", "for range i 4", "repeat i in 4"], answerIndex: 0 },
    { type: "mcq", question: "What numbers does range(4) create?", options: ["0, 1, 2, 3", "1, 2, 3, 4", "4 only"], answerIndex: 0 },
    { type: "mcq", question: "What must be indented inside a loop?", options: ["The repeated code", "The title", "The browser"], answerIndex: 0 },
    { type: "mcq", question: "How many times does range(1) repeat?", options: ["0", "1", "2"], answerIndex: 1 },
    { type: "mcq", question: "Which command can be repeated inside a loop?", options: ["print()", "Only numbers", "None"], answerIndex: 0 },
    { type: "blank", question: "Fill in the loop keyword.", codeTemplate: "[blank] i in range(3):\n    print(\"Hi\")", answer: "for" },
    { type: "blank", question: "Fill in the range number to repeat 5 times.", codeTemplate: "for i in range([blank]):\n    print(\"Go\")", answer: "5" },
    { type: "blank", question: "Fill in the missing colon.", codeTemplate: "for i in range(2)[blank]\n    print(\"Loop\")", answer: ":" },
    { type: "blank", question: "Fill in the function name.", codeTemplate: "for i in [blank](4):\n    print(\"Again\")", answer: "range" }
  ]
};

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRandomReviewQuestions(moduleId, count = 10) {
  const bank = REVIEW_QUESTION_BANK[moduleId] || [];
  return shuffleArray(bank).slice(0, Math.min(count, bank.length));
}

function addReviewStepsToModules() {
  MODULES.forEach(mod => {
    const alreadyHasReview = mod.steps.some(step => step.type === "review");
    if (!alreadyHasReview) {
      mod.steps.push({
        type: "review",
        title: "Final Review Challenge",
        passMark: 7
      });
    }
  });
}

addReviewStepsToModules();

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
let totalXP = parseInt(localStorage.getItem("pyacademy_xp") || "0");
let completedModuleIds = JSON.parse(localStorage.getItem("pyacademy_completed_modules") || "[]");

let currentActiveModuleIndex = null;
let currentStepIndex = null;
let selectedQuizOption = null;
let currentReviewQuestions = [];
let reviewAnswers = {};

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

// Initialize state UI
totalXpLabel.textContent = `${totalXP} XP`;

// 5. Dashboard Card Renderer
function renderDashboard() {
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
  currentReviewQuestions = getRandomReviewQuestions(MODULES[modIndex].id, 10);
  reviewAnswers = {};
  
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
  else if (step.type === 'code') {
    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="lesson-body">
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
    reviewAnswers = {};

    lessonCard.innerHTML = `
      <h2>${step.title}</h2>
      <div class="lesson-body">
        <p class="question-prompt">Answer 10 randomly selected questions. You need at least ${step.passMark}/10 to pass.</p>
        <div class="review-questions-list">
          ${currentReviewQuestions.map((q, qIndex) => `
            <div class="review-question-card">
              <p class="review-question-title">${qIndex + 1}. ${q.question}</p>
              ${q.type === 'mcq' ? `
                <div class="quiz-options-list">
                  ${q.options.map((opt, i) => `
                    <button class="review-option-btn" data-q="${qIndex}" data-index="${i}">${opt}</button>
                  `).join('')}
                </div>
              ` : `
                <div class="blank-code-container review-blank-code">
                  ${highlightTemplateCode(q.codeTemplate)}
                </div>
              `}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    checkBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');

    lessonCard.querySelectorAll(".review-option-btn").forEach(btn => {
      btn.addEventListener('click', () => {
        playSound('click');
        const questionIndex = btn.getAttribute("data-q");
        lessonCard.querySelectorAll(`.review-option-btn[data-q="${questionIndex}"]`).forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        reviewAnswers[questionIndex] = parseInt(btn.getAttribute("data-index"), 10);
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
  else if (step.type === 'review') {
    let score = 0;
    let unanswered = 0;

    currentReviewQuestions.forEach((question, questionIndex) => {
      if (question.type === 'mcq') {
        const selectedAnswer = reviewAnswers[questionIndex];
        if (selectedAnswer === undefined) {
          unanswered++;
        } else if (selectedAnswer === question.answerIndex) {
          score++;
        }
      } else if (question.type === 'blank') {
        const input = lessonCard.querySelectorAll(".review-blank-code .blank-input")[questionIndex - currentReviewQuestions.slice(0, questionIndex).filter(q => q.type === 'mcq').length];
        const userAnswer = input ? input.value.trim() : "";
        if (!userAnswer) {
          unanswered++;
        } else if (userAnswer.toLowerCase() === question.answer.toLowerCase()) {
          score++;
        }
      }
    });

    if (unanswered > 0) {
      playSound('error');
      alert(`Please answer all questions first. You still have ${unanswered} unanswered question(s).`);
      return;
    }

    isCorrect = score >= step.passMark;
    customHint = `You scored ${score}/10. You need ${step.passMark}/10 to pass. Review the lesson and try again.`;

    if (isCorrect) {
      feedbackSuccessInfo.querySelector("p").textContent = `Great work! You scored ${score}/10 and passed the review.`;
    }
  }
  else if (step.type === 'code') {
    const textarea = document.getElementById("completion-textarea");
    const userCode = textarea ? textarea.value : "";
    
    // Evaluate Python code
    const result = evaluatePython(userCode);
    
    if (result.success) {
      isCorrect = true;
      
      // 1. Verify expected output match
      if (step.expectedOutput) {
        if (result.outputs.length !== step.expectedOutput.length) {
          isCorrect = false;
          customHint = `Expected code to print exactly ${step.expectedOutput.length} line(s). Your output: ${result.outputs.join(', ') || 'nothing'}`;
        } else {
          for (let i = 0; i < step.expectedOutput.length; i++) {
            if (result.outputs[i] !== step.expectedOutput[i]) {
              isCorrect = false;
              customHint = `Line ${i+1} output should be '${step.expectedOutput[i]}'. You printed '${result.outputs[i]}'`;
            }
          }
        }
      }
      
      // 2. Verify variables values match
      if (isCorrect && step.expectedVars) {
        for (const key in step.expectedVars) {
          if (result.vars[key] !== step.expectedVars[key]) {
            isCorrect = false;
            customHint = `Expected variable '${key}' to equal ${step.expectedVars[key]}. Current: ${result.vars[key] || 'undefined'}`;
          }
        }
      }
    } else {
      isCorrect = false;
      customHint = `Code Error: ${result.error}`;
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
  
  // Award XP points
  const alreadyCompleted = completedModuleIds.includes(activeModule.id);
  let earnedXp = 0;
  if (!alreadyCompleted) {
    earnedXp = activeModule.xpValue;
    totalXP += earnedXp;
    completedModuleIds.push(activeModule.id);
    
    localStorage.setItem("pyacademy_xp", totalXP.toString());
    localStorage.setItem("pyacademy_completed_modules", JSON.stringify(completedModuleIds));
  }
  
  // Update UI XP label
  totalXpLabel.textContent = `${totalXP} XP`;
  
  congratsModuleName.textContent = activeModule.title;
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
  renderDashboard();
});
