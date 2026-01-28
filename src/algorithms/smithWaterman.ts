// Minimal Smith-Waterman implementation that emits animation steps
export type Dir = 'diag' | 'up' | 'left' | null;

export interface Cell { i: number; j: number; score: number; dir: Dir; }

export type Step =
  | { kind: 'compute'; i: number; j: number; score: number; diag: number; up: number; left: number }
  | { kind: 'maxUpdate'; i: number; j: number; score: number }
  | { kind: 'backtrace'; i: number; j: number };

export function smithWatermanSteps(
  a: string,
  b: string,
  match = 2,
  mismatch = -1,
  gap = -2
): { matrix: number[][]; dirs: Dir[][]; steps: Step[]; maxPos: { i: number; j: number } | null } {
  const n = a.length, m = b.length;
  const matrix: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  const dirs: Dir[][] = Array.from({ length: n + 1 }, () => Array<Dir>(m + 1).fill(null));
  const steps: Step[] = [];
  let max = 0;
  let maxPos: { i: number; j: number } | null = null;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const diag = matrix[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? match : mismatch);
      const up = matrix[i - 1][j] + gap;
      const left = matrix[i][j - 1] + gap;
      const cellScore = Math.max(0, diag, up, left);

      steps.push({ kind: 'compute', i, j, score: cellScore, diag, up, left });

      matrix[i][j] = cellScore;
      if (cellScore === 0) dirs[i][j] = null;
      else if (cellScore === diag) dirs[i][j] = 'diag';
      else if (cellScore === up) dirs[i][j] = 'up';
      else dirs[i][j] = 'left';

      if (cellScore > max) {
        max = cellScore;
        maxPos = { i, j };
        steps.push({ kind: 'maxUpdate', i, j, score: cellScore });
      }
    }
  }

  if (maxPos) {
    let { i, j } = maxPos;
    while (i > 0 && j > 0 && matrix[i][j] > 0) {
      steps.push({ kind: 'backtrace', i, j });
      const d = dirs[i][j];
      if (d === 'diag') { i -= 1; j -= 1; }
      else if (d === 'up') { i -= 1; }
      else if (d === 'left') { j -= 1; }
      else break;
    }
  }

  return { matrix, dirs, steps, maxPos };
}
