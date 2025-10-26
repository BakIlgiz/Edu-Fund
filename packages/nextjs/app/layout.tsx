import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import "../styles/edufund.css";
import "../styles/rainbowkit.css";
import { ScaffoldEthAppWithProviders } from "~~/components/ScaffoldEthAppWithProviders";
import { AuthProvider } from "~~/contexts/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduFund - Support Students Directly",
  description: "Empower education through transparent blockchain donations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <ScaffoldEthAppWithProviders>
            {children}
          </ScaffoldEthAppWithProviders>
        </AuthProvider>
      </body>
    </html>
  );
}