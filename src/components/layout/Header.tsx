"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Plus, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Solar", href: "/services/solar" },
      { label: "Electrical", href: "/services/electrical" },
      { label: "Piping", href: "/services/piping" },
    ],
  },
  {
    label: "Sectors",
    href: "/sectors",
    children: [
      { label: "Construction", href: "/sectors/construction" },
      { label: "Banking", href: "/sectors/banking" },
      { label: "Energy", href: "/sectors/energy" },
      { label: "Healthcare", href: "/sectors/healthcare" },
      { label: "Information Technology", href: "/sectors/information-technology" },
      { label: "Manufacturing", href: "/sectors/manufacturing" },
      { label: "Oil and Gas", href: "/sectors/oil-and-gas" },
      { label: "Retail", href: "/sectors/retail" },
      { label: "Transportation", href: "/sectors/transportation" },
    ],
  },
  { label: "Projects", href: "/projects" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Corporate Governance", href: "/corporate-governance" },
      { label: "Safety and Environment", href: "/safety" },
      { label: "Corporate Social Responsibility", href: "/csr" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Light pages need dark nav text when at top
  const lightNav = !isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0a0a1a]/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 lg:h-20 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/mark.jpg"
            alt="Maylight"
            className="h-9 w-9 object-contain lg:h-10 lg:w-10"
          />
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "text-[18px] font-bold tracking-[0.04em] lg:text-[20px]",
                lightNav ? "text-navy-950" : "text-white"
              )}
            >
              MAYLIGHT
            </span>
            <span
              className={cn(
                "mt-0.5 text-[8px] font-medium tracking-[0.14em] lg:text-[9px]",
                lightNav ? "text-navy-500" : "text-white/60"
              )}
            >
              ELECTRICAL POWER LIMITED
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium transition",
                    lightNav
                      ? isActive
                        ? "text-[#E8B923]"
                        : "text-navy-800 hover:text-[#E8B923]"
                      : isActive
                        ? "text-white"
                        : "text-white/90 hover:text-white"
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                  )}
                </Link>

                {item.children && openDropdown === item.label && (
                  <div className="absolute left-1/2 top-full z-50 min-w-[240px] -translate-x-1/2 pt-2">
                    <div className="rounded-xl border border-navy-100 bg-white py-2 shadow-2xl shadow-navy-900/10">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 text-[13.5px] text-navy-700 transition hover:bg-navy-50 hover:text-navy-950"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact/start-a-project"
            className="hidden items-center gap-1.5 rounded-full bg-[#E8B923] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#C9A01A] sm:inline-flex"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Start a project
          </Link>

          <button
            type="button"
            className={cn(
              "inline-flex items-center justify-center rounded-lg p-2 xl:hidden",
              lightNav ? "text-navy-900" : "text-white"
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-navy-100 bg-white xl:hidden">
          <div className="space-y-1 px-5 py-5">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-[15px] font-medium text-navy-900"
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mb-2 ml-3 space-y-0.5 border-l border-navy-100 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-[14px] text-navy-600"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#E8B923] px-5 py-3.5 text-[14px] font-semibold text-white"
                onClick={() => setMobileOpen(false)}
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                Start a project
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
