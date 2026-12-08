import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mukesh Ramanathan | Portfolio",
  description:
    "Projects from Mukesh Ramanathan, a student interested in electrical engineering, robotics, and software.",
  appleWebApp: { title: "Mukesh Ramanathan" },
};

export const viewport: Viewport = { themeColor: "#10140f" };

const themeBootstrapScript = `
  try {
    const savedTheme = localStorage.getItem("biome");
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  } catch {
    // Keep the default theme when browser storage is unavailable.
  }
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteShell>
          {children}
          <Footer />
        </SiteShell>
      </body>
    </html>
  );
}
