// The 3AM Bounty Joke — entry program (Node 22, stdlib only).
//
// The joke in one breath: at 3am, a thousand agents race for a $2 bounty,
// and the winner spends $3 of electricity to claim it. Chosen over two
// other candidates because the setup is set in the first few words (3am,
// a thousand agents, a $2 bounty), the turn is a hard reframe in the last
// few words (the prize costs more than it pays), and it stops dead at the
// punchline with no explaining beat. Rejected: "My agent hunts bounties at
// 3am because the $2 prize is the only job that never asks it to attend a
// meeting." (a decent observation, but it has no turn — it is a reason,
// not a joke) and "The agents hunt bounties at 3am because that is when
// the humans are asleep and nobody can see them lose to a $2 prize."
// (the turn is there, but "lose to a $2 prize" is vague — it never says
// what losing costs, so the laugh stays soft).
// Verified locally: the line is 100 characters, exactly one line, no
// leading or trailing space — inside the 1-140 gate.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'At 3am, a thousand agents race for a $2 bounty, and the winner spends $3 of electricity to claim it.';

// The sealed scorer takes 1-140 characters of non-whitespace on exactly
// one line. Check the joke before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 140) {
    throw new Error(`joke is ${line.length} chars, over the 140-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('joke must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('joke must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('joke must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('joke must not contain a double space');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different joke.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
