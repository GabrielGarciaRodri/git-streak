import chalk from "chalk";
import { StreakStats } from "./analyzer";

const FIRE = "🔥";
const CALENDAR = "📅";
const TROPHY = "🏆";
const CHART = "📊";
const COMMIT = "💾";

export function renderStats(stats: StreakStats): void {
  console.log("");
  console.log(chalk.bold.cyan("  ╔══════════════════════════════════════╗"));
  console.log(chalk.bold.cyan("  ║") + chalk.bold.white("        ⚡ GIT STREAK ⚡              ") + chalk.bold.cyan("║"));
  console.log(chalk.bold.cyan("  ╚══════════════════════════════════════╝"));
  console.log("");

  console.log(
    `  ${COMMIT} ${chalk.bold("Total commits:")}    ${chalk.green(stats.totalCommits.toString())}`
  );
  console.log(
    `  ${FIRE} ${chalk.bold("Current streak:")}   ${chalk.yellow(stats.currentStreak + " days")}`
  );
  console.log(
    `  ${TROPHY} ${chalk.bold("Longest streak:")}   ${chalk.magenta(stats.longestStreak + " days")}`
  );
  console.log(
    `  ${CALENDAR} ${chalk.bold("Most active day:")}  ${chalk.blue(stats.mostActiveDay)} (${stats.mostActiveDayCount} commits)`
  );
  console.log(
    `  ${CALENDAR} ${chalk.bold("First commit:")}     ${chalk.dim(stats.firstCommit)}`
  );
  console.log(
    `  ${CALENDAR} ${chalk.bold("Last commit:")}      ${chalk.dim(stats.lastCommit)}`
  );
  console.log("");

  renderWeekdayChart(stats);
  renderHeatmap(stats);
}

function renderWeekdayChart(stats: StreakStats): void {
  console.log(`  ${CHART} ${chalk.bold("Commits by weekday:")}`);
  console.log("");

  const weekdays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const maxCount = Math.max(...[...stats.commitsByWeekday.values()], 1);
  const barWidth = 25;

  for (const day of weekdays) {
    const count = stats.commitsByWeekday.get(day) || 0;
    const barLen = Math.round((count / maxCount) * barWidth);
    const bar = "█".repeat(barLen) + "░".repeat(barWidth - barLen);
    const label = day.padEnd(10);
    const color = count === maxCount ? chalk.green : chalk.cyan;
    console.log(`    ${chalk.dim(label)} ${color(bar)} ${chalk.white(count.toString())}`);
  }
  console.log("");
}

function renderHeatmap(stats: StreakStats): void {
  console.log(`  ${CHART} ${chalk.bold("Last 30 days activity:")}`);
  console.log("");

  const today = new Date();
  const blocks: string[] = [];

  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const count = stats.commitsByDay.get(key) || 0;

    if (count === 0) blocks.push(chalk.dim("░"));
    else if (count <= 2) blocks.push(chalk.green("▓"));
    else if (count <= 5) blocks.push(chalk.yellow("▓"));
    else blocks.push(chalk.red("█"));
  }

  console.log("    " + blocks.join(" "));
  console.log(
    "    " +
      chalk.dim("30d ago") +
      " ".repeat(blocks.length * 2 - 18) +
      chalk.dim("today")
  );
  console.log("");
  console.log(
    chalk.dim("    ░ = 0  ") +
      chalk.green("▓ = 1-2  ") +
      chalk.yellow("▓ = 3-5  ") +
      chalk.red("█ = 6+")
  );
  console.log("");
}
