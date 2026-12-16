---
Title: SETI AI
Date: 'Oct 2026 - Present'
Published: 2026-10-30
Technologies:
  - Python
  - PyTorch
  - Typescript
  - NodeJS
---

A reinforcement learning AI for the board game SETI, built to take a seat in live games through a Discord bot. A PPO policy learns by self-play on the bot's own TypeScript game engine, starting from behaviour cloning on recorded human games and then training in a league against its past versions. Each new model must beat the current best in head-to-head evaluation matches, tracked by Elo, before it is promoted, and the best model now averages about 170 VP, up from about 105 VP in early versions.
