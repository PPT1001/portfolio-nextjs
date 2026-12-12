import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const heading = Archivo({ subsets: ["latin"], weight: "900", variable: "--font-heading" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });

export const metadata = {
  title: "Pragash Sasitharan — DevOps Engineer",
  description:
    "Associate DevOps Engineer at IFS. Cloud infrastructure, CI/CD automation and platform reliability. Colombo, Sri Lanka.",
};

export const viewport = { themeColor: "#252422" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
