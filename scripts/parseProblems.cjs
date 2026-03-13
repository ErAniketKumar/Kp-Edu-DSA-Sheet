const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync(path.join(__dirname, '..', 'requirement_docs', 'requirement_docs3.txt'), 'utf-8');
const lines = raw.split(/\r?\n/);

// Known topic headers and their metadata
const topicMeta = {
  "Array": { icon: "📊", color: "#22d3ee" },
  "Strings": { icon: "🔤", color: "#a78bfa" },
  "Binary Search": { icon: "🔍", color: "#f472b6" },
  "Stack": { icon: "📚", color: "#fb923c" },
  "Linked List": { icon: "🔗", color: "#34d399" },
  "Double Linked List": { icon: "↔️", color: "#2dd4bf" },
  "HashMap": { icon: "🗂️", color: "#fbbf24" },
  "Heap": { icon: "⛰️", color: "#c084fc" },
  "Recursion": { icon: "🔄", color: "#818cf8" },
  "Tree": { icon: "🌳", color: "#4ade80" },
  "Binary Search Tree": { icon: "🌲", color: "#22c55e" },
  "Graph": { icon: "🕸️", color: "#06b6d4" },
  "Backtracking": { icon: "🔙", color: "#f43f5e" },
  "Greedy": { icon: "💰", color: "#eab308" },
  "Dynamic Programming": { icon: "🧩", color: "#ec4899" },
  "Trie": { icon: "🔡", color: "#14b8a6" },
  "Bit Manipulation": { icon: "⚡", color: "#f59e0b" },
};

const topicDescs = {
  "Array": "Fundamental collection of elements stored at contiguous memory locations.",
  "Strings": "Sequence of characters and common string manipulation patterns.",
  "Binary Search": "Efficient search algorithm that divides the search interval in half.",
  "Stack": "LIFO (Last In First Out) data structure patterns.",
  "Linked List": "Linear data structure where elements are not stored at contiguous memory locations.",
  "Double Linked List": "Linked List with navigation in both forward and backward directions.",
  "HashMap": "Key-value pair data structure for O(1) average time complexity lookups.",
  "Heap": "Priority Queue data structure for efficient retrieval of highest/lowest priority elements.",
  "Recursion": "Solving problems by breaking them down into smaller, self-similar subproblems.",
  "Tree": "Hierarchical data structure with a root value and subtrees of children.",
  "Binary Search Tree": "Tree data structure where left child < root < right child.",
  "Graph": "Non-linear data structure consisting of nodes and edges.",
  "Backtracking": "Algorithmic technique for solving problems recursively by trying to build a solution incrementally.",
  "Greedy": "Algorithm paradigm that follows the problem solving heuristic of making the locally optimal choice.",
  "Dynamic Programming": "Optimization method involving breaking down problems into simpler subproblems and storing their solutions.",
  "Trie": "Tree-based data structure used for efficiently storing and retrieving keys in a dataset of strings.",
  "Bit Manipulation": "Techniques that perform operations on data at the bit level.",
};

const topicNames = Object.keys(topicMeta);
const difficulties = ['Easy', 'Medium', 'Hard'];
const knownCompanies = ['Amazon','Google','Microsoft','Facebook','Goldman Sachs','Flipkart','Paytm','PhonePe','Adobe','Morgan Stanley','DE Shaw','Sumo Logic','PayPal','Apple','Zomato','Swiggy','LinkedIn','Myntra','Uber','Cisco','Ola','Kart'];

// Pattern descriptions (known from requirement_doc2)
const patternDescs = {};
// We'll detect patterns by the "0/N" count line

let result = [];
let currentTopic = null;
let currentPattern = null;
let currentProblems = [];
let i = 0;

function isTopicHeader(line) {
  return topicNames.includes(line.trim());
}

function isPatternCount(line) {
  return /^0\/\d+$/.test(line.trim());
}

function isDifficulty(line) {
  return difficulties.includes(line.trim());
}

function isCompanyOrRef(line) {
  const t = line.trim();
  if (!t) return true;
  if (t === 'GeeksForGeeks') return true;
  if (knownCompanies.includes(t)) return true;
  // Single letter abbreviations for companies
  if (t.length <= 2 && /^[A-Z]/.test(t)) return true;
  return false;
}

// State machine parsing
let state = 'seeking_topic';
let patternName = '';
let patternDesc = '';
let problemName = '';
let problemCompanies = [];
let problemDifficulty = '';

function finishProblem() {
  if (problemName) {
    // deduplicate companies
    const uniqueCompanies = [...new Set(problemCompanies)];
    currentProblems.push({
      name: problemName,
      difficulty: problemDifficulty.toLowerCase() || 'medium',
      companies: uniqueCompanies,
    });
    problemName = '';
    problemCompanies = [];
    problemDifficulty = '';
  }
}

function finishPattern() {
  finishProblem();
  if (currentPattern && currentProblems.length > 0) {
    currentPattern.problems = [...currentProblems];
  }
  currentProblems = [];
}

function finishTopic() {
  finishPattern();
}

// Parse line by line
for (i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  // Skip empty lines and known non-content
  if (!line) continue;
  if (line === 'RB Sheet for DSA Mastery') continue;
  if (line === 'Track your journey to cracking the coding interview.') continue;
  if (line === 'Pattern-Wise') continue;
  if (line === 'Last Minute 100') continue;
  if (line.startsWith('Keep pushing')) continue;
  if (line.startsWith("You're building")) continue;
  if (line === 'Total Solved') continue;
  if (line === 'Search problems...') continue;
  if (line === '⌘K') continue;
  if (line === 'Difficulty') continue;
  if (line === 'Topic') continue;
  if (line === 'Company') continue;
  if (line === 'Pattern Wise Sheet') continue;
  if (line === 'Master data structures and algorithms topic by topic') continue;
  if (line === 'Streak') continue;
  if (/^\d+$/.test(line) && parseInt(line) <= 400) continue; // skip pure numbers like counts
  if (line === '/ 375' || line === '/ 74' || line === '/ 245' || line === '/ 56') continue;
  if (line === '0%') continue;

  // Check if this is a topic header
  if (isTopicHeader(line)) {
    finishTopic();
    const meta = topicMeta[line] || { icon: "📌", color: "#888" };
    currentTopic = {
      topic: line,
      description: topicDescs[line] || '',
      icon: meta.icon,
      color: meta.color,
      patterns: [],
    };
    result.push(currentTopic);
    // Next non-empty line should be the topic description (skip it since we have it)
    continue;
  }

  // Check if this is a topic description we already know
  if (currentTopic && Object.values(topicDescs).includes(line)) {
    continue;
  }

  // Check for pattern count like "0/6"
  if (isPatternCount(line)) {
    // The previous non-empty lines were pattern name and desc
    continue;
  }

  // Check if this line could be a pattern name (followed by a description, then 0/N)
  // Look ahead to see if there's a "0/N" pattern coming
  let isPattern = false;
  if (currentTopic) {
    // Look ahead for 0/N within next 3 non-empty lines
    let lookAhead = 0;
    let nonEmptyCount = 0;
    for (let j = i + 1; j < Math.min(i + 6, lines.length); j++) {
      const nextLine = lines[j].trim();
      if (!nextLine) continue;
      nonEmptyCount++;
      if (isPatternCount(nextLine) && nonEmptyCount <= 2) {
        isPattern = true;
        break;
      }
      if (nonEmptyCount > 2) break;
    }
  }

  if (isPattern) {
    finishPattern();
    patternName = line;
    // Get the description from next line
    let descLine = '';
    for (let j = i + 1; j < lines.length; j++) {
      const nl = lines[j].trim();
      if (!nl) continue;
      if (isPatternCount(nl)) break;
      descLine = nl;
      break;
    }
    currentPattern = {
      name: patternName,
      desc: descLine,
      problems: [],
    };
    currentTopic.patterns.push(currentPattern);
    continue;
  }

  // Skip pattern descriptions (already captured)
  if (currentPattern && line === currentPattern.desc) continue;

  // Check for difficulty
  if (isDifficulty(line)) {
    problemDifficulty = line;
    continue;
  }

  // Check for GeeksForGeeks or company names
  if (line === 'GeeksForGeeks') {
    finishProblem();
    continue;
  }

  if (knownCompanies.includes(line)) {
    problemCompanies.push(line);
    continue;
  }

  // Single letter company abbreviation
  if (line.length <= 2 && /^[A-Z]/.test(line)) {
    continue;
  }

  // If we reach here and have a current pattern, this might be a problem name
  if (currentPattern) {
    // If we already have a problem name in progress, finish it
    if (problemName && problemDifficulty) {
      finishProblem();
    } else if (problemName && !problemDifficulty) {
      // Could be companies we didn't recognize, or a new problem
      // Check if this looks like a problem name (not a company)
      if (!isCompanyOrRef(line) && line.length > 2) {
        finishProblem();
      }
    }
    
    if (!problemName || (problemName && problemDifficulty) || (!problemDifficulty && !isCompanyOrRef(line) && line.length > 2)) {
      if (!problemName) {
        problemName = line;
        problemCompanies = [];
        problemDifficulty = '';
      }
    }
  }
}

finishTopic();

// Generate JS output
let output = 'export const PATTERN_DATA = [\n';
let globalProblemId = 0;

for (const topic of result) {
  output += `  {\n`;
  output += `    topic: ${JSON.stringify(topic.topic)},\n`;
  output += `    description: ${JSON.stringify(topic.description)},\n`;
  output += `    icon: ${JSON.stringify(topic.icon)},\n`;
  output += `    color: ${JSON.stringify(topic.color)},\n`;
  output += `    patterns: [\n`;
  
  for (const pat of topic.patterns) {
    output += `      {\n`;
    output += `        name: ${JSON.stringify(pat.name)},\n`;
    output += `        desc: ${JSON.stringify(pat.desc)},\n`;
    output += `        problems: [\n`;
    
    for (const prob of pat.problems) {
      globalProblemId++;
      const companies = prob.companies.length > 0 ? prob.companies.slice(0, 3) : [];
      output += `          { id: ${globalProblemId}, name: ${JSON.stringify(prob.name)}, difficulty: ${JSON.stringify(prob.difficulty)}, companies: ${JSON.stringify(companies)} },\n`;
    }
    
    output += `        ],\n`;
    output += `      },\n`;
  }
  
  output += `    ],\n`;
  output += `  },\n`;
}

output += `];\n\n`;
output += `export const TOTAL_PROBLEMS = PATTERN_DATA.reduce(\n`;
output += `  (sum, topic) => sum + topic.patterns.reduce((s, p) => s + p.problems.length, 0), 0\n`;
output += `);\n\n`;
output += `export const TOTAL_PATTERNS = PATTERN_DATA.reduce(\n`;
output += `  (sum, topic) => sum + topic.patterns.length, 0\n`;
output += `);\n`;

fs.writeFileSync(path.join(__dirname, '..', 'src', 'patternData.js'), output, 'utf-8');

// Stats
let totalProblems = 0;
for (const t of result) {
  let topicCount = 0;
  for (const p of t.patterns) {
    topicCount += p.problems.length;
  }
  console.log(`${t.topic}: ${t.patterns.length} patterns, ${topicCount} problems`);
  totalProblems += topicCount;
}
console.log(`\nTotal: ${result.length} topics, ${totalProblems} problems`);
