import type { Metadata } from "next";
// Fonts are bundled with the app (no internet needed while running or building)
import "@fontsource-variable/figtree";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Home Ledger", template: "%s | Home Ledger" },
  description: "A shared money ledger for your household.",
};

// Runs before the page is drawn, so there is no flash of the wrong theme.
const themeScript = `(function(){try{var s=localStorage.getItem("hl:theme")||"system";var d=s==="dark"||(s==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
