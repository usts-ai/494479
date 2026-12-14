import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mock";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-[#0A2540]/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2">
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#40E0D0] to-[#00BFFF]">
            <span className="absolute inset-0 animate-pulse bg-white/20" />
            <svg
              viewBox="0 0 24 24"
              className="relative h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 15c2-2 4-3 9-3s7 1 9 3" />
              <path d="M5 19c1.5-1.5 3-2 7-2s5.5.5 7 2" />
              <circle cx="12" cy="8" r="2" />
            </svg>
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Water
            <span className="text-[#40E0D0] transition-colors group-hover:text-[#FFA500]">
              Locker
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative px-3 py-2 font-body text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute bottom-1 left-3 right-3 h-px origin-left scale-x-0 bg-[#40E0D0] transition-transform duration-300 hover:scale-x-100 group-hover:scale-x-100" />
              <span className="nav-underline absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-[#40E0D0] transition-transform duration-300" />
            </a>
          ))}
          <a
            href="#reserver"
            className="ml-3 inline-flex items-center rounded-full bg-[#FFA500] px-5 py-2.5 font-body text-sm font-bold text-[#0A2540] shadow-lg shadow-[#FFA500]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffb733] hover:shadow-xl"
          >
            Réserver
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-5 bg-white transition-all duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-white transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-white transition-all duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="absolute inset-x-0 top-full border-t border-white/10 bg-[#0A2540]/98 px-4 pb-8 pt-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 font-body text-lg font-semibold text-white hover:bg-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#reserver"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-[#FFA500] px-5 py-3 text-center font-body text-base font-bold text-[#0A2540]"
              >
                Réserver maintenant
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
