"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks } from "@/lib/data";
import ThemeToggle from "../theme/ThemeToggle";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdown, setDropdown] = useState<string | null>(null);

    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setMobileOpen(false), [pathname]);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href) && href !== "#";

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-[color-mix(in_srgb,var(--background)_96%,transparent)] backdrop-blur-md border-b border-[var(--border)] shadow-sm"
                : "bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur-sm"
                }`}
        >
            {/* Top Bar */}
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

                {/* LOGO BLOCK */}
                <Link href="/" className="flex items-center gap-3 group">
                    <Image
                        src="/Flipkart-Logo.png"
                        alt="Flipkart logo"
                        width={120}
                        height={120}
                        priority
                        className="transition-transform duration-300 group-hover:scale-105"
                    />
                    <Image
                        src="/logo-1.png"
                        alt="SCOA Logo"
                        width={96}
                        height={28}
                        priority
                        className="opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                </Link>

                {/* Desktop Links */}
                <ul className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => {
                        if (link.children) {
                            return (
                                <li key={link.label} className="relative">
                                    <button
                                        aria-expanded={dropdown === link.label}
                                        onClick={() =>
                                            setDropdown(dropdown === link.label ? null : link.label)
                                        }
                                        className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${dropdown === link.label
                                            ? "bg-[var(--surface)] text-[var(--foreground)]"
                                            : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                                            }`}
                                    >
                                        {link.label}
                                        <ChevronDown
                                            className={`h-4 w-4 transition-transform ${dropdown === link.label ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {dropdown === link.label && (
                                        <ul className="absolute left-0 top-full mt-2 min-w-[200px] rounded-2xl border border-[var(--border)] bg-[var(--background)] py-2 shadow-lg">
                                            {link.children.map((child) => (
                                                <li key={child.label}>
                                                    <Link
                                                        href={child.href}
                                                        onClick={() => setDropdown(null)}
                                                        className="block px-4 py-2 text-sm text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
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
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className={`block rounded-xl px-4 py-2 text-sm font-medium transition-colors ${isActive(link.href)
                                        ? "bg-[var(--surface)] text-[var(--foreground)]"
                                        : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* CTA + Theme + Hamburger */}
                <div className="flex items-center gap-3">
                    <ThemeToggle />

                    <Link
                        href="/#registration"
                        className="hidden sm:inline-flex rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                    >
                        Register Free
                    </Link>

                    <button
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="rounded-xl p-2 text-[var(--foreground)] hover:bg-[var(--surface)] lg:hidden"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`overflow-hidden border-t border-[var(--border)] bg-[var(--background)] transition-[max-height] duration-300 lg:hidden ${mobileOpen ? "max-h-screen" : "max-h-0"
                    }`}
            >
                <ul className="mx-auto max-w-7xl divide-y divide-[var(--border)] px-6 py-4">
                    {navLinks.map((link) => {
                        if (link.children) {
                            return (
                                <li key={link.label} className="py-3">
                                    <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                        {link.label}
                                    </p>
                                    {link.children.map((child) => (
                                        <Link
                                            key={child.label}
                                            href={child.href}
                                            className="block px-2 py-2 text-sm text-[var(--foreground)] hover:text-[var(--primary)]"
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </li>
                            );
                        }

                        return (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className="block px-2 py-4 text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)]"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}

                    <li className="pt-4">
                        <Link
                            href="/#registration"
                            className="block w-full rounded-xl bg-[var(--primary)] px-4 py-3 text-center text-sm font-medium text-white"
                        >
                            Register Free
                        </Link>
                    </li>

                </ul>
            </div>
        </header>
    );
}