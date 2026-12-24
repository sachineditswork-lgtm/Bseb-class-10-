import { ArrowLeft } from 'lucide-react';

interface PrivacyViewProps {
  appName: string;
  packageName: string;
  onBack: () => void;
}

export function PrivacyView({ appName, packageName, onBack }: PrivacyViewProps) {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#0f172a]">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[820px] items-center justify-between gap-5 px-5">
          <button
            type="button"
            onClick={onBack}
            className="shrink-0 whitespace-nowrap text-[1.05rem] font-bold tracking-tight text-slate-900 transition-colors hover:text-[#0d7a5f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a5f]"
          >
            {appName}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a5f]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to download</span>
          </button>
        </div>
      </header>

      <main className="py-10 sm:py-14">
        <div className="mx-auto max-w-[820px] px-5">
          <article className="rounded-[14px] border border-slate-200 bg-white p-6 sm:p-10">
            <p className="mb-2 text-sm text-slate-500">
              Effective date: YYYY-MM-DD <span aria-hidden="true">·</span> Package:{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900">
                {packageName}
              </code>
            </p>
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mb-7 text-base leading-relaxed text-slate-600">
              This Privacy Policy explains how <strong className="font-semibold text-slate-900">{appName}</strong>, developed by{' '}
              <strong className="font-semibold text-slate-900">YOUR_DEVELOPER_NAME</strong>, handles information when you download and use the Android application.
            </p>

            <p className="mb-7 rounded-[10px] border border-slate-200 bg-[#f7f8fa] px-4 py-3.5 text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">Template note:</strong> No Android manifest or source files were present in this workspace. Keep only the sections below that match the real permissions and SDKs declared in your{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono text-xs text-slate-900">AndroidManifest.xml</code> and{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono text-xs text-slate-900">build.gradle.kts</code>.
            </p>

            <div className="divide-y divide-slate-200">
              <section className="py-6 first:pt-2">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  1. Account &amp; Authentication
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-800">[Edit or remove if your app has no login.]</strong> Describe what account information is collected during sign-in (for example, email address, display name, or auth provider UID) and which service processes authentication.
                </p>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  2. Database &amp; Cloud Storage
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-800">[Edit or remove if your app stores data locally only.]</strong> Specify what user content or records are stored on your backend/database and whether any data remains strictly on the user’s device.
                </p>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  3. Notifications
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-800">[Edit or remove if POST_NOTIFICATIONS is not used.]</strong> Explain why push or local notifications are sent, whether a device push token is stored, and note that users can disable notifications anytime in Android Settings.
                </p>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  4. Media, Camera &amp; Storage Permissions
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  <strong className="font-semibold text-slate-800">[Edit or remove based on your AndroidManifest.xml.]</strong> List each sensitive runtime permission your app requests (such as{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">READ_MEDIA_IMAGES</code> or{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">CAMERA</code>), why it is needed, and whether files stay on-device or are uploaded.
                </p>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  5. Third-Party Services &amp; Data Sharing
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  List any third-party SDKs integrated in your build (for example, Firebase services, crash reporting, or analytics). State clearly whether you sell personal data or share it with advertisers.
                </p>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  6. Data Retention &amp; Security
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  Describe how long user data is retained and the practical measures used to protect it in transit (HTTPS/TLS) and at rest. Remind users to verify the SHA-256 checksum on the download page.
                </p>
              </section>

              <section className="pt-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  7. User Data Deletion &amp; Contact
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  You can request access to, correction of, or permanent deletion of your account and associated data at any time by emailing{' '}
                  <a
                    href="mailto:YOUR_SUPPORT_EMAIL@example.com"
                    className="font-medium text-[#0d7a5f] underline underline-offset-4 hover:text-[#095e49]"
                  >
                    YOUR_SUPPORT_EMAIL@example.com
                  </a>
                  . We will respond within <strong className="font-semibold text-slate-800">[e.g., 7–30 days]</strong>.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>

      <footer className="pb-12 text-center text-sm text-slate-500">
        <button
          type="button"
          onClick={onBack}
          className="text-[#0d7a5f] underline underline-offset-4 transition-colors hover:text-[#095e49]"
        >
          Return to {appName} download page
        </button>
      </footer>
    </div>
  );
}
