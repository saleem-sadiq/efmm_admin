import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import { Toaster } from "@/components/ui/sonner";
import { logo } from "../../../public/assets";
import MyImage from "@/components/shared/MyImage";
import Nav from "@/components/dashboard/Nav";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EFMM Dashboard",
  description: "Model Portal Interface",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} bg-blackfade`} suppressHydrationWarning>
        <div className="grid min-h-screen min-h-[100dvh] grid-cols-12 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] xl:h-screen xl:overflow-hidden">
          {/* --- Sidebar Section --- */}
          <header className="col-span-12 flex min-w-0 items-center bg-blackfade2 pt-[env(safe-area-inset-top)] xl:col-span-3 xl:block xl:pt-0">
            <div className="w-16 shrink-0 xl:h-full xl:w-full xl:overflow-y-hidden">
              <Nav />
            </div>
            {/* --- Mobile Header Logo --- */}
            <div className="flex min-w-0 flex-1 justify-center py-3 xl:hidden">
              <MyImage
                src={logo.src}
                alt="EFMM logo"
                width={1000}
                height={1000}
                className="h-16 w-40 max-w-full object-contain"
              />
            </div>
          </header>

          {/* --- Main Content Area --- */}
          <main className="col-span-12 min-w-0 overflow-x-auto bg-blackfade pb-[env(safe-area-inset-bottom)] text-white xl:col-span-9 xl:h-screen xl:overflow-y-auto">
            {children}
          </main>

          <Toaster richColors />
        </div>
      </body>
    </html>
  );
}