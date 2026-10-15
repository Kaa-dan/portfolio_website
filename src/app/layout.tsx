import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { resume } from "@/data/resume";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description = `${resume.name}: ${resume.title} (${resume.tagline}). ${resume.pitch}`;

export const metadata: Metadata = {
  title: `${resume.name} | ${resume.title}`,
  description,
  openGraph: {
    title: `${resume.name} | ${resume.title}`,
    description,
    type: "website",
  },
};

// Applies the saved/OS theme before first paint to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans text-base leading-relaxed">
        {children}
      </body>
    </html>
  );
}
