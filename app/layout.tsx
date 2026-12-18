import { rootMetadata, rootViewport } from "@/lib/server/seo";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <body className="[--nav-h:4rem] md:[--nav-h:4.5rem] flex min-h-full flex-col bg-bg has-[dialog:modal]:overflow-hidden font-sans text-fg">
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
