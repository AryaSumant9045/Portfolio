import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://aryasumant9045.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arya Sumant | IIT Guwahati — AI & Data Science",
    template: "%s | Arya Sumant",
  },
  description:
    "Official portfolio of Arya Sumant, Data Science and Artificial Intelligence student at IIT Guwahati. Explore projects in Generative AI, RAG, machine learning, deep learning, robotics, and full-stack development.",
  keywords: [
    "Arya Sumant",
    "Arya Sumant IIT Guwahati",
    "Arya Sumant Portfolio",
    "IIT Guwahati Data Science and AI",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "RAG Developer",
    "Full-Stack AI Developer",
    "Deep Learning",
    "Robotics",
  ],
  authors: [{ name: "Arya Sumant" }],
  creator: "Arya Sumant",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Arya Sumant | IIT Guwahati — AI & Data Science Portfolio",
    description:
      "Explore AI, machine learning, RAG, robotics, and full-stack projects by Arya Sumant, a Data Science and AI student at IIT Guwahati.",
    siteName: "Arya Sumant Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Sumant | IIT Guwahati — AI & Data Science Portfolio",
    description:
      "Explore AI, machine learning, RAG, robotics, and full-stack projects by Arya Sumant.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="grain relative min-h-screen bg-void text-ink antialiased">
        {/* Applies the saved theme before first paint, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light'){document.documentElement.dataset.theme='light'}}catch(e){}",
          }}
        />
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-elevated focus:px-5 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
