import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "../../context/ThemeContext";
import PageWrapper from "../../components/PageWrapper";
export const metadata = {
  title: "Jobs App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <nav className="px-8 py-4 bg-white shadow flex justify-between">
          <Link href="/" className="font-bold text-lg">
            Home
          </Link>
          <Link href="/favorites">Favorites</Link>
          <Link href="/post-job">Post Job</Link>
        </nav>
        <main>
          <ThemeProvider><PageWrapper>{children}</PageWrapper></ThemeProvider>
        </main>
      </body>
    </html>
  );
}
