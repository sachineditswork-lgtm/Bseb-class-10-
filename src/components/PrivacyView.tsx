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
            className="shrink-0 whitespace-nowrap text-[1.05rem] font-bold tracking-tight text-slate-900 transition-colors hover:text-[#0f2942] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
          >
            {appName}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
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
              Effective date: 2026-12-24 <span aria-hidden="true">·</span> Package:{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900">
                {packageName}
              </code>
            </p>
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mb-7 text-base leading-relaxed text-slate-600">
              This Privacy Policy explains how <strong className="font-semibold text-slate-900">{appName}</strong>, developed by{' '}
              <strong className="font-semibold text-slate-900">Sachin Kumar</strong>, uses Android permissions and handles your information when you use the app.
            </p>

            <div className="divide-y divide-slate-200">
              <section className="py-6 first:pt-2">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  1. Android Permissions Used
                </h2>
                <p className="mb-3 text-[0.95rem] leading-relaxed text-slate-600">
                  BSEB CLASS 10 requests only the permissions declared in its{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">AndroidManifest.xml</code>{' '}
                  that are required for core app functionality:
                </p>
                <ul className="list-disc space-y-1.5 pl-5 text-[0.95rem] text-slate-600">
                  <li>
                    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">INTERNET</code> &amp;{' '}
                    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">ACCESS_NETWORK_STATE</code>: Firebase Authentication, Cloud Firestore sync, friends chat, competition rooms, aur app updates check karne ke liye.
                  </li>
                  <li>
                    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">POST_NOTIFICATIONS</code> &amp;{' '}
                    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-900">RECEIVE_BOOT_COMPLETED</code>: Daily automatic study reminder notifications dikhane aur phone restart ke baad reminder schedule active rakhne ke liye.
                  </li>
                </ul>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  2. Zero Broad Storage Permissions
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  Profile photo upload ke liye Android ka zero-permission Photo Picker use hota hai. App aapki gallery, photos, ya files ki broad storage permission nahi maangta — sirf wahi image process hoti hai jise aap khud select karte hain.
                </p>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  3. Account, Database &amp; Local Preferences
                </h2>
                <ul className="list-disc space-y-1.5 pl-5 text-[0.95rem] text-slate-600">
                  <li>
                    <strong className="font-semibold text-slate-900">Firebase Authentication:</strong> Google Sign-In, Email, ya UID + Password ke zariye secure account sign-in ke liye use hota hai.
                  </li>
                  <li>
                    <strong className="font-semibold text-slate-900">Cloud Firestore:</strong> Aapka profile, 8-digit UID, quiz progress, friends list, private 1-to-1 chat messages, aur live Competition Room activity sync karne ke liye store hota hai.
                  </li>
                  <li>
                    <strong className="font-semibold text-slate-900">Android DataStore:</strong> App ki local preferences aur study reminder settings aapke device par locally store hoti hain.
                  </li>
                </ul>
              </section>

              <section className="py-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  4. Data Sharing &amp; Security
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  Hum aapka personal data kisi advertiser ko sell ya share nahi karte. Network communication HTTPS/TLS aur Firebase security rules ke zariye protect ki jati hai. Official APK download karne ke liye sirf hamare{' '}
                  <a
                    href="https://github.com/sachineditswork-lgtm/bseb10-download/releases/latest"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0f2942] underline underline-offset-4 hover:text-[#0a1d30]"
                  >
                    GitHub Releases
                  </a>{' '}
                  page ka use karein aur download page par SHA-256 checksum verify karein.
                </p>
              </section>

              <section className="pt-6">
                <h2 className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
                  5. Data Deletion &amp; Contact
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-slate-600">
                  Agar aap apna account ya stored data delete karwana chahte hain ya privacy se juda koi sawaal puchna chahte hain, to humein email karein:{' '}
                  <a
                    href="mailto:sachinedits.work@gmail.com"
                    className="font-medium text-[#0f2942] underline underline-offset-4 hover:text-[#0a1d30]"
                  >
                    sachinedits.work@gmail.com
                  </a>
                  .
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
          className="text-[#0f2942] underline underline-offset-4 transition-colors hover:text-[#0a1d30]"
        >
          Return to {appName} download page
        </button>
      </footer>
    </div>
  );
}
