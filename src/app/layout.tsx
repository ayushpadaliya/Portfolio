import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayush Padaliya | Mobile App Developer — Android, Flutter, React Native & KMP",
  description:
    "I'm Ayush Padaliya, a Mobile App Developer with 2.5+ years of experience building scalable Android apps, cross-platform solutions with Flutter & React Native, MVPs, and Firebase-powered backends for startups and businesses.",
  keywords: [
    "Android Developer",
    "Kotlin Developer",
    "Flutter Developer",
    "React Native Developer",
    "KMP Developer",
    "Mobile App Developer",
    "Freelance Android Developer",
    "MVP Development",
    "Firebase Developer",
    "Ayush Padaliya",
    "Jetpack Compose",
    "Cross Platform App Development",
    "Android App Development India",
    "Startup App Developer",
  ],
  authors: [{ name: "Ayush Padaliya" }],
  openGraph: {
    title: "Ayush Padaliya | Mobile App Developer",
    description:
      "Building scalable mobile apps and MVPs for startups. Kotlin, Flutter, React Native, Firebase, and clean architecture.",
    type: "website",
    locale: "en_US",
    siteName: "Ayush Padaliya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Padaliya | Mobile App Developer",
    description:
      "Building scalable mobile apps and MVPs for startups. Android, Flutter, React Native & KMP.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent FOUC - apply dark class before render */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
