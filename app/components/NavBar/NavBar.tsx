"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Stack" },
  { id: "experience", label: "Experience" },
] as const;

const SECTION_IDS = [...NAV_ITEMS.map((item) => item.id), "contact"] as const;

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        });

        if (visibleIds.size > 0) {
          const current = SECTION_IDS.find((id) => visibleIds.has(id));
          if (current) setActiveSection(current);
        } else {
          const firstSection = elements[0];
          if (firstSection && firstSection.getBoundingClientRect().top > window.innerHeight * 0.25) {
            setActiveSection("");
          }
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header ref={navRef} className="w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
      <nav aria-label="Primary" className="container-md py-4">
        <div className="flex justify-between items-center">
          <Link href="/" onClick={closeMenu} className="rounded-md">
            <span className="text-2xl font-display font-bold text-black">
              Manushi <span className="text-accent-primary">Oza</span>
            </span>
          </Link>

          <div className="md:hidden">
            <button
              type="button"
              onClick={toggleMenu}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-black hover:bg-gray-100 transition-colors"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>

          <ul className="hidden md:flex items-center space-x-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-3 py-2 rounded-md transition-colors duration-200 font-medium ${
                      isActive
                        ? "text-accent-primary font-semibold"
                        : "text-gray-700 hover:text-accent-primary"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-3 right-3 -bottom-1 h-0.5 rounded-full bg-accent-primary transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="#contact"
                aria-current={activeSection === "contact" ? "location" : undefined}
                className={`ml-4 inline-flex items-center px-5 py-2.5 bg-accent-primary text-white rounded-lg font-display font-semibold hover:bg-accent-secondary hover:text-white transition-all duration-200 ${
                  activeSection === "contact"
                    ? "ring-2 ring-accent-primary ring-offset-2"
                    : ""
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`md:hidden mt-4 pt-3 border-t border-gray-200 space-y-1.5 ${isOpen ? "flex flex-col" : "hidden"}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                aria-current={isActive ? "location" : undefined}
                className={`block px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? "text-accent-primary font-semibold bg-accent-primary/10"
                    : "text-gray-700 hover:text-accent-primary hover:bg-gray-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="#contact"
            onClick={closeMenu}
            aria-current={activeSection === "contact" ? "location" : undefined}
            className={`mt-2 block text-center px-3 py-2.5 bg-accent-primary text-white rounded-lg font-display font-semibold hover:bg-accent-secondary hover:text-white transition-colors ${
              activeSection === "contact" ? "ring-2 ring-accent-primary ring-offset-2" : ""
            }`}
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
