import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "../../globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="fr-CH">
      <body>{children}</body>
    </html>
  );
}
