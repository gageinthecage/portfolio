import type { Metadata, Viewport } from "next";
import { Ysabeau } from "next/font/google";
import Nav from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

const ysabeau = Ysabeau({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-ysabeau" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-zeta-sage-65.vercel.app"),
  title: { default: site.name, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#dfe2e3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={ysabeau.variable}>
      <body>
        <a className="skip" href="#content">Skip to the page</a>
        <Nav name={site.name} resume={site.links.resume} />
        <div id="content">{children}</div>
      </body>
    </html>
  );
}
