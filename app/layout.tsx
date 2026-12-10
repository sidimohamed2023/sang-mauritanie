import type { Metadata, Viewport } from "next";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import HeaderCompte from "@/components/HeaderCompte";
import { Logo } from "@/components/Icons";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sang Mauritanie",
  description: "Trouvez un donneur de sang compatible près de chez vous, ou devenez donneur.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C62828",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body className="min-h-dvh font-sans antialiased">
        <div className="mx-auto max-w-[480px] px-5 pt-4 pb-28">
          <header className="flex items-center justify-between">
            <Link href="/" className="inline-flex min-h-12 items-center gap-3">
              <Logo />
              <span className="text-lg font-medium">Sang Mauritanie</span>
            </Link>
            <HeaderCompte />
          </header>

          <main>{children}</main>

          <footer className="mt-10 border-t border-bordure pt-4 text-xs leading-relaxed text-texte-2">
            Sang Mauritanie met en relation des volontaires et des familles. Ce n&apos;est pas un service
            médical : toute transfusion doit se faire dans un établissement de santé agréé.
          </footer>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
