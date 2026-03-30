import { Dialog, DialogContent } from "@/components/ui/dialog";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSubmitResponse } from "./hooks/useQueries";

const LOVE_REASONS = [
  { emoji: "❤️", text: "Your understanding and patience" },
  { emoji: "💋", text: "The way you see the best in me" },
  { emoji: "💘", text: "How you make my days better" },
  { emoji: "✨", text: "Your big heart and forgiveness" },
  { emoji: "✨", text: "The way you love me" },
  { emoji: "😘", text: "Your strength in tough times" },
  { emoji: "🌹", text: "How you changed my life" },
  { emoji: "😍", text: "The beautiful person you are" },
];

const TIMELINE_ITEMS = [
  {
    date: "Sept 17, 2024",
    title: "Hamari Shuruat 💫",
    desc: "The day everything changed — the day you walked into my life and made it beautiful.",
  },
  {
    date: "Every Day Since",
    title: "Your Understanding & Patience ❤️",
    desc: "Every single day you showed me what it means to be truly seen and accepted.",
  },
  {
    date: "Always",
    title: "You See the Best in Me 💋",
    desc: "Even when I couldn't see it myself, you believed in me.",
  },
  {
    date: "Forever",
    title: "Making My Days Better 💘",
    desc: "No matter how hard the day, knowing you're there makes everything okay.",
  },
  {
    date: "Today & Always",
    title: "Hamara Saath ✨",
    desc: "Hum ek dusre ke bina reh nahi sakte — yeh hi toh pyaar hai babe.",
  },
];

const HEART_POSITIONS = [
  { id: "hp-a", left: "0%", bottom: "10%", opacity: 0.5, delay: "0s" },
  { id: "hp-b", left: "8.5%", bottom: "17%", opacity: 0.65, delay: "0.4s" },
  { id: "hp-c", left: "17%", bottom: "24%", opacity: 0.8, delay: "0.8s" },
  { id: "hp-d", left: "25.5%", bottom: "31%", opacity: 0.95, delay: "1.2s" },
  { id: "hp-e", left: "34%", bottom: "38%", opacity: 0.5, delay: "1.6s" },
  { id: "hp-f", left: "42.5%", bottom: "45%", opacity: 0.65, delay: "2s" },
  { id: "hp-g", left: "51%", bottom: "52%", opacity: 0.8, delay: "2.4s" },
  { id: "hp-h", left: "59.5%", bottom: "10%", opacity: 0.35, delay: "2.8s" },
  { id: "hp-i", left: "68%", bottom: "17%", opacity: 0.5, delay: "3.2s" },
  { id: "hp-j", left: "76.5%", bottom: "24%", opacity: 0.65, delay: "3.6s" },
  { id: "hp-k", left: "85%", bottom: "31%", opacity: 0.8, delay: "4s" },
  { id: "hp-l", left: "93.5%", bottom: "38%", opacity: 0.95, delay: "4.4s" },
];

const CONFETTI_ITEMS = [
  {
    id: "cf-01",
    left: "5%",
    top: "10%",
    delay: "0s",
    dur: "1s",
    size: "1rem",
    emoji: "❤️",
  },
  {
    id: "cf-02",
    left: "15%",
    top: "20%",
    delay: "0.1s",
    dur: "1.3s",
    size: "1.5rem",
    emoji: "💕",
  },
  {
    id: "cf-03",
    left: "25%",
    top: "15%",
    delay: "0.2s",
    dur: "1.1s",
    size: "1.2rem",
    emoji: "💝",
  },
  {
    id: "cf-04",
    left: "35%",
    top: "10%",
    delay: "0.3s",
    dur: "1.4s",
    size: "1.8rem",
    emoji: "💖",
  },
  {
    id: "cf-05",
    left: "45%",
    top: "20%",
    delay: "0.0s",
    dur: "1s",
    size: "1rem",
    emoji: "🌹",
  },
  {
    id: "cf-06",
    left: "55%",
    top: "12%",
    delay: "0.4s",
    dur: "1.2s",
    size: "1.3rem",
    emoji: "❤️",
  },
  {
    id: "cf-07",
    left: "65%",
    top: "18%",
    delay: "0.15s",
    dur: "1.5s",
    size: "1.6rem",
    emoji: "💕",
  },
  {
    id: "cf-08",
    left: "75%",
    top: "10%",
    delay: "0.5s",
    dur: "1.1s",
    size: "1rem",
    emoji: "💝",
  },
  {
    id: "cf-09",
    left: "85%",
    top: "22%",
    delay: "0.25s",
    dur: "1.3s",
    size: "1.4rem",
    emoji: "💖",
  },
  {
    id: "cf-10",
    left: "10%",
    top: "35%",
    delay: "0.35s",
    dur: "1s",
    size: "1.7rem",
    emoji: "🌹",
  },
  {
    id: "cf-11",
    left: "30%",
    top: "40%",
    delay: "0.6s",
    dur: "1.2s",
    size: "1.1rem",
    emoji: "❤️",
  },
  {
    id: "cf-12",
    left: "50%",
    top: "30%",
    delay: "0.05s",
    dur: "1.4s",
    size: "1.9rem",
    emoji: "💕",
  },
  {
    id: "cf-13",
    left: "70%",
    top: "38%",
    delay: "0.45s",
    dur: "1s",
    size: "1rem",
    emoji: "💝",
  },
  {
    id: "cf-14",
    left: "90%",
    top: "15%",
    delay: "0.2s",
    dur: "1.3s",
    size: "1.5rem",
    emoji: "💖",
  },
  {
    id: "cf-15",
    left: "20%",
    top: "45%",
    delay: "0.7s",
    dur: "1.1s",
    size: "1.2rem",
    emoji: "🌹",
  },
  {
    id: "cf-16",
    left: "40%",
    top: "48%",
    delay: "0.0s",
    dur: "1.5s",
    size: "1.8rem",
    emoji: "❤️",
  },
  {
    id: "cf-17",
    left: "60%",
    top: "42%",
    delay: "0.3s",
    dur: "1s",
    size: "1rem",
    emoji: "💕",
  },
  {
    id: "cf-18",
    left: "80%",
    top: "35%",
    delay: "0.55s",
    dur: "1.2s",
    size: "1.4rem",
    emoji: "💝",
  },
  {
    id: "cf-19",
    left: "95%",
    top: "28%",
    delay: "0.1s",
    dur: "1.4s",
    size: "1.6rem",
    emoji: "💖",
  },
  {
    id: "cf-20",
    left: "3%",
    top: "48%",
    delay: "0.65s",
    dur: "1.1s",
    size: "1.3rem",
    emoji: "🌹",
  },
];

function FloatingHeart({ style }: { style: React.CSSProperties }) {
  return (
    <span
      className="absolute text-2xl pointer-events-none select-none"
      style={{ animation: "floatUp 5s ease-in-out infinite", ...style }}
    >
      ❤️
    </span>
  );
}

function ConfettiHearts({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {CONFETTI_ITEMS.map((item) => (
        <span
          key={item.id}
          className="absolute"
          style={{
            left: item.left,
            top: item.top,
            animation: `heartPop ${item.dur} ease-out forwards`,
            animationDelay: item.delay,
            fontSize: item.size,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const submitResponse = useSubmitResponse();

  useEffect(() => {
    if (confetti) {
      const timer = setTimeout(() => setConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [confetti]);

  const handleYes = async () => {
    try {
      await submitResponse.mutateAsync(true);
    } catch {
      // ignore backend errors, still show modal
    }
    setModalOpen(true);
    setConfetti(true);
  };

  const navLinks = [
    { label: "Our Story", href: "#story" },
    { label: "Meri Feelings", href: "#feelings" },
    { label: "Reasons", href: "#reasons" },
    { label: "Hamara Safar", href: "#safar" },
    { label: "Songs", href: "#songs" },
  ];

  return (
    <div className="min-h-screen font-body">
      {/* ── HEADER ── */}
      <header
        className="sticky top-0 z-40 section-blush shadow-sm"
        data-ocid="nav.section"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a
            href="#story"
            className="font-script text-3xl text-rose-deep"
            data-ocid="nav.link"
          >
            My Motu
          </a>
          <nav className="hidden md:flex gap-6 items-center">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-semibold text-foreground/80 hover:text-rose-deep transition-colors"
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-blush-mid transition-colors"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            <span className="text-xl">{mobileMenuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden section-blush border-t border-border"
            >
              <nav className="flex flex-col px-4 py-2 gap-1">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="py-2 text-sm font-semibold text-foreground/80 hover:text-rose-deep transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                    data-ocid="nav.link"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="story"
        className="section-blush relative overflow-hidden min-h-[90vh] flex items-center"
      >
        {HEART_POSITIONS.map((pos) => (
          <FloatingHeart
            key={pos.id}
            style={{
              left: pos.left,
              bottom: pos.bottom,
              opacity: pos.opacity,
              animationDelay: pos.delay,
            }}
          />
        ))}
        <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="font-script text-xl text-rose-deep">
              A note just for you… 🌸
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
              My Motu, my love,
              <span className="block font-script text-rose-accent text-5xl md:text-6xl mt-2">
                listen to me… ❤️
              </span>
            </h1>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-lg">
              Yeh sab tere liye hai. Jo miscommunication hui hai apne bich me
              babe, usme meri galti thi, teri nahi. Ab aisa kabhi nahi hoga
              merse — merko sirf tera saath chaiye.
            </p>
            <p className="font-display italic text-rose-deep text-lg">
              Reason hote hai chodne ke, par kisi ko choose karna tere haath me
              hai Babyyyy ❤️
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleYes}
              className="btn-glow inline-block px-8 py-4 rounded-full text-lg font-bold text-primary-foreground"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.1 10), oklch(0.55 0.12 10))",
                border: "2px solid oklch(0.5 0.1 10)",
              }}
              data-ocid="hero.primary_button"
            >
              Firse mujhe ek mokaa dehh babe 💝
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <img
                src="/assets/generated/hero-romantic.dim_600x700.png"
                alt="Romantic couple illustration"
                className="w-full max-w-md rounded-3xl shadow-2xl object-cover"
                style={{
                  filter: "drop-shadow(0 8px 32px oklch(0.65 0.1 10 / 0.3))",
                }}
              />
              <span className="absolute -top-4 -right-4 text-4xl animate-float-heart">
                💕
              </span>
              <span
                className="absolute top-1/3 -left-6 text-3xl animate-float-heart"
                style={{ animationDelay: "1s" }}
              >
                🌹
              </span>
              <span
                className="absolute -bottom-4 right-8 text-3xl animate-float-heart"
                style={{ animationDelay: "2s" }}
              >
                💖
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MERI FEELINGS ── */}
      <section
        id="feelings"
        className="section-cream py-20 relative overflow-hidden"
      >
        <span className="absolute top-6 left-6 text-3xl animate-sparkle opacity-50">
          ✨
        </span>
        <span
          className="absolute top-6 right-6 text-3xl animate-sparkle opacity-50"
          style={{ animationDelay: "1s" }}
        >
          ✨
        </span>
        <span
          className="absolute bottom-6 left-6 text-3xl animate-sparkle opacity-50"
          style={{ animationDelay: "1.5s" }}
        >
          🌸
        </span>
        <span
          className="absolute bottom-6 right-6 text-3xl animate-sparkle opacity-50"
          style={{ animationDelay: "0.5s" }}
        >
          🌸
        </span>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Meri Feelings 💌
          </h2>
          <p className="font-script text-rose-deep text-xl mb-8">
            ...jo main kabhi kehna chahta tha
          </p>
          <div
            className="rounded-3xl p-8 md:p-12 text-left space-y-5 shadow-lg"
            style={{ background: "oklch(0.97 0.01 30 / 0.8)" }}
          >
            <p className="font-display text-xl font-bold text-foreground">
              Me tujse itna kyu pyaar karta hun?
            </p>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Kyuki babe tu hamesha meri hai. Kuch bhi ho jaaye tu mere paas
              aayegi aur me tere paas.
            </p>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Hum ek dusre ke bina reh nahi sakte — yeh hi toh pyaar hai babe.
            </p>
            <p className="font-display italic text-rose-deep text-xl">
              Aur kabhi change mat hona, mujhe tu aisi hi chaiye ❤️
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── HAMARA SAFAR ── */}
      <section
        id="safar"
        className="section-cream py-20 relative overflow-hidden border-t border-border"
      >
        <span className="absolute top-4 left-4 text-5xl opacity-10 select-none">
          🌸
        </span>
        <span className="absolute top-4 right-4 text-5xl opacity-10 select-none">
          🌸
        </span>
        <span className="absolute bottom-4 left-4 text-5xl opacity-10 select-none">
          🌺
        </span>
        <span className="absolute bottom-4 right-4 text-5xl opacity-10 select-none">
          🌺
        </span>
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Hamara Safar ❤️
            </h2>
            <p className="font-script text-rose-deep text-xl">
              September 17, 2024 se...
            </p>
          </motion.div>
          <div className="relative">
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5"
              style={{ background: "oklch(0.78 0.07 10)" }}
            />
            <div className="space-y-12">
              {TIMELINE_ITEMS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    i % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  } gap-0 md:gap-4`}
                  data-ocid={`safar.item.${i + 1}`}
                >
                  <div
                    className={`w-5/12 ${
                      i % 2 === 0
                        ? "text-right pr-6 md:pr-10"
                        : "text-left pl-6 md:pl-10"
                    }`}
                  >
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                      {item.date}
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-2/12 flex justify-center">
                    <span
                      className="text-2xl z-10 relative"
                      style={{
                        filter:
                          "drop-shadow(0 2px 6px oklch(0.65 0.1 10 / 0.4))",
                      }}
                    >
                      ❤️
                    </span>
                  </div>
                  <div className="w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REASONS ── */}
      <section id="reasons" className="section-blush py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Me tujse itna kyu
            </h2>
            <p className="font-script text-rose-deep text-2xl">
              pyaar karta hun? 💘
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LOVE_REASONS.map((r, i) => (
              <motion.div
                key={r.text}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="rounded-2xl p-6 text-center shadow-md"
                style={{ background: "oklch(0.97 0.01 30 / 0.85)" }}
                data-ocid={`reasons.item.${i + 1}`}
              >
                <div className="text-4xl mb-3">{r.emoji}</div>
                <p className="text-sm font-semibold text-foreground/85 leading-snug">
                  {r.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SONGS ── */}
      <section
        id="songs"
        className="section-cream py-20 border-t border-border"
      >
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Our Song 🎶
            </h2>
            <p className="font-script text-rose-deep text-xl mb-8">
              Yehh song aapke liye cutie 🎶
            </p>
            <div
              className="rounded-3xl p-8 shadow-xl text-center"
              style={{ background: "oklch(0.97 0.01 30 / 0.9)" }}
            >
              <div className="text-6xl mb-4 animate-pulse">🎵</div>
              <p className="font-display text-xl font-bold text-foreground mb-2">
                A song, just for you...
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Har pal, har lamhe mein — yeh dhun sirf tere liye hai. Close
                your eyes and feel it, babe. ❤️
              </p>
              <div
                className="rounded-2xl overflow-hidden shadow-lg"
                style={{ aspectRatio: "16/9" }}
              >
                <iframe
                  src="https://www.youtube.com/embed/qVHaXD7zHDQ"
                  title="Song for My Motu"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <p className="font-script text-rose-deep text-lg mt-4">
                Yeh gaana sunte waqt mujhe yaad karna 💕
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="section-blush py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto px-4 text-center"
        >
          <p className="font-script text-rose-deep text-xl mb-2">
            Jo miscommunication hui...
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Usme meri galti thi, teri nahi.
          </h2>
          <p className="text-muted-foreground text-lg mb-2">
            Tune jo bola uspe maine yes bola hai,
          </p>
          <p className="font-display italic text-rose-deep text-xl mb-10">
            ab tu bhi mujhe ek yes bolke purani baate chhod de... 💕
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleYes}
            className="btn-glow inline-block px-10 py-5 rounded-full text-xl font-bold text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.65 0.1 10), oklch(0.52 0.12 10))",
              border: "2px solid oklch(0.48 0.1 10)",
            }}
            disabled={submitResponse.isPending}
            data-ocid="cta.primary_button"
          >
            {submitResponse.isPending
              ? "Ek second..."
              : "Firse mujhe ek mokaa dehh babe 💝"}
          </motion.button>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="section-blush border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-script text-2xl text-rose-deep">My Motu</span>
            <nav className="flex gap-5 flex-wrap justify-center">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-xs font-semibold text-muted-foreground hover:text-rose-deep transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex gap-2 text-2xl">
              <span>❤️</span>
              <span>💕</span>
              <span>💖</span>
            </div>
          </div>
          <div className="text-center mt-6 space-y-1">
            <p className="text-xs text-muted-foreground">
              Made with ❤️ for My Motu
            </p>
            <p className="text-xs text-muted-foreground/60">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-rose-deep transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <ConfettiHearts active={confetti} />

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-md text-center rounded-3xl border-0 shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.96 0.03 15), oklch(0.92 0.055 15))",
          }}
          data-ocid="yes.dialog"
        >
          <div className="py-4 space-y-4">
            <div className="text-6xl animate-bounce">💝</div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Tumne mujhe khushi de di...
            </h2>
            <p className="font-script text-rose-deep text-xl">
              ...aur mera dil bhar aaya ❤️
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Shukria babe. Wada karta hun — ab koi miscommunication nahi, sirf
              hum dono. Hamesha. Forever. 💕
            </p>
            <p className="font-display italic text-rose-deep text-lg">
              I love you, My Motu ❤️
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setModalOpen(false)}
              className="mt-4 px-8 py-3 rounded-full text-white font-bold text-sm"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.1 10), oklch(0.55 0.12 10))",
              }}
              data-ocid="yes.close_button"
            >
              ❤️ Hamesha tere saath
            </motion.button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
