import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { ACCENT_IDS, ACCENT_STORAGE_KEY } from "@/lib/theme/palette";
import { THEME_STORAGE_KEY } from "@/lib/theme/resolve";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Demo Tracklist",
  description: "Completa tus tickets del día, una misión a la vez.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e6ebf3" },
    { media: "(prefers-color-scheme: dark)", color: "#242c3b" },
  ],
};

// Runs before first paint so the page never flashes the wrong theme or colour.
// Same rules as lib/theme: saved theme first, then the system; saved accent if it is valid.
const startupScript = `try{var d=document.documentElement;var s=localStorage.getItem('${THEME_STORAGE_KEY}');d.dataset.theme=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var a=localStorage.getItem('${ACCENT_STORAGE_KEY}');if(${JSON.stringify(ACCENT_IDS)}.indexOf(a)>-1)d.dataset.accent=a}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: startupScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
