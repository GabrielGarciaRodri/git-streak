import { execSync } from "child_process";

export interface CommitInfo {
  hash: string;
  date: string;
  message: string;
  author: string;
}

export interface StreakStats {
  totalCommits: number;
  currentStreak: number;
  longestStreak: number;
  mostActiveDay: string;
  mostActiveDayCount: number;
  commitsByDay: Map<string, number>;
  commitsByWeekday: Map<string, number>;
  firstCommit: string;
  lastCommit: string;
}

export function getGitLog(repoPath: string, limit: number = 500): CommitInfo[] {
  try {
    const raw = execSync(
      `git -C "${repoPath}" log --pretty=format:"%H|%aI|%s|%aN" -n ${limit}`,
      { encoding: "utf-8", stdio: ["pipe", "pipe", "pipe"] }
    );

    if (!raw.trim()) return [];

    return raw
      .trim()
      .split("\n")
      .map((line) => {
        const [hash, date, message, author] = line.split("|");
        return { hash, date, message, author };
      });
  } catch {
    return [];
  }
}

export function analyzeCommits(commits: CommitInfo[]): StreakStats {
  const commitsByDay = new Map<string, number>();
  const commitsByWeekday = new Map<string, number>();

  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  for (const commit of commits) {
    const dateObj = new Date(commit.date);
    const dayKey = dateObj.toISOString().split("T")[0];
    const weekday = weekdays[dateObj.getDay()];

    commitsByDay.set(dayKey, (commitsByDay.get(dayKey) || 0) + 1);
    commitsByWeekday.set(weekday, (commitsByWeekday.get(weekday) || 0) + 1);
  }

  // Sort days chronologically
  const sortedDays = [...commitsByDay.keys()].sort();

  // Calculate streaks
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  const today = new Date().toISOString().split("T")[0];

  for (let i = 0; i < sortedDays.length; i++) {
    if (i === 0) {
      tempStreak = 1;
    } else {
      const prev = new Date(sortedDays[i - 1]);
      const curr = new Date(sortedDays[i]);
      const diffMs = curr.getTime() - prev.getTime();
      const diffDays = diffMs / (1000 * 60 * 60 * 24);

      tempStreak = diffDays === 1 ? tempStreak + 1 : 1;
    }

    longestStreak = Math.max(longestStreak, tempStreak);

    if (sortedDays[i] === today || i === sortedDays.length - 1) {
      currentStreak = tempStreak;
    }
  }

  // Most active day
  let mostActiveDay = "";
  let mostActiveDayCount = 0;
  for (const [day, count] of commitsByDay) {
    if (count > mostActiveDayCount) {
      mostActiveDay = day;
      mostActiveDayCount = count;
    }
  }

  return {
    totalCommits: commits.length,
    currentStreak,
    longestStreak,
    mostActiveDay,
    mostActiveDayCount,
    commitsByDay,
    commitsByWeekday,
    firstCommit: sortedDays[0] || "N/A",
    lastCommit: sortedDays[sortedDays.length - 1] || "N/A",
  };
}
