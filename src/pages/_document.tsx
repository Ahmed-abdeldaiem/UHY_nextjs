import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";

/**
 * Document shell — loads global fonts that are not managed by next/font.
 * Inter is loaded via next/font in _app.tsx; Material Symbols loads here.
 */
export default function Document({ locale }: DocumentProps) {
  // lang + dir come from the URL locale ("/ar/..." → Arabic, RTL) so the
  // server-rendered HTML is already correct before any JavaScript runs.
  const lang = locale === "ar" ? "ar" : "en";
  return (
    <Html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="scroll-smooth">
      <Head>
        <meta name="theme-color" content="#3D1A5C" />
        <meta
          name="google-site-verification"
          content="HcaiPjovmQBCQzma4FKX8Cp11ooLJPCAymyrfWbrsro"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
          rel="stylesheet"
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
