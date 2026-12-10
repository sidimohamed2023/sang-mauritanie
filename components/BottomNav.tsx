"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconeAmbulance, IconeCoeur, IconeLoupe } from "./Icons";

const ONGLETS = [
  { href: "/", label: "Chercher", Icone: IconeLoupe },
  { href: "/urgences", label: "Urgences", Icone: IconeAmbulance },
  { href: "/inscription", label: "Donner", Icone: IconeCoeur },
];

export default function BottomNav() {
  const chemin = usePathname();

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-bordure bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto grid max-w-[480px] grid-cols-3">
        {ONGLETS.map(({ href, label, Icone }) => {
          const actif =
            href === "/"
              ? chemin === "/"
              : chemin.startsWith(href) || (href === "/inscription" && chemin.startsWith("/profil"));
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={actif ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[13px] ${
                  actif ? "font-medium text-rouge" : "text-texte-2"
                }`}
              >
                <span className={`rounded-[20px] px-5 py-1 ${actif ? "bg-rouge-clair" : ""}`}>
                  <Icone className="size-6" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
