import React from "react";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  const socials = [
    {
      name: "Instagram",
      path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z",
    },
    {
      name: "Facebook",
      path: "M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z",
    },
    {
      name: "LinkedIn",
      path: "M6 9H3v12h3V9zm-1.5-6A1.75 1.75 0 1 0 6.25 4.75 1.75 1.75 0 0 0 4.5 3zM21 15.5V21h-3v-5.1c0-1.2-.4-2-1.5-2s-1.7.8-1.7 2V21h-3V9h3v1.4c.6-.9 1.7-1.6 3.1-1.6 2.3 0 3.1 1.5 3.1 4.7z",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0A2540] text-white">
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#40E0D0]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#00BFFF]/20 blur-3xl" />

      <div className="wave-divider absolute left-0 right-0 top-0 -translate-y-[99%]">
        <svg viewBox="0 0 1440 80" className="block w-full" preserveAspectRatio="none">
          <path
            fill="#0A2540"
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#top" className="font-display text-2xl font-extrabold tracking-tight">
              Water<span className="text-[#40E0D0]">Locker</span>
            </a>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-white/70">
              Location autonome de matériel nautique via casiers connectés sur plages, lacs et bases de loisirs.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href="#top"
                  aria-label={s.name}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#40E0D0] hover:bg-[#40E0D0]/20 hover:text-[#40E0D0]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#40E0D0]">
              Explorer
            </h4>
            <ul className="mt-4 space-y-3 font-body text-sm text-white/75">
              {["Comment ça marche", "Matériel", "Nos sites", "Tarifs"].map((item) => (
                <li key={item}>
                  <a
                    href="#etapes"
                    className="group inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-[#FFA500] transition-all duration-300 group-hover:w-4" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#40E0D0]">
              Assistance
            </h4>
            <ul className="mt-4 space-y-3 font-body text-sm text-white/75">
              {["Espace client", "FAQ", "Contact", "Partenaires"].map((item) => (
                <li key={item}>
                  <a
                    href="#avantages"
                    className="group inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-[#FFA500] transition-all duration-300 group-hover:w-4" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#40E0D0]">
              Restez informé
            </h4>
            <p className="mt-4 font-body text-sm text-white/70">
              Nouveaux sites, offres saisonnières et conseils nautiques.
            </p>
            <div className="mt-4 flex overflow-hidden rounded-full border border-white/15 bg-white/5 p-1">
              <input
                type="email"
                readOnly
                placeholder="Votre e-mail"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 font-body text-sm text-white outline-none placeholder:text-white/40"
              />
              <button
                type="button"
                className="shrink-0 rounded-full bg-[#FFA500] px-4 py-2 font-body text-sm font-bold text-[#0A2540] transition-colors hover:bg-[#ffb733]"
              >
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-body text-xs text-white/50">
            © {new Date().getFullYear()} WaterLocker — Tous droits réservés
          </p>
          <div className="flex flex-wrap gap-4 font-body text-xs text-white/50">
            <a href="#top" className="transition-colors hover:text-[#40E0D0]">
              Mentions légales
            </a>
            <a href="#top" className="transition-colors hover:text-[#40E0D0]">
              Confidentialité
            </a>
            <a href="#top" className="transition-colors hover:text-[#40E0D0]">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
