# ⚡ git-streak

A CLI tool that analyzes your local Git commit history and displays streak stats, activity heatmaps, and weekday charts right in your terminal.

## Features

- 🔥 **Current & longest streak** tracking
- 📊 **Weekday activity chart** — see which days you code the most
- 🗓️ **30-day heatmap** — GitHub-style activity visualization in terminal
- 🔍 **Author filtering** — analyze specific contributors
- ⚡ **Fast** — reads directly from local git log

## Installation

```bash
npm install
npm run build
```

## Usage

```bash
# Analyze current directory
npx git-streak

# Analyze a specific repo
npx git-streak /path/to/repo

# Limit commits analyzed
npx git-streak --limit 1000

# Filter by author
npx git-streak --author "Gabriel"
```

## Example Output

```
  ╔══════════════════════════════════════╗
  ║        ⚡ GIT STREAK ⚡              ║
  ╚══════════════════════════════════════╝

  💾 Total commits:    142
  🔥 Current streak:   5 days
  🏆 Longest streak:   12 days
  📅 Most active day:  2025-03-15 (11 commits)

  📊 Commits by weekday:
    Monday     ██████████████░░░░░░░░░░░ 23
    Tuesday    ████████████░░░░░░░░░░░░░ 19
    ...

  📊 Last 30 days activity:
    ░ ░ ▓ ▓ ░ ░ ▓ ▓ ▓ ░ █ ▓ ░ ░ ▓ ...
```

## Tech Stack

- TypeScript
- Commander.js (CLI framework)
- Chalk (terminal colors)

## License

MIT
