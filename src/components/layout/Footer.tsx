import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Solar", href: "/services/solar" },
    { label: "Electrical", href: "/services/electrical" },
    { label: "Piping", href: "/services/piping" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Corporate Governance", href: "/corporate-governance" },
    { label: "Safety & Environment", href: "/safety" },
    { label: "CSR", href: "/csr" },
    { label: "Contact", href: "/contact" },
  ],
  sectors: [
    { label: "Construction", href: "/sectors/construction" },
    { label: "Energy", href: "/sectors/energy" },
    { label: "Healthcare", href: "/sectors/healthcare" },
    { label: "Oil & Gas", href: "/sectors/oil-and-gas" },
    { label: "All sectors", href: "/sectors" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-navy-200 bg-navy-950 text-navy-300">
      <div className="container-wide py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="mb-5 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/mark.jpg"
                alt="Maylight"
                className="h-11 w-11 rounded-sm bg-white object-contain p-1"
              />
              <span>
                <span className="block text-lg font-bold tracking-wide text-white">
                  MAYLIGHT
                </span>
                <span className="mt-0.5 block text-[10px] font-medium tracking-[0.12em] text-navy-400">
                  ELECTRICAL POWER LIMITED
                </span>
              </span>
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-navy-400">
              Solar, electrical and piping engineering solutions that exceed
              expectations.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:info@maylight.com"
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#E8B923]" />
                info@maylight.com
              </a>
              <a
                href="tel:+23413429157"
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#E8B923]" />
                +234 (1) 342 9157
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B923]" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
                Services
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.services.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
                Company
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">
                Sectors
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.sectors.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 sm:flex-row">
          <p className="text-xs text-navy-500">
            © {new Date().getFullYear()} Maylight. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
