import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  Variants,
} from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { equipment, steps, sites, features } from "../data/mock";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const SectionReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = "", id }) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
};

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const [activeEquip, setActiveEquip] = React.useState(0);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#F7FBFD] text-[#0A2540]">
      <Header />

      <div ref={heroRef} className="relative h-[100svh] min-h-[620px] w-full overflow-hidden">
        <motion.div style={{ y: yImg, scale: scaleHero }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80"
            alt="Plage turquoise au soleil"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/55 via-[#0A2540]/35 to-[#0A2540]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(64,224,208,0.25),transparent_50%)]" />
        </motion.div>

        <motion.div
          style={{ opacity: opacityHero }}
          className="relative z-10 flex h-full flex-col justify-end px-4 pb-20 pt-28 sm:px-6 sm:pb-24 lg:px-8"
        >
          <div className="mx-auto w-full max-w-7xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.28em] text-[#40E0D0] sm:text-sm"
            >
              Location nautique autonome
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Water
              <span className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent">
                Locker
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Réservez, déverrouillez, glissez. Matériel nautique accessible 24h/24 via casiers connectés sur vos plages préférées.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#reserver"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FFA500] px-7 py-3.5 font-body text-base font-bold text-[#0A2540] shadow-xl shadow-[#FFA500]/35 transition-all duration-300 hover:-translate-y-1 hover:bg-[#ffb733]"
              >
                Réserver mon matériel
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#etapes"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 py-3.5 font-body text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/20"
              >
                Voir le parcours
              </a>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
            <motion.span
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-[#40E0D0]"
            />
          </div>
        </motion.div>
      </div>

      <SectionReveal id="etapes" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <motion.div variants={fadeUp} custom={0} className="max-w-2xl">
          <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-[#00BFFF]">
            Parcours fluide
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Quatre gestes. Zéro file d&apos;attente.
          </h2>
          <p className="mt-4 font-body text-base text-[#0A2540]/70 sm:text-lg">
            Du paiement au déverrouillage du casier, tout est pensé pour une expérience autonome, rapide et sécurisée.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeUp}
              custom={i + 1}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-[#00BFFF]/15 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,45,98,0.35)] transition-shadow hover:shadow-[0_30px_60px_-28px_rgba(0,191,255,0.45)]"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#40E0D0]/20 to-[#00BFFF]/10 transition-transform duration-500 group-hover:scale-150" />
              <span className="relative font-display text-4xl font-extrabold text-[#40E0D0]/90">
                {step.num}
              </span>
              <h3 className="relative mt-4 font-display text-xl font-bold leading-snug">
                {step.title}
              </h3>
              <p className="relative mt-3 font-body text-sm leading-relaxed text-[#0A2540]/65">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          custom={5}
          className="mt-12 flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#0A2540] via-[#0d3a5c] to-[#00BFFF] p-6 text-white sm:flex-row sm:p-8"
        >
          <div className="flex items-center gap-5">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
              <motion.div
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-14 w-14 flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#40E0D0] bg-[#0A2540]"
              >
                <span className="font-display text-[10px] font-bold tracking-widest text-[#40E0D0]">
                  QR
                </span>
                <span className="mt-0.5 font-body text-[9px] text-white/70">CODE</span>
              </motion.div>
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#FFA500]"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">
                Code unique &amp; expirable
              </p>
              <p className="mt-1 font-body text-sm text-white/75">
                Déverrouillez votre casier en un scan — sécurisé, traçable, sans contact.
              </p>
            </div>
          </div>
          <a
            href="#reserver"
            className="inline-flex shrink-0 items-center rounded-full bg-white px-6 py-3 font-body text-sm font-bold text-[#0A2540] transition-transform hover:-translate-y-0.5"
          >
            Obtenir mon accès
          </a>
        </motion.div>
      </SectionReveal>

      <SectionReveal id="materiel" className="bg-[#0A2540] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-[#40E0D0]">
                Catalogue
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
                Le matériel qu&apos;il vous faut, quand vous voulez.
              </h2>
            </div>
            <p className="max-w-sm font-body text-sm text-white/65 sm:text-base">
              Disponibilités synchronisées en temps réel entre le site marchand, les bornes tactiles et les casiers.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item, i) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                custom={i * 0.15 + 0.2}
                onMouseEnter={() => setActiveEquip(i)}
                className="group relative overflow-hidden rounded-[1.75rem]"
              >
                <div className="aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/40 to-transparent" />
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-[#40E0D0] px-3 py-1 font-body text-xs font-bold text-[#0A2540]">
                    {item.tag}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{item.name}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="font-body text-sm text-white/75">
                      dès <span className="text-lg font-bold text-[#FFA500]">{item.price}</span> / {item.duration}
                    </p>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                        activeEquip === i
                          ? "bg-[#FFA500] text-[#0A2540]"
                          : "bg-white/15 text-white group-hover:bg-[#FFA500] group-hover:text-[#0A2540]"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal id="sites" className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(64,224,208,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="max-w-2xl">
            <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-[#00BFFF]">
              Nos destinations
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Des casiers au bord de l&apos;eau.
            </h2>
            <p className="mt-4 font-body text-base text-[#0A2540]/70">
              Plages, lacs et bases de loisirs équipés de bornes tactiles et de serrures connectées.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {sites.map((site, i) => (
              <motion.div
                key={site.id}
                variants={fadeUp}
                custom={i + 1}
                whileHover={{ y: -10 }}
                className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_25px_60px_-35px_rgba(10,37,64,0.5)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={site.image}
                    alt={site.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 rounded-full bg-[#0A2540]/80 px-3 py-1 font-body text-xs font-semibold text-white backdrop-blur">
                    {site.lockers} casiers
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-[#00BFFF]">
                    {site.city}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">{site.name}</h3>
                  <a
                    href="#reserver"
                    className="mt-4 inline-flex items-center gap-2 font-body text-sm font-bold text-[#0A2540] transition-colors hover:text-[#00BFFF]"
                  >
                    Voir les disponibilités
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal id="avantages" className="bg-[#DEB887]/25 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="mx-auto max-w-2xl text-center">
            <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-[#0A2540]/60">
              Pourquoi WaterLocker
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Une plateforme complète, du clic au casier.
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                custom={i + 1}
                className="flex gap-4 rounded-3xl border border-white/60 bg-white/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#40E0D0]/50 hover:bg-white hover:shadow-xl hover:shadow-[#00BFFF]/10"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF]">
                  <span className="font-display text-lg font-extrabold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold sm:text-xl">{f.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#0A2540]/65">
                    {f.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>

      <section id="reserver" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1920&q=80"
            alt="Vue aérienne d'une côte"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0A2540]/75" />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Prêt à prendre le large ?
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-body text-base text-white/80">
              Sélectionnez votre site, votre matériel et votre créneau. Paiement sécurisé, caution gérée automatiquement, accès immédiat.
            </p>

            <div className="mx-auto mt-10 max-w-md space-y-3 rounded-[1.75rem] border border-white/20 bg-white/10 p-5 backdrop-blur-md sm:p-6">
              <select
                defaultValue=""
                className="w-full appearance-none rounded-2xl border-0 bg-white px-4 py-3.5 font-body text-sm text-[#0A2540] outline-none"
              >
                <option value="" disabled>
                  Choisir un site
                </option>
                {sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.city}
                  </option>
                ))}
              </select>
              <select
                defaultValue=""
                className="w-full appearance-none rounded-2xl border-0 bg-white px-4 py-3.5 font-body text-sm text-[#0A2540] outline-none"
              >
                <option value="" disabled>
                  Choisir un matériel
                </option>
                {equipment.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name} — dès {e.price}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="w-full rounded-2xl bg-[#FFA500] py-3.5 font-body text-base font-bold text-[#0A2540] transition-all hover:-translate-y-0.5 hover:bg-[#ffb733] hover:shadow-lg hover:shadow-[#FFA500]/40"
              >
                Continuer la réservation
              </button>
              <p className="font-body text-[11px] text-white/55">
                Démo visuelle — aucun paiement réel n&apos;est effectué.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
