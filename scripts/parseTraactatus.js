import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const raw = readFileSync(join(__dirname, '../../tractatus.txt'), 'utf-8');

// Find the start of actual propositions (after preface)
const lines = raw.split('\n');
const propositions = [];

// Regex to match proposition numbers at start of line
// Matches: 1, 1.1, 1.11, 2.0121, etc. (only 1-7 as valid roots)
// Must be single digit OR digit.decimals (not 1739, 10000, etc.)
const propositionStartRegex = /^([1-7](?:\.\d+)?)\s+(.*)$/;

let currentProposition = null;

for (const line of lines) {
  const match = line.match(propositionStartRegex);

  if (match) {
    // Save previous proposition if exists
    if (currentProposition) {
      propositions.push(currentProposition);
    }

    currentProposition = {
      number: match[1],
      text: match[2].trim()
    };
  } else if (currentProposition && line.trim()) {
    // Continue previous proposition (multi-line)
    currentProposition.text += ' ' + line.trim();
  }
}

// Don't forget the last one
if (currentProposition) {
  propositions.push(currentProposition);
}

// Build hierarchical structure
function getParentNumber(num) {
  if (!num.includes('.')) return null;

  const parts = num.split('.');
  const decimal = parts[1];

  // 1.1 -> parent is 1
  // 1.11 -> parent is 1.1
  // 2.0121 -> parent is 2.012

  if (decimal.length === 1) {
    return parts[0]; // 1.1 -> 1
  }

  return parts[0] + '.' + decimal.slice(0, -1);
}

function getDepth(num) {
  if (!num.includes('.')) return 0;
  return num.split('.')[1].length;
}

// Create a map for quick lookup
const propMap = new Map();
propositions.forEach(p => {
  propMap.set(p.number, { ...p, children: [], depth: getDepth(p.number) });
});

// Build tree
const roots = [];
propMap.forEach((prop, num) => {
  const parentNum = getParentNumber(num);
  if (parentNum && propMap.has(parentNum)) {
    propMap.get(parentNum).children.push(prop);
  } else if (!num.includes('.')) {
    // Top-level proposition (1, 2, 3, etc.)
    roots.push(prop);
  } else {
    // Orphan - attach to nearest ancestor
    let ancestor = parentNum;
    while (ancestor && !propMap.has(ancestor)) {
      ancestor = getParentNumber(ancestor);
    }
    if (ancestor && propMap.has(ancestor)) {
      propMap.get(ancestor).children.push(prop);
    } else {
      // Attach to root number
      const rootNum = num.split('.')[0];
      if (propMap.has(rootNum)) {
        propMap.get(rootNum).children.push(prop);
      }
    }
  }
});

// Sort children by number
function sortChildren(node) {
  node.children.sort((a, b) => {
    const aNum = parseFloat(a.number);
    const bNum = parseFloat(b.number);
    return aNum - bNum;
  });
  node.children.forEach(sortChildren);
}

roots.forEach(sortChildren);
roots.sort((a, b) => parseInt(a.number) - parseInt(b.number));

console.log(`Parsed ${propositions.length} propositions`);
console.log(`Root propositions: ${roots.map(r => r.number).join(', ')}`);

// Write output
writeFileSync(
  join(__dirname, '../src/data/tractatus.json'),
  JSON.stringify(roots, null, 2)
);

console.log('Written to src/data/tractatus.json');
