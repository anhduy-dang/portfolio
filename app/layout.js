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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F4" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1B19" },
  ],
};

// Đặt chế độ sáng/tối trước khi trang hiển thị để không bị nháy màu
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={font.className}>{children}</body>
    </html>
  );
}
