import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  formatMinAndroid,
  formatShaPreview,
  isSafeDownloadUrl,
  mergeManifestWithFallback,
  normalizeChangelog,
  type ReleaseManifest,
} from './manifest';

const FALLBACK: ReleaseManifest = {
  appName: 'YOUR_APP_NAME',
  packageName: 'com.example.yourapp',
  version: 'REPLACE_VERSION',
  minAndroid: 'REPLACE_MIN_ANDROID',
  fileSize: 'REPLACE_FILE_SIZE',
  updatedAt: 'YYYY-MM-DD',
  apkUrl: 'https://YOUR_DOMAIN.com/downloads/your-app-latest.apk',
  sha256: 'REPLACE_WITH_SHA256_CHECKSUM',
  releaseNotes: 'Fallback notes',
  changelog: [
    {
      version: 'REPLACE_VERSION',
      date: 'YYYY-MM-DD',
      changes: ['Fallback item'],
    },
  ],
};

test('isSafeDownloadUrl allows https, http, and relative paths and blocks javascript:', () => {
  assert.equal(isSafeDownloadUrl('https://example.com/app.apk'), true);
  assert.equal(isSafeDownloadUrl('http://example.com/app.apk'), true);
  assert.equal(isSafeDownloadUrl('./downloads/app.apk'), true);
  assert.equal(isSafeDownloadUrl('/downloads/app.apk'), true);
  assert.equal(isSafeDownloadUrl('javascript:alert(1)'), false);
  assert.equal(isSafeDownloadUrl('data:text/html,hi'), false);
  assert.equal(isSafeDownloadUrl(''), false);
});

test('formatMinAndroid normalizes version strings without double Android prefix', () => {
  assert.equal(formatMinAndroid('8.0'), 'Android 8.0+');
  assert.equal(formatMinAndroid('10+'), 'Android 10+');
  assert.equal(formatMinAndroid('Android 9.0+'), 'Android 9.0+');
  assert.equal(formatMinAndroid(''), '');
});

test('formatShaPreview hides placeholders and truncates real SHA-256 digests', () => {
  assert.equal(formatShaPreview('REPLACE_WITH_SHA256_CHECKSUM'), 'Pending');
  assert.equal(formatShaPreview(''), 'Pending');
  assert.equal(
    formatShaPreview('abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'),
    'abcdef12…567890',
  );
});

test('normalizeChangelog handles changes array and single notes string', () => {
  const result = normalizeChangelog([
    { version: 'v1.2.0', date: '2026-12-01', changes: ['Added offline cache', '  '] },
    { version: 'v1.1.0', date: '2026-11-01', notes: 'Initial public APK' },
    { version: 'empty', date: '2026-10-01', changes: [] },
  ]);
  assert.equal(result.length, 2);
  assert.deepEqual(result[0], {
    version: 'v1.2.0',
    date: '2026-12-01',
    changes: ['Added offline cache'],
  });
  assert.deepEqual(result[1], {
    version: 'v1.1.0',
    date: '2026-11-01',
    changes: ['Initial public APK'],
  });
});

test('mergeManifestWithFallback rejects unsafe URLs and preserves valid fields', () => {
  const merged = mergeManifestWithFallback(
    {
      appName: 'FieldNotes',
      version: 'v2.0.1',
      apkUrl: 'javascript:evil()',
      sha256: '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    },
    FALLBACK,
  );
  assert.equal(merged.appName, 'FieldNotes');
  assert.equal(merged.version, 'v2.0.1');
  assert.equal(merged.apkUrl, FALLBACK.apkUrl);
  assert.equal(merged.packageName, FALLBACK.packageName);
});

test('website/version.json is valid JSON with all required fields', () => {
  const content = fs.readFileSync('website/version.json', 'utf8');
  const parsed = JSON.parse(content) as Record<string, unknown>;
  const requiredKeys = [
    'appName',
    'packageName',
    'version',
    'minAndroid',
    'fileSize',
    'updatedAt',
    'apkUrl',
    'sha256',
    'releaseNotes',
    'changelog',
  ];
  for (const key of requiredKeys) {
    assert.ok(key in parsed, `Missing required key: ${key}`);
  }
  assert.equal(Array.isArray(parsed.changelog), true);
  assert.ok((parsed.changelog as unknown[]).length >= 1);
});

test('website/robots.txt and website/sitemap.xml exist with expected references', () => {
  const robots = fs.readFileSync('website/robots.txt', 'utf8');
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, /sitemap\.xml/);

  const sitemap = fs.readFileSync('website/sitemap.xml', 'utf8');
  assert.match(sitemap, /index\.html/);
  assert.match(sitemap, /privacy\.html/);
});
