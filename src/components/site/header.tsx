"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contact, navLinks } from "@/lib/site-data";
import { ContactModal } from "@/components/site/contact-modal";
import { Logo } from "@/components/site/logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every page opens on a dark hero, so the bar starts transparent with light text.
  const solid = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300",
        solid
          ? "bg-white/95 py-3 shadow-[0_1px_0_var(--border)] backdrop-blur"
          : "bg-gradient-to-b from-black/50 to-transparent py-6"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
        <Logo tone={solid ? "dark" : "light"} />

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-[0.95rem] transition-colors",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-brand after:transition-transform after:duration-300",
                  active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                  solid ? "text-foreground hover:text-brand" : "text-white hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={contact.phoneHref}
            className={cn(
              "flex items-center gap-2 text-sm tabular-nums transition-colors",
              solid ? "text-foreground/70 hover:text-brand" : "text-white/80 hover:text-white"
            )}
          >
            <Phone className="size-3.5" />
            {contact.phoneDisplay}
          </a>
          <ContactModal
            trigger={
              <Button variant="brand">
                Speak With Us
                <ArrowUpRight />
              </Button>
            }
          />
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className={cn(
                "flex size-10 items-center justify-center border transition-colors lg:hidden",
                solid ? "border-border text-foreground" : "border-white/30 text-white"
              )}
            >
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 rounded-none">
            <SheetHeader>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
            </SheetHeader>
            <nav className="flex flex-col px-4">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className="border-b border-border py-4 font-heading text-2xl transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
              <a href={contact.phoneHref} className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="size-4" /> {contact.phoneDisplay}
              </a>
              <SheetClose asChild>
                <Button asChild variant="brand" className="mt-4">
                  <Link href="/contact">
                    Speak With Us <ArrowUpRight />
                  </Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
