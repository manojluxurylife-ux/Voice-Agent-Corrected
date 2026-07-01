import fs from 'fs';

const b1 = fs.readFileSync('block1.txt', 'utf8').split('\n').map(l => l.trim());
const b2 = fs.readFileSync('block2.txt', 'utf8').split('\n').map(l => l.trim());

console.log("Analyzing differences...");

// Print differences in code structure, especially looking for any additions or modifications in block2 (the new one)
// we can do a simple LCS or line-by-line mismatch check. Let's print out lines in b2 that don't exist in b1.
const b1Set = new Set(b1);
const uniqueInB2 = b2.filter(line => line && !b1Set.has(line));

console.log(`Unique lines in the new drafting view (b2) [Count: ${uniqueInB2.length}]:`);
uniqueInB2.slice(0, 50).forEach((line, index) => {
  console.log(`${index + 1}: ${line}`);
});
