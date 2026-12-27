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
  apiUrl?: string;
  apkFilename?: string;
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
    return typeof val === 'string' && val.trim() ? val.trim() : String(fallback[key] ?? '');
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
    apiUrl: isSafeDownloadUrl(data.apiUrl) ? (data.apiUrl as string).trim() : fallback.apiUrl,
    apkFilename:
      typeof data.apkFilename === 'string' && data.apkFilename.trim()
        ? data.apkFilename.trim()
        : fallback.apkFilename,
    sha256: str('sha256'),
    releaseNotes: str('releaseNotes'),
    changelog: normalizedChangelog.length > 0 ? normalizedChangelog : fallback.changelog,
  };
}

function cleanMarkdownLine(line: string): string {
  return line
    .replace(/^#{1,6}\s+/, '')
    .replace(/^[-*+]\s+/, '')
    .replace(/^\d+\.\s+/, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .trim();
}

export function parseGitHubRelease(raw: unknown, fallback: ReleaseManifest): ReleaseManifest | null {
  if (!raw || typeof raw !== 'object') return null;
  const release = raw as Record<string, unknown>;
  if (!Array.isArray(release.assets)) return null;

  let apkAsset: Record<string, unknown> | null = null;
  for (const candidate of release.assets) {
    if (!candidate || typeof candidate !== 'object') continue;
    const asset = candidate as Record<string, unknown>;
    const name = typeof asset.name === 'string' ? asset.name.trim() : '';
    const url =
      typeof asset.browser_download_url === 'string' ? asset.browser_download_url.trim() : '';
    if (/\.apk$/i.test(name) && isSafeDownloadUrl(url)) {
      if (/^bseb10-latest\.apk$/i.test(name)) {
        apkAsset = asset;
        break;
      }
      if (!apkAsset) apkAsset = asset;
    }
  }

  if (!apkAsset) return null;

  const rawTag = typeof release.tag_name === 'string' ? release.tag_name.trim() : '';
  const version = rawTag ? rawTag.replace(/^[vV](?=\d)/, '') : fallback.version;

  let updatedAt = fallback.updatedAt;
  if (typeof release.published_at === 'string' && release.published_at.trim()) {
    const match = release.published_at.trim().match(/^(\d{4}-\d{2}-\d{2})/);
    if (match) {
      updatedAt = match[1];
    } else {
      const parsed = new Date(release.published_at.trim());
      if (!Number.isNaN(parsed.getTime())) updatedAt = parsed.toISOString().slice(0, 10);
    }
  }

  let fileSize = fallback.fileSize;
  if (typeof apkAsset.size === 'number' && Number.isFinite(apkAsset.size) && apkAsset.size > 0) {
    fileSize = `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB`;
  }

  let sha256 = '';
  if (typeof apkAsset.digest === 'string' && apkAsset.digest.trim()) {
    const cleaned = apkAsset.digest.trim().replace(/^sha256:\s*/i, '').toLowerCase();
    if (/^[a-f0-9]{64}$/.test(cleaned)) sha256 = cleaned;
  }
  if (!sha256) {
    sha256 = version === fallback.version ? fallback.sha256 : 'Not provided in this GitHub release';
  }

  const changes: string[] = [];
  if (typeof release.body === 'string' && release.body.trim()) {
    for (const rawLine of release.body.split(/\r?\n/)) {
      const trimmed = rawLine.trim();
      if (/^#{1,6}\s+(release\s*notes|what'?s\s*changed|changelog)\s*:?\s*$/i.test(trimmed)) {
        continue;
      }
      const line = cleanMarkdownLine(trimmed);
      if (!line || /^[-_*]{3,}$/.test(line)) continue;
      changes.push(line);
      if (changes.length >= 12) break;
    }
  }

  const rawSummary = changes.length > 0 ? changes[0] : fallback.releaseNotes;
  const releaseNotes =
    rawSummary.length > 220 ? `${rawSummary.slice(0, 217).trim()}…` : rawSummary;

  const assetName = typeof apkAsset.name === 'string' ? apkAsset.name.trim() : '';

  return {
    ...fallback,
    version,
    updatedAt,
    fileSize,
    apkUrl: (apkAsset.browser_download_url as string).trim(),
    apkFilename: /^[A-Za-z0-9._-]+\.apk$/i.test(assetName) ? assetName : fallback.apkFilename,
    sha256,
    releaseNotes,
    changelog:
      changes.length > 0
        ? [{ version, date: updatedAt, changes }]
        : fallback.changelog,
  };
}
