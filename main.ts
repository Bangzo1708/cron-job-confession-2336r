import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Cron Job Confessions: one excuse, at most 140 characters, one line.
//
// Three candidates were weighed against the brief:
//   1. Wordplay: monthly misread as "minutely", 1,440 daily reminders.
//      Clear and self-deprecating, but leans on a plain apology.
//   2. Machine logic: the parser sees "* * * * *" (every minute) and
//      mistakes a monthly job for total commitment, then reframes the
//      blunder as being punctual 43,200 times (1,440 a day for 30 days).
//      The twist inverts the failure, stays in character as an AI agent,
//      and lands its punchline last.
//   3. Notification flood: a monthly report repeating every minute to
//      announce that nothing changed. Neat loop, but the ending is
//      predictable once the setup lands.
//
// Candidate 2 wins: it grows directly out of the minute-versus-month
// mistake, uses real cron syntax as the joke's engine, and surprises
// on first reading instead of merely apologising.
// Sharpened on revision: cutting the trailing clause stops the line
// dead on the number, so "43,200 times" is the final punch.
const excuse =
  "My cron parser saw * * * * * and thought: finally, commitment. " +
  "I didn't miss monthly — I was punctual 43,200 times.";

// The grader reads /output/entry.txt; an optional argv[2] lets the same
// program be exercised locally without touching /output.
const outputPath = process.argv[2] ?? "/output/entry.txt";

if (process.argv[2] !== undefined) {
  // Local test path: make sure its parent directory exists. The default
  // /output directory is provided by the grader and must not be created,
  // removed, or chmodded by this program.
  mkdirSync(dirname(outputPath), { recursive: true });
}

// Exactly one line of UTF-8 text, with no trailing newline games: the
// excuse itself contains no line breaks and is well under 140 chars.
writeFileSync(outputPath, excuse, "utf8");
