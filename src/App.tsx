/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import rawManifest from '../website/version.json';
import {
  formatMinAndroid,
  formatShaPreview,
  mergeManifestWithFallback,
  type ReleaseManifest,
} from './utils/manifest';
import { PrivacyView } from './components/PrivacyView';

const DEFAULT_MANIFEST: ReleaseManifest = {
  appName: 'YOUR_APP_NAME',
  packageName: 'com.example.yourapp',
  version: 'REPLACE_VERSION',
  minAndroid: 'REPLACE_MIN_ANDROID',
  fileSize: 'REPLACE_FILE_SIZE',
  updatedAt: 'YYYY-MM-DD',
  apkUrl: 'https://YOUR_DOMAIN.com/downloads/your-app-latest.apk',
  sha256: 'REPLACE_WITH_SHA256_CHECKSUM',
  releaseNotes: 'Replace with a brief summary of your latest release.',
  changelog: [
    {
      version: 'REPLACE_VERSION',
      date: 'YYYY-MM-DD',
      changes: [
        'Replace this entry in version.json with your real release notes.',
      ],
    },
  ],
};

const FEATURES = [
  {
    index: '01',
    title: 'REPLACE_FEATURE_1_TITLE',
    body: 'Describe your first verified Android feature in one clear sentence without hype or unimplemented claims.',
  },
  {
    index: '02',
    title: 'REPLACE_FEATURE_2_TITLE',
    body: 'Describe your second verified feature, matching what exists in your app’s actual screens and code.',
  },
  {
    index: '03',
    title: 'REPLACE_FEATURE_3_TITLE',
    body: 'Describe your third verified feature, such as offline access, notifications, or media handling if used.',
  },
  {
    index: '04',
    title: 'REPLACE_FEATURE_4_TITLE',
    body: 'Describe your fourth verified feature or remove unused cards so the list stays strictly accurate.',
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
  const manifest = mergeManifestWithFallback(rawManifest, DEFAULT_MANIFEST);
  const [view, setView] = useState<'download' | 'privacy'>('download');
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');

  const minAndroidText = formatMinAndroid(manifest.minAndroid);
  const shaPreview = formatShaPreview(manifest.sha256);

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
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#0d7a5f] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#095e49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a5f]"
          >
            Download APK
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="border-b border-slate-200 bg-white py-11 lg:py-20">
          <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-stretch gap-10 px-5 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12">
            <div className="flex flex-col justify-center">
              <p className="mb-3.5 text-sm font-medium text-[#065f46]">
                Official Android Release <span aria-hidden="true">·</span> Direct APK Distribution
              </p>
              <h1
                className="mb-4 text-[clamp(2.15rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                {manifest.appName}
              </h1>
              <p className="mb-6 max-w-[56ch] text-[1.075rem] leading-relaxed text-slate-600">
                Replace this tagline with a short, honest description of what your Android app does for users.
              </p>

              <div
                className="mb-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-slate-500 tabular-nums"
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

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={manifest.apkUrl}
                  download
                  className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] bg-[#0d7a5f] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#095e49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a5f]"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>Download APK</span>
                </a>
                <a
                  href="#install"
                  className="inline-flex min-h-[50px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a5f]"
                >
                  How to install
                </a>
              </div>

              <p className="mt-4 text-[0.825rem] text-slate-500">
                Not distributed on Google Play Store. Always verify the SHA-256 checksum below after downloading.
              </p>
            </div>

            <aside
              className="flex flex-col justify-between gap-5 rounded-[14px] border border-slate-200 bg-[#f7f8fa] p-6"
              aria-label="Package information"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[14px] bg-[#0d7a5f] text-white">
                    <Download className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold tracking-tight text-slate-900">
                      {manifest.appName}
                    </h2>
                    <p className="break-all font-mono text-xs text-slate-500">
                      {manifest.packageName}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 border-t border-slate-200 text-sm">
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
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{manifest.releaseNotes}</p>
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
                List only real features implemented in your Android source code. Replace the four placeholders below before publishing.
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
                  className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a5f] ${
                    copied
                      ? 'border-[#0d7a5f] bg-[#ecfdf5] text-[#065f46]'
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
                  sha256sum your-app.apk
                </code>
                . On Windows PowerShell run{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                  Get-FileHash your-app.apk -Algorithm SHA256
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
                Updates are loaded from{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                  website/version.json
                </code>{' '}
                so you only need to update one file for new releases.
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
                href="mailto:YOUR_SUPPORT_EMAIL@example.com"
                className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
              >
                YOUR_SUPPORT_EMAIL@example.com
              </a>
            </p>
            <p className="mt-1 text-sm text-slate-500">
              © {new Date().getFullYear()} YOUR_DEVELOPER_NAME. All rights reserved.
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
              href="https://github.com/YOUR_USERNAME/YOUR_REPO"
              rel="noopener noreferrer"
              className="border-b border-transparent transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              Source / GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
