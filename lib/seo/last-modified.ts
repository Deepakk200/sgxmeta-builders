import { execSync } from 'node:child_process';

// lastModified from git, never `new Date()` (§11.4) — a sitemap whose lastModified is
// always "now" is one Google learns to ignore. Uses the source file's last commit date,
// falling back to the repo HEAD date if the file is not yet committed, and to undefined
// if git is unavailable. Runs at build time (the sitemap is statically generated).
export function lastModified(sourcePath: string): Date | undefined {
  const iso = gitDate(sourcePath) ?? gitDate();
  return iso ? new Date(iso) : undefined;
}

function gitDate(file?: string): string | undefined {
  try {
    const suffix = file ? ` -- "${file}"` : '';
    const out = execSync(`git log -1 --format=%cI${suffix}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}
