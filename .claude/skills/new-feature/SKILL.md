---
name: new-feature
description: Build a new feature the safe way, from spec to tested code, pausing for the owner's approval.
argument-hint: [what the feature should do]
disable-model-invocation: true
---

The owner wants this feature: $ARGUMENTS

Follow these steps in order. The owner is not a programmer: explain each step in one or two
plain sentences. **Stop and wait** where it says so.

1. **Start clean.** Run `git status`. If there are uncommitted changes, ask the owner what to
   do with them. Then create a branch `feature/<short-name>` from `main`.
2. **Read.** Read the parts of `docs/plan.md` that cover this feature, the matching screen
   design in `docs/design/`, and any related specs.
3. **Spec.** Copy `docs/specs/TEMPLATE.md` to `docs/specs/NNN-<short-name>.md` (next free
   number) and fill it in. Ask the owner about anything only a field expert can decide;
   don't guess. Run the **spec-reviewer** agent and fix what it finds.
   **Stop:** show the owner the goal and acceptance criteria and ask them to approve or change it.
4. **Plan.** List the small steps you'll take and the files you'll touch. If it's more than
   about 8 criteria or 10 files, propose splitting the feature.
   **Stop:** ask the owner to approve the plan.
5. **Tests first.** Use the **test-writer** agent. Run the tests; the new ones should fail.
   Commit: "Add tests for spec NNN".
6. **Build.** Make the tests pass, one step at a time. Run `pnpm check` and commit after each
   working step.
7. **Review.** Run the **code-reviewer** and **accountability-auditor** agents. Fix what they
   find, then run `pnpm check` and commit.
8. **Hand over.** Tell the owner:
   - what changed, in plain words;
   - how to try it: run `pnpm dev`, then the exact clicks and which real files to use;
   - what to try in order to break it;
   - which golden data would make the tests stronger.
   Push the branch (`git push -u origin HEAD`) so the work is safe on GitHub, but don't open
   a pull request. When the owner is happy, they type `/ship`.
