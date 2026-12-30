import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import PageSplash from "./components/page-splash";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://lavanya-portfolio-lava20.vercel.app"),
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/icon.png?v=2",
  },
  title: "LAVANYA A — Cyber Security Student & Developer",
  description:
    "Portfolio of LAVANYA A, a B.E. Cyber Security student showcasing application security, cybersecurity automation, software development, and machine-learning projects.",
  openGraph: {
    title: "LAVANYA A — Cyber Security Student & Developer",
    description:
      "Cybersecurity, software development, automation, and applied machine-learning portfolio.",
    url: "https://lavanya-portfolio-lava20.vercel.app",
    siteName: "Lavanya A Portfolio",
    images: [
      {
        url: "/lavanya-social-photo.jpeg",
        width: 1200,
        height: 630,
        alt: "Lavanya A — Cyber Security Student and Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LAVANYA A — Cyber Security Student & Developer",
    description:
      "Cybersecurity, software development, automation, and applied machine-learning portfolio.",
    images: ["/lavanya-social-photo.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <PageSplash />
        <ToastContainer />
        <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
