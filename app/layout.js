import { Be_Vietnam_Pro } from "next/font/google";
import profile from "@/data/profile.json";
import { getLogoSrc } from "@/lib/site";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateMetadata() {
  const logo = getLogoSrc();
  return {
    title: `${profile.name} – ${profile.title}`,
    description: profile.tagline,
    icons: { icon: logo, apple: logo },
    openGraph: {
      title: `${profile.name} – ${profile.title}`,
      description: profile.tagline,
      locale: "vi_VN",
      type: "website",
    },
  };
}

export const viewport = {
  themeColor: "#FAF8F4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={font.className}>{children}</body>
    </html>
  );
}
