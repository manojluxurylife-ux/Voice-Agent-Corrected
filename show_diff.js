import fs from 'fs';

const b1 = fs.readFileSync('block1.txt', 'utf8').split('\n');
const b2 = fs.readFileSync('block2.txt', 'utf8').split('\n');

console.log('Block 1 lines count:', b1.length);
console.log('Block 2 lines count:', b2.length);

// Print first 50 lines differences or search for key components
// Let's print the entire block2.txt so we can review the whole downloaded drafting view design.
console.log("Saving full block2.txt print...");
