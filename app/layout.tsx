import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog — Posts",
  description: "Browse and manage blog posts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50 font-sans text-gray-900">
        {children}
      </body>
    </html>
  );
}
