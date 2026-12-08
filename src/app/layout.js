import localFont from "next/font/local";
import "./globals.css";
const sansation = localFont({
  src: [
    { path: "./fonts/sansation-regular.woff2", weight: "400" },
    { path: "./fonts/sansation-bold.woff2", weight: "700" },
  ],
  variable: "--font-sansation",
  display: "swap",
});

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-regular.woff2", weight: "400" },
    { path: "./fonts/poppins-medium.woff2", weight: "500" },
    { path: "./fonts/poppins-semibold.woff2", weight: "600" },
    { path: "./fonts/poppins-bold.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Studio Remot | Creative & Digital Agency",
    template: "%s | Studio Remot",
  },

  description:
    "Studio Remot is a creative and digital agency offering branding, graphic design, web development, and digital solutions for businesses worldwide.",

  applicationName: "Studio Remot",

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Studio Remot",
    title: "Studio Remot | Creative & Digital Agency",
    description:
      "Creativity has no borders. Discover creative and digital solutions with Studio Remot.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Studio Remot | Creative & Digital Agency",
    description:
      "Creativity has no borders. Discover creative and digital solutions with Studio Remot.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sansation.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}