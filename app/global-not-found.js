import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import { Header, Footer } from "@/components/Frame";
import { alts } from "@/lib/content";

export const metadata = { title: "Seite nicht gefunden – Ivo Gretener", robots: { index: false } };

// Shown when someone opens an address that doesn't exist.
export default function NotFound() {
  return (
    <html lang="de-CH">
      <body>
        <Header lang="de" alt={alts("home")} />
        <main className="wrap section legal">
          <p className="mono">404</p>
          <h1 className="h1-s">Diese Seite gibt es nicht.</h1>
          <p className="body">This page doesn’t exist. · Cette page n’existe pas.</p>
          <div className="buttons">
            <a href="/" className="btn">Zur Startseite</a>
            <a href="/en/" className="btn btn-line">English</a>
            <a href="/fr/" className="btn btn-line">Français</a>
          </div>
        </main>
        <Footer lang="de" />
      </body>
    </html>
  );
}
