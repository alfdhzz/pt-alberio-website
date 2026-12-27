import { Archivo, Source_Sans_3 } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'PT. Alberio Pratama Abadi | Specialist Roll Forming & Cutting Laser',
  description:
    'PT Alberio Pratama Abadi adalah produsen mesin roll forming baja ringan, mesin tekuk/potong plat, dan layanan cutting laser presisi tinggi di Bekasi, melayani seluruh Indonesia sejak 2014.',
  keywords: [
    'roll forming',
    'cutting laser',
    'mesin baja ringan',
    'manufaktur baja',
    'mesin canal c',
    'mesin spandek',
    'mesin bondek',
    'PT Alberio Pratama Abadi',
    'Bekasi',
  ],
  icons: {
    icon: '/LogoPT.jpeg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${archivo.variable} ${sourceSans.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-surface-base text-ink-primary antialiased">
        {/* Initialize theme before paint to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />

        {children}

        {/* Hidden Google Translate mount */}
        <div id="google_translate_element" style={{ display: 'none' }} />
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            window.googleTranslateElementInit = function () {
              if (window.google && window.google.translate) {
                new window.google.translate.TranslateElement(
                  { pageLanguage: 'id', includedLanguages: 'en,id', autoDisplay: false },
                  'google_translate_element'
                );
              }
            };
            if (typeof MutationObserver !== 'undefined') {
              const gtObserver = new MutationObserver(function () {
                const frames = document.querySelectorAll('iframe.skiptranslate, iframe[id^=":"]');
                frames.forEach(function (el) {
                  el.style.setProperty('display', 'none', 'important');
                  el.style.setProperty('visibility', 'hidden', 'important');
                  el.style.setProperty('width', '0px', 'important');
                  el.style.setProperty('height', '0px', 'important');
                });
              });
              gtObserver.observe(document.documentElement, { childList: true, subtree: true });
            }
          `}
        </Script>
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
