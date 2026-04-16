#!/usr/bin/env node

import { Command } from "commander";
import { getGitLog, analyzeCommits } from "./analyzer";
import { renderStats } from "./display";
import chalk from "chalk";
import { resolve } from "path";

const program = new Command();

program
  .name("git-streak")
  .description("🔥 Analyze your Git commit streaks and activity stats")
  .version("1.0.0")
  .argument("[path]", "Path to git repository", ".")
  .option("-n, --limit <number>", "Max commits to analyze", "500")
  .option("--author <name>", "Filter by author name")
  .action((repoPath: string, opts: { limit: string; author?: string }) => {
    const fullPath = resolve(repoPath);
    const limit = parseInt(opts.limit, 10);

    console.log(chalk.dim(`\n  Scanning: ${fullPath}`));

    let commits = getGitLog(fullPath, limit);

    if (commits.length === 0) {
      console.log(
        chalk.red("\n  ✖ No commits found. Is this a git repository?\n")
      );
      process.exit(1);
    }

    if (opts.author) {
      const authorLower = opts.author.toLowerCase();
      commits = commits.filter((c) =>
        c.author.toLowerCase().includes(authorLower)
      );

      if (commits.length === 0) {
        console.log(
          chalk.red(`\n  ✖ No commits found for author: ${opts.author}\n`)
        );
        process.exit(1);
      }

      console.log(chalk.dim(`  Author filter: ${opts.author}`));
    }

    console.log(chalk.dim(`  Analyzing ${commits.length} commits...`));

    const stats = analyzeCommits(commits);
    renderStats(stats);
  });

program.parse();
