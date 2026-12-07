import type { Metadata } from "next"
import "../styles/globals.css"

const siteTitle = "Muhammad Fahri | Portfolio"
const siteDescription =
  "Portofolio Muhammad Fahri, mahasiswa Informatika Universitas Diponegoro yang berfokus pada back-end development dan riset UI/UX. Back-end developer and UI/UX researcher."
const siteUrl = process.env.NEXT_PUBLIC_BASE_URL
const socialImage = siteUrl ? new URL("/images/fahri-portrait.png", siteUrl).toString() : undefined

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: siteTitle,
    template: "%s | Muhammad Fahri",
  },
  description: siteDescription,
  keywords: [
    "Muhammad Fahri",
    "Portfolio",
    "Informatics",
    "Back-End Developer",
    "UI/UX Researcher",
    "Universitas Diponegoro",
  ],
  authors: [{ name: "Muhammad Fahri" }],
  creator: "Muhammad Fahri",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: siteTitle,
    description: siteDescription,
    siteName: "Muhammad Fahri Portfolio",
    ...(socialImage ? { images: [{ url: socialImage, alt: "Muhammad Fahri" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  )
}

