/**
 * This file defines the root layout for the entire application.
 * It wraps all page content with the Auth0 UserProvider to make
 * information available throughout the component tree.
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { UserProvider } from '@auth0/nextjs-auth0/client';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FastBreak Dashboard",
  description: "Charlotte Hornets Player Insights",
};
/*
 * The RootLayout component serves as the main entry point for the
 * application's UI, and it returns The root HTML structure of the 
 * application.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <UserProvider>
        <body className={inter.className}>{children}</body>
      </UserProvider>
    </html>
  );
}