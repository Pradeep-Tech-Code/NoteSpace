import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "NoteSpace — Notes Management",
  description: "A modern notes management app built with Next.js and Express.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50">
        {/* Ambient background blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl" />
        </div>

        <Navbar />

        <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-8">
          {children}
        </main>

        <footer className="border-t border-gray-200 py-5 text-center text-xs text-gray-400">
          <span className="text-gray-500 font-medium">NoteSpace</span>
          &nbsp;·&nbsp; Built with Next.js &amp; Express &nbsp;·&nbsp;
          &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
