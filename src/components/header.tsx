"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

const navigation = [
  {
    label: "Strona główna",
    href: "/",
  },
  {
    label: "Usługi",
    href: "/#services",
  },
  {
    label: "Strony internetowe",
    href: "/strony-internetowe",
  },
  {
    label: "Proces",
    href: "/#process",
  },
  {
    label: "Opinie",
    href: "/#testimonials",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen
          ? "border-b border-border/50 bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link href="/" aria-label="Marcin Zogrodnik" onClick={closeMenu}>
          <Image
            src="/mz-logo.svg"
            alt="Marcin Zogrodnik"
            width={36}
            height={36}
            priority
          />
        </Link>

        {/* DESKTOP */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}

          <Button asChild className="rounded-full">
            <Link href="/#chat">Opowiedz o pomyśle</Link>
          </Button>
        </nav>

        {/* MOBILE */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-border/50 bg-background/80 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-border/50 py-4 text-sm text-muted-foreground transition-colors last:border-b-0 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}

            <Button asChild className="mt-4" onClick={closeMenu}>
              <Link href="/#chat">Opowiedz o pomyśle</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
