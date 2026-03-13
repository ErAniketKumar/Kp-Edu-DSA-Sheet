const fs = require('fs');
const path = require('path');

// Read the generated file, fix the duplicate pattern issue, and merge Binary Search topics
const raw = fs.readFileSync(path.join(__dirname, '..', 'src', 'patternData.js'), 'utf-8');

// Parse the exported array using a simple eval approach
const dataMatch = raw.match(/export const PATTERN_DATA = (\[[\s\S]*?\n\]);/);
if (!dataMatch) { console.error('Could not parse'); process.exit(1); }

// Use Function constructor to eval safely
const data = new Function('return ' + dataMatch[1])();

// Fix: merge duplicate patterns (empty name pattern + desc-as-name pattern)
function fixPatterns(patterns) {
  const fixed = [];
  for (let i = 0; i < patterns.length; i++) {
    const p = patterns[i];
    // If this pattern has no problems and the next one has its desc as the name
    if (p.problems.length === 0 && i + 1 < patterns.length) {
      const next = patterns[i + 1];
      if (next.name === p.desc || next.problems.length > 0) {
        // Merge: use current pattern's name and desc, but next pattern's problems
        fixed.push({
          name: p.name,
          desc: p.desc,
          problems: next.problems,
        });
        i++; // skip next
        continue;
      }
    }
    if (p.problems.length > 0 || !fixed.some(f => f.desc === p.name)) {
      fixed.push(p);
    }
  }
  return fixed;
}

// Fix: merge duplicate topics (e.g., multiple "Binary Search" entries)
const topicMap = new Map();
const mergedData = [];

for (const topic of data) {
  const fixedPatterns = fixPatterns(topic.patterns);
  
  if (topicMap.has(topic.topic)) {
    // Merge patterns into existing topic
    const existing = topicMap.get(topic.topic);
    existing.patterns.push(...fixedPatterns);
  } else {
    const entry = { ...topic, patterns: fixedPatterns };
    topicMap.set(topic.topic, entry);
    mergedData.push(entry);
  }
}

// Remove empty patterns (no problems and desc is empty)
for (const topic of mergedData) {
  topic.patterns = topic.patterns.filter(p => p.problems.length > 0 || p.name);
}

// Re-number all problem IDs
let globalId = 0;
for (const topic of mergedData) {
  for (const pat of topic.patterns) {
    for (const prob of pat.problems) {
      globalId++;
      prob.id = globalId;
    }
  }
}

// Generate output
let output = 'export const PATTERN_DATA = [\n';
for (const topic of mergedData) {
  output += `  {\n`;
  output += `    topic: ${JSON.stringify(topic.topic)},\n`;
  output += `    description: ${JSON.stringify(topic.description)},\n`;
  output += `    icon: ${JSON.stringify(topic.icon)},\n`;
  output += `    color: ${JSON.stringify(topic.color)},\n`;
  output += `    patterns: [\n`;
  for (const pat of topic.patterns) {
    output += `      { name: ${JSON.stringify(pat.name)}, desc: ${JSON.stringify(pat.desc)}, problems: [\n`;
    for (const prob of pat.problems) {
      output += `        { id: ${prob.id}, name: ${JSON.stringify(prob.name)}, difficulty: ${JSON.stringify(prob.difficulty)}, companies: ${JSON.stringify(prob.companies)} },\n`;
    }
    output += `      ] },\n`;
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
let total = 0;
for (const t of mergedData) {
  let tc = 0;
  for (const p of t.patterns) tc += p.problems.length;
  console.log(`${t.topic}: ${t.patterns.length} patterns, ${tc} problems`);
  total += tc;
}
console.log(`\nTotal: ${mergedData.length} topics, ${total} problems`);
