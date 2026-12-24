export interface ChangelogEntry {
  version: string;
  date: string;
  changes: string[];
}

export interface ReleaseManifest {
  appName: string;
  packageName: string;
  version: string;
  minAndroid: string;
  fileSize: string;
  updatedAt: string;
  apkUrl: string;
  sha256: string;
  releaseNotes: string;
  changelog: ChangelogEntry[];
}

export function isSafeDownloadUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('/')
  );
}

export function formatMinAndroid(val: unknown): string {
  if (typeof val !== 'string' || !val.trim()) return '';
  const trimmed = val.trim();
  if (trimmed.toLowerCase().startsWith('android')) return trimmed;
  return `Android ${trimmed}${trimmed.endsWith('+') ? '' : '+'}`;
}

export function formatShaPreview(sha: unknown): string {
  if (typeof sha !== 'string' || !sha.trim()) return 'Pending';
  const clean = sha.trim();
  if (clean.startsWith('REPLACE_')) return 'Pending';
  if (clean.length <= 16) return clean;
  return `${clean.slice(0, 8)}…${clean.slice(-6)}`;
}

export function normalizeChangelog(raw: unknown): ChangelogEntry[] {
  if (!Array.isArray(raw)) return [];
  const entries: ChangelogEntry[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Record<string, unknown>;
    const rawChanges = Array.isArray(record.changes)
      ? record.changes
      : typeof record.notes === 'string'
        ? [record.notes]
        : [];
    const changes = rawChanges
      .filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
      .map((entry) => entry.trim());

    if (changes.length === 0) continue;

    entries.push({
      version:
        typeof record.version === 'string' && record.version.trim()
          ? record.version.trim()
          : 'Release',
      date: typeof record.date === 'string' && record.date.trim() ? record.date.trim() : '',
      changes,
    });
  }

  return entries;
}

export function mergeManifestWithFallback(
  raw: unknown,
  fallback: ReleaseManifest,
): ReleaseManifest {
  if (!raw || typeof raw !== 'object') return fallback;
  const data = raw as Record<string, unknown>;
  const str = (key: keyof ReleaseManifest): string => {
    const val = data[key];
    return typeof val === 'string' && val.trim() ? val.trim() : String(fallback[key]);
  };
  const normalizedChangelog = normalizeChangelog(data.changelog);

  return {
    appName: str('appName'),
    packageName: str('packageName'),
    version: str('version'),
    minAndroid: str('minAndroid'),
    fileSize: str('fileSize'),
    updatedAt: str('updatedAt'),
    apkUrl: isSafeDownloadUrl(data.apkUrl) ? (data.apkUrl as string).trim() : fallback.apkUrl,
    sha256: str('sha256'),
    releaseNotes: str('releaseNotes'),
    changelog: normalizedChangelog.length > 0 ? normalizedChangelog : fallback.changelog,
  };
}
