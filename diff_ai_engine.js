import fs from 'fs';

const p1 = 'src/lib/ai-engine.ts';
const p2 = 'drafting_temp/manojbillionaire-Drafting-Prompt-fixed-8d598d6/src/lib/ai-engine.ts';

if (fs.existsSync(p1) && fs.existsSync(p2)) {
  const f1 = fs.readFileSync(p1, 'utf8');
  const f2 = fs.readFileSync(p2, 'utf8');
  
  if (f1 === f2) {
    console.log("The ai-engine.ts files are IDENTICAL!");
  } else {
    console.log("ai-engine.ts has differences! Line count:", f1.split('\n').length, f2.split('\n').length);
    const l1 = f1.split('\n').map(l => l.trim());
    const l2 = f2.split('\n').map(l => l.trim());
    
    // Check lines in f2 not in f1
    const set1 = new Set(l1);
    const uniqueIn2 = l2.filter(l => l && !set1.has(l));
    console.log("Unique modified/new lines in the downloaded ai-engine.ts:");
    uniqueIn2.slice(0, 30).forEach((l, i) => console.log(`${i+1}: ${l}`));
  }
} else {
  console.log("P1 exist:", fs.existsSync(p1), "P2 exist:", fs.existsSync(p2));
}
