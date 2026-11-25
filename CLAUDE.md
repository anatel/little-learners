# Little Learners: working rules

Hebrew early-literacy web game platform (Next.js `client/` + Express `server/`, the server comes with LL-5). Setup and commands are in [README.md](README.md). Tasks live on the [Trello board](https://trello.com/b/Wi3mUMVP/little-learners): Backlog → In Progress → Review → Done.

## Rules

- **One card at a time.** Finish or hand over the current card before starting another.
- **Tests with every task** that changes code. Lint, type checks and tests must pass before handover.
- **No commit, merge or move to Done without explicit approval** from the user.
- **Stay in the card's scope.** Anything else becomes a suggested new card.
- **This is a multi-game platform**, not a letters app: shared code (word bank, feedback, audio) must stay game-agnostic; game-specific logic lives in that game's module.
- Don't put the child's name in cards, specs or docs; say "the player".

## Skills

- Create tasks with the `create-task` skill.
- Implement a card with the `implement-task` skill. The full steps (branch per card, verify, review, merge) live there and are not repeated here.

## Next.js

@client/AGENTS.md
