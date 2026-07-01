import fs from 'fs';

const appContent = fs.readFileSync('src/App.tsx', 'utf8');
const advocateContent = fs.readFileSync('drafting_temp/manojbillionaire-Drafting-Prompt-fixed-8d598d6/src/components/AdvocatePortal.tsx', 'utf8');

// List of state/function names to locate and extract for comparison
const targets = [
  'isDrafting',
  'isRewritingDraft',
  'draftFacts',
  'draftModel',
  'draftPages',
  'draftCitations',
  'draftSuggestions',
  'handleAIDrafting',
  'handleRewriteWithCitations',
  'handleCustomPromptDrafting',
  'renderDraftWithQuickLinks'
];

console.log("=== APP.TSX SEARCH ===");
targets.forEach(t => {
  const count = (appContent.match(new RegExp(t, 'g')) || []).length;
  console.log(`${t}: found ${count} times`);
});

console.log("\n=== ADVOCATEPORTAL.TSX SEARCH ===");
targets.forEach(t => {
  const count = (advocateContent.match(new RegExp(t, 'g')) || []).length;
  console.log(`${t}: found ${count} times`);
});
