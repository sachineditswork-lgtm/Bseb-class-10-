/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import rawManifest from '../website/version.json';
import {
  formatMinAndroid,
  formatShaPreview,
  mergeManifestWithFallback,
  parseGitHubRelease,
  type ReleaseManifest,
} from './utils/manifest';
import { PrivacyView } from './components/PrivacyView';

const RELEASES_URL = 'https://github.com/sachineditswork-lgtm/Bseb-class-10-/releases/latest';
const DIRECT_APK_URL =
  'https://github.com/sachineditswork-lgtm/Bseb-class-10-/releases/latest/download/bseb10-latest.apk';
const GITHUB_LATEST_RELEASE_API =
  'https://api.github.com/repos/sachineditswork-lgtm/Bseb-class-10-/releases/latest';

const DEFAULT_MANIFEST: ReleaseManifest = {
  appName: 'BSEB CLASS 10',
  packageName: 'com.bsebclass10.app',
  version: '1.0.0',
  minAndroid: 'Android 7.0+ (API 24)',
  fileSize: '34.1 MB',
  updatedAt: '2026-12-24',
  apkUrl: DIRECT_APK_URL,
  apiUrl: GITHUB_LATEST_RELEASE_API,
  apkFilename: 'bseb10-latest.apk',
  sha256: '90100fdb62b7810e260a7a79c831ced77482f607de59cf5a6dd180f52574c615',
  releaseNotes:
    'BSEB CLASS 10 v1.0.0 — All-subject objective quiz with voice narration, live friends chat & competition rooms, watermarked PDF export with answers, daily study reminders, help video guides, and in-app update alerts.',
  changelog: [
    {
      version: '1.0.0',
      date: '2026-12-24',
      changes: [
        'All-subject objective quiz (Math, Science, Social Science, Hindi, Sanskrit) with elapsed timer and live voice narration.',
        'Friends chat using 8-digit UID (sent/read ticks, 15-min edit/delete) and live multiplayer Competition Rooms.',
        'Subject-wise question bank search and watermarked PDF export with inline answers and explanations.',
        'Daily automatic study reminder notifications, interactive Help Video Guides, and in-app update alerts.',
      ],
    },
  ],
};

const FEATURES = [
  {
    index: '01',
    title: 'All-Subject Objective Quiz & Voice Guide',
    body: 'Math, Science, Social Science, Hindi aur Sanskrit ke objective quiz with elapsed timer, live audio narration, aur galat answer par voice ke saath sahi answer batane ka feature.',
  },
  {
    index: '02',
    title: 'Friends Chat & Live Competition Rooms',
    body: '8-digit UID se friends add karke 1-to-1 live chat (sent/read ticks, 15-min edit/delete) aur saare subjects ke multiplayer Competition Rooms.',
  },
  {
    index: '03',
    title: 'Question Bank & PDF Export',
    body: 'Subject-wise question bank search aur ek hi watermarked PDF mein sawaalon ke saath inline answers aur explanations export karne ki suvidha.',
  },
  {
    index: '04',
    title: 'Daily Study Reminders & Help Videos',
    body: 'Daily automatic study reminder notifications, Settings mein interactive Help Video Guides (voice narration ke saath), aur app kholte hi naye update ka alert.',
  },
];

const INSTALL_STEPS = [
  {
    num: '1',
    title: 'Download the APK file',
    body: 'Tap the “Download APK” button above. Wait until the download finishes in your browser’s Downloads list.',
  },
  {
    num: '2',
    title: 'Open the downloaded file',
    body: 'Tap the completed notification or open your Files app, navigate to Downloads, and select the APK file.',
  },
  {
    num: '3',
    title: 'Allow “Install unknown apps”',
    body: 'If prompted, open Settings and enable “Allow from this source” for your browser or file manager (on older Android versions, enable “Unknown sources” in Security settings).',
  },
  {
    num: '4',
    title: 'Confirm and open the app',
    body: 'Tap “Install”, wait a few seconds for Android to verify the package, then tap “Open”. You can disable the install permission afterward if you prefer.',
  },
];

export default function App() {
  const fallbackManifest = mergeManifestWithFallback(rawManifest, DEFAULT_MANIFEST);
  const [manifest, setManifest] = useState<ReleaseManifest>(fallbackManifest);
  const [view, setView] = useState<'download' | 'privacy'>('download');
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    const apiEndpoint = fallbackManifest.apiUrl || GITHUB_LATEST_RELEASE_API;

    fetch(apiEndpoint, {
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json();
      })
      .then((release) => {
        const parsed = parseGitHubRelease(release, fallbackManifest);
        if (parsed) setManifest(parsed);
      })
      .catch(() => {
        // Keeps version.json fallback silently on network errors or API rate limits
      })
      .finally(() => {
        window.clearTimeout(timer);
      });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const minAndroidText = formatMinAndroid(manifest.minAndroid);
  const shaPreview = formatShaPreview(manifest.sha256);
  const apkFilename = manifest.apkFilename || 'bseb10-latest.apk';

  async function handleCopyChecksum() {
    const text = manifest.sha256.trim();
    if (!text) return;

    const markDone = () => {
      setCopied(true);
      setCopyMessage('SHA-256 checksum copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    };

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        markDone();
        return;
      }
    } catch {
      // Fallback below handles restricted clipboard contexts
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      markDone();
    } catch {
      setCopyMessage('Unable to copy automatically. Please copy manually.');
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (view === 'privacy') {
    return (
      <PrivacyView
        appName={manifest.appName}
        packageName={manifest.packageName}
        onBack={() => {
          setView('download');
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#0f172a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-8 px-5">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap text-[1.05rem] font-bold tracking-tight text-slate-900"
          >
            {manifest.appName}
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
            aria-label="Primary navigation"
          >
            <a
              href="#features"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Features
            </a>
            <a
              href="#install"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Install guide
            </a>
            <a
              href="#verify"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Checksum
            </a>
            <a
              href="#changelog"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Changelog
            </a>
            <button
              type="button"
              onClick={() => {
                setView('privacy');
                window.scrollTo({ top: 0 });
              }}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Privacy
            </button>
          </nav>

          <a
            href={manifest.apkUrl}
            download
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#0f2942] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0a1d30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
          >
            Download APK
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="border-b border-slate-200 bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-[1080px] px-5">
            <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
              <div className="mb-6 flex h-[148px] w-[148px] shrink-0 items-center justify-center overflow-hidden rounded-[32px] border border-slate-200 bg-white text-[#0f2942] shadow-[0_14px_36px_-14px_rgba(15,41,66,0.16)] lg:h-[176px] lg:w-[176px] lg:rounded-[38px]">
                {logoFailed ? (
                  <Download className="h-14 w-14" aria-hidden="true" />
                ) : (
                  <img
                    src="/assets/aistudio/1798122447772_bb43b08b.png"
                    alt={`${manifest.appName} icon`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-full w-full scale-[1.22] object-contain"
                  />
                )}
              </div>

              <p className="mb-2.5 text-sm font-medium text-[#0f2942]">
                Official Android Release <span aria-hidden="true">·</span> Direct APK Distribution
              </p>
              <h1
                className="mb-3 text-[clamp(2.1rem,4.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                {manifest.appName}
              </h1>
              <p className="mb-7 max-w-[54ch] text-[1.05rem] leading-relaxed text-slate-600">
                Bihar Board Class 10 students ke liye all-subject objective quiz with voice narration, live friends chat, competition rooms, aur PDF export.
              </p>

              <div className="flex w-full flex-col items-center justify-center gap-3">
                <a
                  href={manifest.apkUrl}
                  download
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[60px] w-full max-w-[340px] shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-[14px] bg-[#0f2942] px-10 py-4 text-[1.125rem] font-bold text-white shadow-[0_10px_24px_-10px_rgba(15,41,66,0.45)] transition-colors hover:bg-[#0a1d30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
                >
                  <Download className="h-6 w-6" aria-hidden="true" />
                  <span>Download APK</span>
                </a>
                <a
                  href="#install"
                  className="border-b border-slate-300 py-0.5 text-sm font-semibold text-slate-600 transition-colors hover:border-slate-900 hover:text-slate-900"
                >
                  How to install on Android
                </a>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-sm text-slate-500 tabular-nums"
                aria-label="Release details"
              >
                <span className="inline-flex items-center whitespace-nowrap">
                  Version&nbsp;<strong className="font-semibold text-slate-900">{manifest.version}</strong>
                </span>
                <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>{minAndroidText}</span>
                </span>
                <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>{manifest.fileSize}</span>
                </span>
                <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>Updated {manifest.updatedAt}</span>
                </span>
              </div>

              <p className="mt-2.5 text-[0.825rem] text-slate-500">
                Not distributed on Google Play Store. Download only from the official{' '}
                <a
                  href={RELEASES_URL}
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-slate-700"
                >
                  GitHub Releases
                </a>{' '}
                page and verify the SHA-256 checksum below.
              </p>
            </div>

            <aside
              className="mx-auto mt-9 max-w-[820px] rounded-[14px] border border-slate-200 bg-[#f7f8fa] px-6 py-5 text-left"
              aria-label="Package information"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-3.5">
                <h2 className="text-base font-bold tracking-tight text-slate-900">
                  {manifest.appName}
                </h2>
                <p className="break-all font-mono text-xs text-slate-500">
                  {manifest.packageName}
                </p>
              </div>

              <dl className="text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3">
                  <dt className="shrink-0 whitespace-nowrap text-slate-500">Current version</dt>
                  <dd className="text-right font-semibold text-slate-900 tabular-nums">
                    {manifest.version}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3">
                  <dt className="shrink-0 whitespace-nowrap text-slate-500">Minimum Android</dt>
                  <dd className="text-right font-semibold text-slate-900 tabular-nums">
                    {minAndroidText}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3">
                  <dt className="shrink-0 whitespace-nowrap text-slate-500">APK file size</dt>
                  <dd className="text-right font-semibold text-slate-900 tabular-nums">
                    {manifest.fileSize}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3">
                  <dt className="shrink-0 whitespace-nowrap text-slate-500">Last updated</dt>
                  <dd className="text-right font-semibold text-slate-900 tabular-nums">
                    {manifest.updatedAt}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3">
                  <dt className="shrink-0 whitespace-nowrap text-slate-500">SHA-256 preview</dt>
                  <dd className="text-right font-mono text-xs font-medium text-slate-900">
                    {shaPreview}
                  </dd>
                </div>
              </dl>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-600">{manifest.releaseNotes}</p>
            </aside>
          </div>
        </section>

        <section id="features" className="border-b border-slate-200 py-14 lg:py-20">
          <div className="mx-auto max-w-[1080px] px-5">
            <div className="mb-8 max-w-[64ch]">
              <h2 className="mb-2.5 text-[clamp(1.45rem,2.6vw,1.95rem)] font-bold tracking-tight text-slate-900">
                What’s inside the app
              </h2>
              <p className="text-[0.975rem] text-slate-600">
                BSEB CLASS 10 ke key study, chat, competition, aur export features jo exam preparation ko simple banate hain.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              {FEATURES.map((feature) => (
                <article
                  key={feature.index}
                  className="rounded-[14px] border border-slate-200 bg-white p-6"
                >
                  <p className="mb-2 font-mono text-xs text-slate-500 tabular-nums">
                    {feature.index}
                  </p>
                  <h3 className="mb-1.5 text-[1.05rem] font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-[0.92rem] leading-relaxed text-slate-600">{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="install" className="border-b border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-[1080px] px-5">
            <div className="mb-8 max-w-[64ch]">
              <h2 className="mb-2.5 text-[clamp(1.45rem,2.6vw,1.95rem)] font-bold tracking-tight text-slate-900">
                How to install on Android
              </h2>
              <p className="text-[0.975rem] text-slate-600">
                Because this app is installed directly as an APK outside the Play Store, Android will ask you to allow installation from your browser once.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {INSTALL_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-4 rounded-[14px] border border-slate-200 bg-[#f7f8fa] p-5"
                >
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white font-mono text-xs font-semibold text-slate-900"
                    aria-hidden="true"
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="mb-1 text-base font-semibold text-slate-900">{step.title}</h3>
                    <p className="text-[0.92rem] leading-relaxed text-slate-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="verify" className="border-b border-slate-200 py-14 lg:py-20">
          <div className="mx-auto max-w-[1080px] px-5">
            <div className="mb-8 max-w-[64ch]">
              <h2 className="mb-2.5 text-[clamp(1.45rem,2.6vw,1.95rem)] font-bold tracking-tight text-slate-900">
                Verify file integrity (SHA-256)
              </h2>
              <p className="text-[0.975rem] text-slate-600">
                Compare this checksum with your downloaded APK to confirm the file has not been modified or corrupted.
              </p>
            </div>

            <div className="rounded-[14px] border border-slate-200 bg-white p-6">
              <strong className="text-sm font-semibold text-slate-900">
                Official APK SHA-256 Checksum
              </strong>
              <div className="mt-3.5 flex flex-col gap-3 md:flex-row md:items-stretch">
                <pre className="m-0 flex-1 break-all rounded-[10px] border border-slate-200 bg-[#f7f8fa] px-4 py-3.5 font-mono text-[0.84rem] leading-relaxed text-slate-900">
                  {manifest.sha256}
                </pre>
                <button
                  type="button"
                  onClick={handleCopyChecksum}
                  aria-label="Copy SHA-256 checksum"
                  className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942] ${
                    copied
                      ? 'border-[#0f2942] bg-[#eef3f8] text-[#0f2942]'
                      : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3.5 text-sm text-slate-500">
                On Linux or macOS run{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                  sha256sum {apkFilename}
                </code>
                . On Windows PowerShell run{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                  Get-FileHash {apkFilename} -Algorithm SHA256
                </code>
                .
              </p>
              <span role="status" aria-live="polite" className="sr-only">
                {copyMessage}
              </span>
            </div>
          </div>
        </section>

        <section id="changelog" className="border-b border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-[1080px] px-5">
            <div className="mb-8 max-w-[64ch]">
              <h2 className="mb-2.5 text-[clamp(1.45rem,2.6vw,1.95rem)] font-bold tracking-tight text-slate-900">
                Changelog &amp; release notes
              </h2>
              <p className="text-[0.975rem] text-slate-600">
                Updates are loaded automatically from GitHub Releases (with{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                  version.json
                </code>{' '}
                as fallback).
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {manifest.changelog.map((entry, idx) => (
                <article
                  key={`${entry.version}-${idx}`}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-[200px_1fr] md:gap-8"
                >
                  <div className="tabular-nums">
                    <p className="text-[1.05rem] font-bold text-slate-900">{entry.version}</p>
                    {entry.date && <p className="mt-0.5 text-sm text-slate-500">{entry.date}</p>}
                  </div>
                  <ul className="list-disc space-y-1.5 pl-5 text-[0.94rem] text-slate-600">
                    {entry.changes.map((line, lineIdx) => (
                      <li key={lineIdx}>{line}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-10">
        <div className="mx-auto flex max-w-[1080px] flex-col justify-between gap-6 px-5 md:flex-row md:items-start">
          <div>
            <p className="mb-1.5 text-base font-bold text-slate-900">{manifest.appName}</p>
            <p className="text-sm text-slate-500">
              Contact:{' '}
              <a
                href="mailto:sachinedits.work@gmail.com"
                className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
              >
                sachinedits.work@gmail.com
              </a>
            </p>
            <p className="mt-1 text-sm text-slate-500">
              © {new Date().getFullYear()} Sachin Kumar. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <button
              type="button"
              onClick={() => {
                setView('privacy');
                window.scrollTo({ top: 0 });
              }}
              className="border-b border-transparent transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Privacy Policy
            </button>
            <a
              href="#install"
              className="border-b border-transparent transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Install Guide
            </a>
            <a
              href="#verify"
              className="border-b border-transparent transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              SHA-256 Checksum
            </a>
            <a
              href="#changelog"
              className="border-b border-transparent transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Changelog
            </a>
            <a
              href={RELEASES_URL}
              rel="noopener noreferrer"
              className="border-b border-transparent transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Official Releases
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
