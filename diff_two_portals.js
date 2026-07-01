import fs from 'fs';

const p1 = 'drafting_temp/manojtravelworld-ship-it-Modified-Drafter-08dcb18/src/components/AdvocatePortal.tsx';
const p2 = 'drafting_temp/manojbillionaire-Drafting-Prompt-fixed-8d598d6/src/components/AdvocatePortal.tsx';

if (fs.existsSync(p1) && fs.existsSync(p2)) {
  const f1 = fs.readFileSync(p1, 'utf8');
  const f2 = fs.readFileSync(p2, 'utf8');
  
  if (f1 === f2) {
    console.log("The two AdvocatePortal.tsx files are 100% IDENTICAL!");
  } else {
    console.log("AdvocatePortal.tsx has differences! Comparing line contents...");
    const l1 = f1.split('\n');
    const l2 = f2.split('\n');
    
    console.log(`File 1: ${l1.length} lines, File 2: ${l2.length} lines`);
    
    // Simple line differences
    let diffs = 0;
    for (let i = 0; i < Math.max(l1.length, l2.length); i++) {
      if (l1[i] !== l2[i]) {
        diffs++;
        if (diffs <= 30) {
          console.log(`Line ${i + 1}:`);
          console.log(`- ${l1[i] || '<EOF>'}`);
          console.log(`+ ${l2[i] || '<EOF>'}`);
        }
      }
    }
    console.log(`Total line mismatches: ${diffs}`);
  }
} else {
  console.log("One or both paths do not exist.");
  console.log("p1 exists:", fs.existsSync(p1));
  console.log("p2 exists:", fs.existsSync(p2));
}
