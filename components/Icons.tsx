import type { ReactNode, SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

/** Icône SVG inline : trait de 1,5 px, sans remplissage. */
function Icone({ children, className = "size-5", ...props }: Props & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconeGoutte(props: Props) {
  return (
    <Icone {...props}>
      <path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11z" />
    </Icone>
  );
}

/** Logo : goutte blanche pleine dans un carré rouge. */
export function Logo() {
  return (
    <span className="grid size-9 place-items-center rounded-[10px] bg-rouge text-white">
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path fill="currentColor" d="M12 4s-5.5 6-5.5 10.2a5.5 5.5 0 0 0 11 0C17.5 10 12 4 12 4z" />
      </svg>
    </span>
  );
}

export function IconeLoupe(props: Props) {
  return (
    <Icone {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.4-4.4" />
    </Icone>
  );
}

export function IconeAmbulance(props: Props) {
  return (
    <Icone {...props}>
      <rect x="2.5" y="6" width="11.5" height="10" rx="1" />
      <path d="M14 9h3.5l3 3.5V16H14" />
      <circle cx="7" cy="17.5" r="1.75" fill="white" />
      <circle cx="17" cy="17.5" r="1.75" fill="white" />
      <path d="M8.25 8.5v5M5.75 11h5" />
    </Icone>
  );
}

export function IconeCoeur(props: Props) {
  return (
    <Icone {...props}>
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
    </Icone>
  );
}

export function IconeTelephone(props: Props) {
  return (
    <Icone {...props}>
      <path d="M21 16.4v2.8a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.3 1.9 1.9 0 0 1 4 2.2h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.8 9.7a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.9z" />
    </Icone>
  );
}

export function IconeWhatsApp(props: Props) {
  return (
    <Icone {...props}>
      <path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.3c0 3.7 2.9 6.7 6.6 6.7l.9-1.4-1.9-1-1 .8c-1-.4-2.4-1.8-2.8-2.8l.8-1-1-1.9z" />
    </Icone>
  );
}

export function IconePin(props: Props) {
  return (
    <Icone {...props}>
      <path d="M12 21s-6-5.4-6-10.8a6 6 0 0 1 12 0C18 15.6 12 21 12 21z" />
      <circle cx="12" cy="10" r="2" />
    </Icone>
  );
}

export function IconeHorloge(props: Props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icone>
  );
}

export function IconeInfo(props: Props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8h.01" />
    </Icone>
  );
}

export function IconeCheck(props: Props) {
  return (
    <Icone {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icone>
  );
}

export function IconeChevron(props: Props) {
  return (
    <Icone {...props}>
      <path d="M6 9l6 6 6-6" />
    </Icone>
  );
}

export function IconeRetour(props: Props) {
  return (
    <Icone {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </Icone>
  );
}

export function IconePlus(props: Props) {
  return (
    <Icone {...props}>
      <path d="M12 5v14M5 12h14" />
    </Icone>
  );
}

export function IconeEnveloppe(props: Props) {
  return (
    <Icone {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </Icone>
  );
}

export function IconeUtilisateur(props: Props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="8.5" r="3.75" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </Icone>
  );
}

export function IconeMoins(props: Props) {
  return (
    <Icone {...props}>
      <path d="M5 12h14" />
    </Icone>
  );
}
