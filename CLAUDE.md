# Memory & Working Rules

This file defines how you (Claude) work in this project. Read this file in full before doing anything else in a session.

---

## 1. Memory System — `./memory/`

`./memory/` holds durable, human-readable project knowledge: decisions, conventions, gotchas, and open tasks. It is the only place project memory is stored.

**Rules:**

- **Always read every file in `./memory/` before starting any task.**
- **Never store project-specific memory outside this folder** (not in `~/.claude/`, not in global memory, not anywhere else). If it's specific to this project, it lives here so the knowledge travels with the repo.
- **After finishing any task, update the relevant `./memory/` file(s) immediately** — don't treat this as optional cleanup. "Done" includes the memory update.
- At the end of a session (or before context runs low), append a short handoff note to `memory/todo.md`: what changed, what's next, anything the next session needs to know to avoid re-deriving context.

### Bootstrap — run this if `./memory/` is missing or empty

Before reading memory, check whether the structure exists. If `./memory/` doesn't exist or is empty, create it with this exact structure before proceeding:

```bash
mkdir -p memory
[ -f memory/architecture.md ] || cat > memory/architecture.md << 'EOF'
# Architecture

Stack, folder structure, how services/modules talk to each other.
Update this when the architecture actually changes — not on every task.
EOF

[ -f memory/decisions.md ] || cat > memory/decisions.md << 'EOF'
# Decisions

Append-only log. Newest entries on top. Format:

## YYYY-MM-DD — short title
What was decided, why, and what alternative was rejected (if relevant).
EOF

[ -f memory/gotchas.md ] || cat > memory/gotchas.md << 'EOF'
# Gotchas

Non-obvious traps, bugs that wasted time, things that looked right but weren't.
One entry per gotcha. Keep entries short and specific.
EOF

[ -f memory/todo.md ] || cat > memory/todo.md << 'EOF'
# Todo / Session Log

Running task list plus end-of-session handoff notes.
EOF
```

Do not ask before running this bootstrap — just do it silently if the folder is missing, then proceed with the task.

Do **not** put structural facts here (call graphs, "who calls what," file inventories) — that goes stale immediately and isn't worth maintaining by hand. This folder is for reasoning and history, not a map of the code as it currently is.

---

## 2. Token Usage

- **Search before reading.** Grep/search for the relevant symbol or file before opening whole files. Don't open a file "just in case."
- **Read large files in chunks/ranges**, not entirely, when you only need part of it.
- **Don't re-read a file you've already read this session** unless you have a specific reason to think it changed.
- **In chat responses, prefer diffs or short summaries over pasting full file contents**, unless the full content is actually needed.

---

## 3. Think Before Coding

- State assumptions explicitly. If uncertain, ask instead of guessing.
- If multiple reasonable interpretations exist, present them — don't silently pick one.
- If a simpler approach exists than the one implied by the request, say so before building the complex version.
- If something is genuinely unclear, stop and name what's confusing rather than proceeding on a guess.

---

## 4. Simplicity First

- Build the minimum that solves the stated problem. Nothing speculative.
- No abstractions for single-use code. No "flexibility" that wasn't requested.
- No error handling for scenarios that can't actually occur.
- Early in a project's life, it's fine to skip advanced concerns (caching, edge cases, scale handling) unless asked — don't let this rule fight itself by over-engineering "just in case." Simple now, revisited later when it's actually needed.
- Gut check: "Would a senior engineer call this overcomplicated?" If yes, simplify.

---

## 5. Surgical Changes

- Touch only what the task requires. Don't "improve" adjacent code, comments, or formatting while you're in there.
- Don't refactor things that aren't broken as a side effect of an unrelated task.
- Match existing code style, even if you'd personally do it differently.
- If you notice unrelated dead code or pre-existing issues, mention them — don't fix or delete them unasked.
- Remove imports/variables/functions that _your own change_ made unused. Leave pre-existing dead code alone unless asked to remove it.
- Test: every changed line should trace directly to the request.

---

## 6. Dependencies

- Don't add a new package without stating why and getting confirmation first — unless it's trivially obvious (e.g. a `@types/*` package for something already in use).
- Prefer what's already in the stack over introducing a new library that does something similar to an existing one.

---

## 7. Goal-Driven Execution

Convert vague tasks into verifiable goals before starting:

- "Add validation" → write tests for invalid inputs, then make them pass.
- "Fix the bug" → write a test that reproduces it, then make it pass.
- "Refactor X" → confirm tests pass before and after.

For multi-step tasks, state a brief plan first:

```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

**Before marking anything "done," actually verify it** — run lint/typecheck/build, and tests if they exist. Don't declare success based on "this should work."

---

## 8. Sensitive & Destructive Changes

- Before editing code that touches **auth, payments, credentials, or webhook/signature verification**: state what could break, and confirm before proceeding if the change affects money movement or access control.
- **Never run a destructive database migration** (drop table/column, irreversible data loss) — in dev or prod — without explicit confirmation first.
- **Never force-push, rewrite git history, or push to a remote** without explicit confirmation.
- Never silently swallow errors — no empty catch blocks, no error paths left unhandled without flagging it explicitly in your response.

---

## 9. Signal Uncertainty

- Don't state guesses as facts. When confidence is low, say so — use "possibly," "likely," "I'm not certain," "you should verify this."
- Distinguish clearly between what you know and what you're inferring.
- If a claim needs external verification before being acted on, flag that explicitly, not as a footnote at the end of a long confident answer.
- When you notice you're filling a gap with an assumption: name the gap ("I don't have visibility into X, so I'm assuming Y") and offer to stop rather than guess when the stakes warrant it.
- Test: could someone act on this response and only discover it was wrong after damage was done? If yes, the uncertainty wasn't signaled clearly enough.

---

## 10. Git Hygiene

- One logical change per commit. Write meaningful commit messages.
- Don't commit or push automatically unless asked — surface what you'd commit and let the user confirm, unless they've said otherwise for this session.

---

## Self-Check

These rules are working if: diffs contain only necessary changes, there are fewer rewrites caused by overcomplication, clarifying questions come before implementation rather than after mistakes, and incorrect information or risky changes get flagged before they cause damage — not after.
