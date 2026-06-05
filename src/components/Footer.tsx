import { contact } from "@/data/contact";
import Image from "next/image";

type IconProps = {
  className?: string;
};

const navigationLinks = [
  { label: "Estudio", href: "#estudio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" }
];

const iconClass = "h-5 w-5";

function InstagramIcon({ className = iconClass }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M16.9 7.1h.01" strokeLinecap="round" />
    </svg>
  );
}

function FacebookIcon({ className = iconClass }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M14.2 8.1h2.2V4.5h-2.7c-3 0-4.8 1.8-4.8 4.9v2.1H6.5V15h2.4v4.5h3.8V15h3l.5-3.5h-3.5V9.8c0-1 .5-1.7 1.5-1.7Z" />
    </svg>
  );
}

function LocationIcon({ className = iconClass }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M12 21s6.5-5.7 6.5-11.2A6.5 6.5 0 0 0 5.5 9.8C5.5 15.3 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </svg>
  );
}

function MailIcon({ className = iconClass }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path d="m5 7 7 6 7-6" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Instagram",
    href: contact.instagramUrl,
    icon: <InstagramIcon />
  },
  {
    label: "Facebook",
    href: contact.facebookUrl,
    icon: <FacebookIcon />
  },
  {
    label: "Ubicación",
    href: contact.mapsUrl,
    icon: <LocationIcon />
  },
  {
    label: "Email",
    href: contact.emailUrl,
    icon: <MailIcon />,
    isEmail: true
  }
];

export function Footer() {
  return (
    <footer className="bg-carbon px-4 py-12 text-warm md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl border-t border-stone/15 pt-9 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.9fr] lg:gap-16">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-4">
              <span className="relative grid h-12 w-12 place-items-center overflow-hidden border border-stone/55 bg-black text-warm">
                <Image
                  src={contact.logoImage}
                  alt="BA Arquitectos & Desarrolladores"
                  fill
                  sizes="48px"
                  className="object-contain p-1.5"
                />
              </span>
              <span className="font-serif text-[1.8rem] leading-[0.95] text-warm md:text-[2rem]">
                Arquitectos
                <br />
                <span className="text-warm/70">& Desarrolladores</span>
              </span>
            </a>

            <p className="mt-6 max-w-sm border-l border-copper/35 pl-5 text-sm leading-7 text-warm/62 md:mt-7">
              Diseño, proyecto y obra bajo una misma dirección.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target={link.isEmail ? undefined : "_blank"}
                  rel={link.isEmail ? undefined : "noopener noreferrer"}
                  className="grid h-12 w-12 place-items-center border border-stone/20 text-warm/72 transition-all duration-300 hover:-translate-y-0.5 hover:border-copper/70 hover:bg-copper/10 hover:text-copper md:h-11 md:w-11"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-9 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper md:text-xs md:tracking-[0.24em]">
                Navegación
              </p>
              <nav className="mt-5 grid gap-3 text-sm text-warm/68 md:mt-6 md:gap-3.5">
                {navigationLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-copper"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper md:text-xs md:tracking-[0.24em]">
                Contacto
              </p>
              <div className="mt-5 grid gap-4 text-sm leading-7 text-warm/68 md:mt-6 md:gap-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm/38 md:tracking-[0.22em]">
                    WhatsApp
                  </p>
                  <a
                    href={contact.whatsappMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block transition-colors hover:text-copper"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm/38 md:tracking-[0.22em]">
                    Email
                  </p>
                  <a
                    href={contact.emailUrl}
                    className="mt-1 block break-words transition-colors hover:text-copper"
                  >
                    {contact.email}
                  </a>
                </div>
                <a
                  href={contact.whatsappMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit border border-copper/55 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-warm transition-colors hover:bg-copper hover:text-white"
                >
                  Agendar reunión
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper md:text-xs md:tracking-[0.24em]">
                Oficina
              </p>
              <div className="mt-5 grid gap-4 text-sm leading-7 text-warm/68 md:mt-6 md:gap-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-warm/38 md:tracking-[0.22em]">
                    Dirección
                  </p>
                  <p className="mt-1 text-warm/72">Reconquista 71</p>
                  <p className="text-warm/56">Yerba Buena, Tucumán</p>
                </div>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit border-b border-copper/45 pb-1 text-warm transition-colors hover:text-copper"
                >
                  Ver ubicación
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-stone/15 pt-6 text-warm/42 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-4 md:pt-7 md:text-[11px] md:uppercase md:tracking-[0.14em]">
          <p className="max-w-[32ch] text-[10.5px] leading-5 tracking-normal md:max-w-none md:text-[11px] md:leading-5 md:tracking-[0.14em]">
            <span className="block md:inline">© 2026 BA Arquitectos & Desarrolladores.</span>
            <span className="mt-1 block md:mt-0 md:inline">Todos los derechos reservados.</span>
          </p>
          <a
            href="https://leonwebstudio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 w-fit text-[10px] leading-5 tracking-normal text-warm/36 transition-colors hover:text-copper md:mt-0 md:text-[11px] md:uppercase md:tracking-[0.14em] md:text-warm/42"
          >
            Diseñado por Leon Studio
          </a>
        </div>
      </div>
    </footer>
  );
}
