import fs from 'fs';

const file1 = fs.readFileSync('src/App.tsx', 'utf8');
const file2 = fs.readFileSync('drafting_temp/manojbillionaire-Drafting-Prompt-fixed-8d598d6/src/components/AdvocatePortal.tsx', 'utf8');

function extractBlock(content, marker) {
  const startIndex = content.indexOf(marker);
  if (startIndex === -1) return null;
  
  // Find matching parentheses / brackets from the start of the block
  let index = startIndex + marker.length;
  let openParentheses = 0;
  let inString = false;
  let stringChar = '';
  
  // Find where the outer parentheses matching the start of '&& (' is closed
  while (index < content.length) {
    const char = content[index];
    if (inString) {
      if (char === stringChar && content[index - 1] !== '\\') {
        inString = false;
      }
    } else if (char === '"' || char === "'" || char === '`') {
      inString = true;
      stringChar = char;
    } else if (char === '(') {
      openParentheses++;
    } else if (char === ')') {
      openParentheses--;
      if (openParentheses < 0) {
        break;
      }
    }
    index++;
  }
  return content.substring(startIndex, index + 1);
}

const block1 = extractBlock(file1, "{view === 'drafting' && (");
const block2 = extractBlock(file2, "{view === 'drafting' && (");

if (!block1 || !block2) {
  console.log("Error: could not find drafting block in one of the files.");
} else {
  console.log("Block lengths:", block1.length, block2.length);
  if (block1 === block2) {
    console.log("The drafting view blocks are IDENTICAL!");
  } else {
    // Write out both blocks to view differences
    fs.writeFileSync('block1.txt', block1);
    fs.writeFileSync('block2.txt', block2);
    console.log("Blocks are DIFFERENT! Written to block1.txt and block2.txt");
  }
}
