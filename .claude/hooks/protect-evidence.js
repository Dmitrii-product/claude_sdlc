#!/usr/bin/env node
// PreToolUse hook — "hooks as approval gates" example.
// Raw evidence in inbox/ is read-only for Claude: it may read and summarize it, never change it.
// Exit code 2 blocks the tool call and shows the stderr message to Claude.
// This is a teaching example, not a security boundary (a determined shell command can get around it).

const path = require('node:path');

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0); // never break Claude on malformed input
  }
  const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const inbox = path.join(projectDir, 'inbox') + path.sep;
  const tool = input.tool_name;
  const ti = input.tool_input || {};

  const block = (why) => {
    process.stderr.write(
      `Blocked by .claude/hooks/protect-evidence.js: ${why}\n` +
        'inbox/ holds raw evidence and is read-only for Claude. Write outputs to work/ instead. ' +
        'If the PM really wants to change evidence, they can edit the file themselves.\n'
    );
    process.exit(2);
  };

  if (['Edit', 'Write', 'MultiEdit', 'NotebookEdit'].includes(tool)) {
    const p = ti.file_path || ti.notebook_path;
    if (p && path.resolve(projectDir, p).startsWith(inbox)) block(`${tool} on ${p}`);
  }

  if (tool === 'Bash') {
    const cmd = String(ti.command || '');
    const inboxPath = String.raw`['"]?[^\s'"|;&]*\binbox/`;
    const patterns = [
      new RegExp(String.raw`>>?\s*` + inboxPath), // redirect into inbox/
      new RegExp(String.raw`\btee\s+(-a\s+)?` + inboxPath), // tee into inbox/
      new RegExp(String.raw`\b(sed\s+-i|perl\s+-pi|rm|mv|truncate|chmod|git\s+rm|git\s+mv)\b[^|;&]*\binbox/`), // in-place edit / delete / move
      new RegExp(String.raw`\bcp\b[^|;&]*\s` + inboxPath + String.raw`[^\s|;&]*\s*($|[|;&])`), // cp with inbox/ as destination
    ];
    if (patterns.some((re) => re.test(cmd))) block(`shell command that may modify inbox/: ${cmd.slice(0, 120)}`);
  }

  process.exit(0);
});
