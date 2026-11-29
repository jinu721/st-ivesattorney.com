"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { cn } from "cn";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contact, navLinks, practiceGroups } from "@/lib/site-data";
import { ContactModal } from "@/components/site/contact-modal";
import { Logo } from "@/components/site/logo";

export function Header() {
  const pathname = usePathname();

  return (
    <>
      {/* Utility bar */}
      <div id="top" className="bg-ink text-[0.82rem] text-white">
        <div className="mx-auto flex max-w-[1240px] items-stretch justify-between px-4 sm:px-6">
          <nav aria-label="Practice groups" className="hidden items-center md:flex">
            {practiceGroups.map((g) => (
              <Link
                key={g.slug}
                href={`/practice-areas#${g.slug}`}
                className="border-r border-white/25 px-3 py-2.5 text-white/85 first:pl-0 last:border-0 hover:text-white hover:underline"
              >
                {g.title.replace("Our ", "")}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-stretch">
            <a href={contact.phoneHref} className="flex items-center gap-1.5 px-4 text-white/85 hover:text-white">
              <Phone className="size-3.5" />
              <span className="tabular-nums">{contact.phoneDisplay}</span>
            </a>
            <ContactModal
              trigger={
                <button type="button" className="bg-brand px-5 py-2.5 hover:bg-brand-hover">
                  Speak With Us
                </button>
              }
            />
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-4 py-3 sm:px-6">
          <Logo />

          <nav aria-label="Main" className="hidden items-stretch lg:flex">
            {navLinks.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative border-l border-[#e5e5e5] px-6 py-1.5 first:border-0",
                    "after:absolute after:inset-x-6 after:-bottom-[13px] after:h-[3px] after:bg-brand after:transition-opacity",
                    active ? "after:opacity-100" : "after:opacity-0 hover:after:opacity-100"
                  )}
                >
                  <span className="block text-[1.05rem]">{n.label}</span>
                  <span className="block text-[0.75rem] text-subtle">{n.sub}</span>
                </Link>
              );
            })}
          </nav>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex size-11 items-center justify-center border border-line lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
              </SheetHeader>
              <nav className="flex flex-col px-4">
                {navLinks.map((n) => (
                  <SheetClose asChild key={n.href}>
                    <Link href={n.href} className="border-b border-line py-3.5">
                      <span className="block text-lg">{n.label}</span>
                      <span className="block text-xs text-subtle">{n.sub}</span>
                    </Link>
                  </SheetClose>
                ))}
                <a href={contact.phoneHref} className="mt-6 flex items-center gap-2 text-sm">
                  <Phone className="size-4" /> {contact.phoneDisplay}
                </a>
                <SheetClose asChild>
                  <Link href="/contact" className="mt-4 bg-brand px-5 py-3 text-center text-white hover:bg-brand-hover">
                    Speak With Us
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
