# Agent Instructions

## Worktree Workflow
- Always load the `worktrunk` skill before creating, merging, or deleting worktrees
- Use `wt switch --create <branch>` to spawn new worktrees
- Use `wt merge` to merge and clean up worktrees
- Never use raw `git merge`, `git worktree add`, or `git worktree remove` directly
