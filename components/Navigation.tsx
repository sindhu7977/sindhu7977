"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="text-2xl font-bold lowercase">
            creator outrank
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-base font-medium transition-colors hover:text-[var(--lime)]"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-base font-medium transition-colors hover:text-[var(--lime)]"
            >
              Pricing
            </Link>
            <Link
              href="/demo"
              className="text-base font-medium transition-colors hover:text-[var(--lime)]"
            >
              Demo
            </Link>
            <Button
              className="rounded-full px-6 font-semibold"
              style={{
                backgroundColor: "var(--lime)",
                color: "var(--black)",
              }}
            >
              Try It Free
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="#features"
              className="block py-2 text-base font-medium transition-colors hover:text-[var(--lime)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="block py-2 text-base font-medium transition-colors hover:text-[var(--lime)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/demo"
              className="block py-2 text-base font-medium transition-colors hover:text-[var(--lime)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Demo
            </Link>
            <Button
              className="w-full rounded-full"
              style={{
                backgroundColor: "var(--lime)",
                color: "var(--black)",
              }}
            >
              Try It Free
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
