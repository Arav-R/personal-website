import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aravrawat.com"),
  title: {
    default: "Arav Rawat",
    template: "%s · Arav Rawat",
  },
  description:
    "Arav Rawat is a computer science and mathematics student at UT Austin working on systems, embedded software, and robotics.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "https://aravrawat.com",
    title: "Arav Rawat",
    description: "Computer science, mathematics, and robotics at UT Austin.",
    siteName: "Arav Rawat",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Arav Rawat — Computer science, mathematics, and robotics at UT Austin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arav Rawat",
    description: "Computer science, mathematics, and robotics at UT Austin.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
