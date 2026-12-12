"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface NavChild {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All SEO Services", href: "/services" },
      { label: "Technical SEO", href: "/services/technical-seo" },
      { label: "On-Page SEO", href: "/services/on-page-seo" },
      { label: "Local SEO", href: "/services/local-seo" },
      { label: "E-commerce SEO", href: "/services/ecommerce-seo" },
      { label: "Keyword Research", href: "/services/keyword-research" },
      { label: "Content SEO", href: "/services/content-seo" },
      { label: "SEO Audit & Consulting", href: "/services/seo-audit" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "All Industries", href: "/industries" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Restaurants", href: "/industries/restaurants" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Fitness", href: "/industries/fitness" },
      { label: "E-commerce", href: "/industries/ecommerce" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Knowledge Hub", href: "/resources" },
      { label: "SEO Blog", href: "/resources/blog" },
      { label: "SEO Glossary", href: "/resources/glossary" },
      { label: "SEO Checklists", href: "/resources/checklists" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isPathActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openDropdownState, setOpenDropdownState] = useState<{
    label: string;
    path: string;
  } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage access errors
    }
  }

  const openDropdown =
    openDropdownState?.path === pathname ? openDropdownState.label : null;
  const mobileOpen = mobileOpenPath === pathname;

  function setOpenDropdown(label: string | null) {
    setOpenDropdownState(label ? { label, path: pathname } : null);
  }

  function setMobileOpen(open: boolean) {
    setMobileOpenPath(open ? pathname : null);
  }

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdownState(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdownState(null);
        if (mobileOpenPath !== null) {
          setMobileOpenPath(null);
          mobileMenuButtonRef.current?.focus();
        }
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpenPath]);

  // Lock background scroll and manage focus while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleFocusTrap(event: KeyboardEvent) {
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleFocusTrap);
    return () => {
      document.removeEventListener("keydown", handleFocusTrap);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-md text-[var(--color-navy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <Image
              src="/images/vimaltech-logo.png"
              alt="Vimal Tech Logo"
              width={48}
              height={32}
              priority
              className="logo-light h-8 w-auto object-contain sm:h-9"
            />
            <Image
              src="/images/vimaltech-logo-dark.png"
              alt="Vimal Tech Logo"
              width={48}
              height={32}
              priority
              className="logo-dark h-8 w-auto object-contain sm:h-9"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-[family-name:var(--font-montserrat)] text-sm font-extrabold italic tracking-tight uppercase sm:text-base">
                <span className="brand-vimal text-[#000000]">Vimal</span>{" "}
                <span className="text-[#EF5A00]">Tech</span>
              </span>
              <span className="text-[10px] font-medium tracking-wide text-[var(--color-text-secondary)] uppercase sm:text-[11px]">
                SEO Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Accessible Dropdowns */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {navItems.map((item) => {
              const active = isPathActive(pathname, item.href);
              const isDropdownOpen = openDropdown === item.label;

              if (item.children) {
                const menuId = `desktop-menu-${item.label.toLowerCase()}`;
                return (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-controls={menuId}
                      onClick={() =>
                        setOpenDropdown(isDropdownOpen ? null : item.label)
                      }
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--color-bg-light)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
                        active
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--color-text-main)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-150",
                          isDropdownOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {isDropdownOpen && (
                      <div
                        id={menuId}
                        className="absolute left-0 top-full z-50 mt-1.5 w-60 rounded-lg border border-[var(--color-border)] bg-white p-1.5 shadow-lg"
                      >
                        {item.children.map((child, idx) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={cn(
                                "block rounded-md px-3 py-2 text-sm transition-colors hover:bg-[var(--color-bg-light)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
                                idx === 0 &&
                                  "mb-1 border-b border-[var(--color-border)] pb-2.5 font-semibold",
                                childActive
                                  ? "bg-blue-50/80 font-medium text-[var(--color-primary)]"
                                  : "text-[var(--color-text-main)]"
                              )}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--color-bg-light)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
                    active
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text-main)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA, Theme Toggle & Animated Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              className="group relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] bg-white text-[var(--color-text-main)] transition-all duration-200 active:scale-95 hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-light)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400 transition-transform duration-200 group-hover:rotate-45 group-hover:scale-110" />
              ) : (
                <Moon className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-slate-700 bg-[var(--color-navy)] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              </span>
            </button>

            <Link
              href="/free-seo-audit"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--color-primary)] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">Free SEO Audit</span>
              <span className="hidden sm:inline">Request Free SEO Audit</span>
              <ArrowRight className="hidden h-4 w-4 sm:inline-block" />
            </Link>

            <button
              ref={mobileMenuButtonRef}
              type="button"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-md border bg-white transition-all duration-200 active:scale-95 hover:bg-[var(--color-bg-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] lg:hidden",
                mobileOpen
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-[var(--color-border)] text-[var(--color-text-main)]"
              )}
            >
              <span
                aria-hidden="true"
                className="relative flex h-4 w-5 flex-col justify-between"
              >
                <span
                  className={cn(
                    "block h-0.5 w-full origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    mobileOpen && "translate-y-[7px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-full origin-center rounded-full bg-current transition-all duration-200 ease-out",
                    mobileOpen && "scale-x-0 opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-full origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    mobileOpen && "-translate-y-[7px] -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer (rendered outside <header> to avoid backdrop-filter containing block & z-index clipping) */}
      <div
        aria-hidden={!mobileOpen}
        className={cn(
          "fixed inset-0 z-[100] transition-[visibility] duration-300 lg:hidden",
          mobileOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          aria-hidden="true"
          onClick={() => {
            setMobileOpen(false);
            mobileMenuButtonRef.current?.focus();
          }}
          className={cn(
            "fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Drawer Panel */}
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={cn(
            "fixed inset-y-0 right-0 flex h-dvh w-full max-w-xs flex-col border-l border-[var(--color-border)] bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] px-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-[var(--color-navy)]"
              >
                <Image
                  src="/images/vimaltech-logo.png"
                  alt="Vimal Tech Logo"
                  width={42}
                  height={28}
                  className="logo-light h-7 w-auto object-contain"
                />
                <Image
                  src="/images/vimaltech-logo-dark.png"
                  alt="Vimal Tech Logo"
                  width={42}
                  height={28}
                  className="logo-dark h-7 w-auto object-contain"
                />
                <span className="font-[family-name:var(--font-montserrat)] text-sm font-extrabold italic tracking-tight uppercase">
                  <span className="brand-vimal text-[#000000]">Vimal</span>{" "}
                  <span className="text-[#EF5A00]">Tech</span>{" "}
                  <span className="text-[var(--color-text-main)]">SEO</span>
                </span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  mobileMenuButtonRef.current?.focus();
                }}
                className="group inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-main)] transition-all duration-200 active:scale-95 hover:bg-[var(--color-bg-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation Links"
              className="flex-1 overflow-y-auto px-4 py-5"
            >
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const active = isPathActive(pathname, item.href);
                  const isExpanded = mobileExpanded === item.label;

                  if (item.children) {
                    return (
                      <li key={item.label} className="rounded-md">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex-1 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--color-bg-light)]",
                              active
                                ? "text-[var(--color-primary)]"
                                : "text-[var(--color-text-main)]"
                            )}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setMobileExpanded(isExpanded ? null : item.label)
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-light)]"
                          >
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform duration-150",
                                isExpanded && "rotate-180"
                              )}
                            />
                          </button>
                        </div>

                        {isExpanded && (
                          <ul className="mt-1 space-y-1 border-l border-[var(--color-border)] pl-3 ml-3">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    "block rounded-md px-3 py-2 text-sm transition-colors hover:bg-[var(--color-bg-light)]",
                                    pathname === child.href
                                      ? "bg-blue-50 font-semibold text-[var(--color-primary)]"
                                      : "text-[var(--color-text-secondary)]"
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-md px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--color-bg-light)]",
                          active
                            ? "bg-blue-50 text-[var(--color-primary)]"
                            : "text-[var(--color-text-main)]"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-2.5 border-t border-[var(--color-border)] pt-5">
                <Link
                  href="/free-seo-audit"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
                >
                  <span>Request Free SEO Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/get-a-quote"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-light)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text-main)] hover:border-[var(--color-primary)]"
                >
                  Get a Quote
                </Link>
              </div>
            </nav>
          </div>
      </div>
    </>
  );
}
