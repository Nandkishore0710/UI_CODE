import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

const Instagram = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

import heroImg from "@/assets/hero-necklace.jpg";
import craftImg from "@/assets/craft-hands.jpg";
import mahadevImg from "@/assets/products/mahadev.jpg";
import lionImg from "@/assets/products/lion-ip17promax.jpg";
import monogramImg from "@/assets/products/monogram-a.jpg";
import embroideryImg from "@/assets/products/embroidery-ip17promax.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const collections = [
  { name: "Deities", tag: "01", img: mahadevImg, blurb: "Mahadev, Sanwariya Seth & more — devotion, carried in silver." },
  { name: "Spirit Animals", tag: "02", img: lionImg, blurb: "The lion. The elephant. Totems shaped in 925 silver." },
  { name: "Monograms", tag: "03", img: monogramImg, blurb: "Your letter, your name — hand-set on sterling silver." },
  { name: "Embroidery", tag: "04", img: embroideryImg, blurb: "Chased patterns woven across the back of your phone." },
];

function Index() {
  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Collections />
      <Craft />
      <Ethos />
      <Testimonials />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-wide">Amrit</span>
          <span className="script text-2xl text-gold-gradient">Silver</span>
        </div>
        <nav className="hidden md:flex gap-10 text-xs uppercase tracking-[0.22em]">
          <Link to="/products" className="hover:text-accent transition-colors">Collection</Link>
          <Link to="/products" className="hover:text-accent transition-colors">Products</Link>
          <a href="#craft" className="hover:text-accent transition-colors">Craft</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </nav>
        <a href="#contact" className="text-xs uppercase tracking-[0.22em] border-b border-foreground pb-0.5 hover:border-accent hover:text-accent transition-colors">
          Enquire
        </a>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] pt-16 grain overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0 -z-10">
        <img src={heroImg} alt="" className="w-full h-full object-cover object-center opacity-90" width={1600} height={1920} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
      </motion.div>

      <motion.div style={{ y, opacity }} className="max-w-[1400px] mx-auto px-6 md:px-10 pt-24 md:pt-32 pb-32 md:pb-40">
        <div className="grid md:grid-cols-12 gap-8 md:items-end md:min-h-[70svh]">
          <div className="md:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-6"
            >
              Est. — Handcrafted in India
            </motion.p>
            <h1 className="font-display text-[13vw] md:text-[9vw] leading-[0.9] tracking-tight pb-4">
              {"Heirloom".split("").map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {c}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 1.2 }}
                className="script text-gold-gradient text-[14vw] md:text-[10vw] leading-[1.1] inline-block pr-[0.15em] pb-[0.15em]"
              >
                in silver.
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="md:col-span-4 md:pb-12 space-y-6"
          >
            <p className="text-base md:text-lg max-w-sm text-foreground/80 leading-relaxed">
              Amrit Silver is a family atelier crafting silver jewellery, idols and antiques the old way — by hand, by fire, by memory.
            </p>
            <Link to="/products" className="inline-flex items-center gap-3 group text-sm uppercase tracking-[0.28em]">
              <span className="border-b border-foreground group-hover:border-accent transition-colors pb-0.5">Explore the collection</span>
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        Scroll
      </motion.div>
    </section>
  );
}

function Marquee() {
  const words = ["Handcrafted", "•", "925 Silver", "•", "Heirloom", "•", "Made in India", "•", "Since Generations", "•"];
  const line = [...words, ...words, ...words, ...words];
  return (
    <section className="relative z-10 py-10 border-y border-border/60 bg-ivory overflow-hidden">
      <div className="flex marquee-track whitespace-nowrap gap-10">

        {[...line, ...line].map((w, i) => (
          <span key={i} className={`font-display text-4xl md:text-6xl ${w === "•" ? "text-gold" : ""}`}>{w}</span>
        ))}
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="py-28 md:py-40 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4">— The Collection</p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">
              A quiet <span className="script text-gold-gradient">catalogue</span>
              <br />of five worlds.
            </h2>
          </div>
          <p className="max-w-sm text-foreground/70 leading-relaxed">
            Every piece begins as raw sterling silver and ends in the hands of someone who will keep it for a lifetime.
          </p>
        </div>

        <div className="space-y-6">
          {collections.map((c, i) => (
            <CollectionRow key={c.name} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionRow({ c, i }: { c: (typeof collections)[number]; i: number }) {
  const flip = i % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-border/60 first:border-t-0"
    >
      <Link
        to="/products"
        className="group grid md:grid-cols-12 gap-6 items-center py-8 md:py-10"
      >
        <div className={`md:col-span-1 text-xs tracking-[0.3em] text-muted-foreground ${flip ? "md:order-3 md:text-right" : ""}`}>
          {c.tag}
        </div>
        <div className={`md:col-span-4 ${flip ? "md:order-1" : "md:order-2"} perspective-[1000px]`}>
          <motion.div
            style={{ y }}
            whileHover={{ scale: 1.05, rotateY: flip ? -5 : 5, rotateX: 5 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/60 backdrop-blur-md after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-tr after:from-white/0 after:to-white/40 after:opacity-0 group-hover:after:opacity-100 after:transition-opacity after:duration-700"
          >
            <motion.img
              src={c.img}
              alt={c.name}
              loading="lazy"
              width={1000}
              height={1200}
              className="w-full h-full object-cover mix-blend-multiply"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>
        <div className={`md:col-span-7 ${flip ? "md:order-2 md:pr-16" : "md:order-3 md:pl-16"}`}>
          <h3 className="font-display text-4xl md:text-6xl leading-none mb-4 group-hover:text-gold-gradient transition-all">
            {c.name}
          </h3>
          <p className="text-foreground/70 max-w-md mb-6">{c.blurb}</p>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em]">
            View pieces <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function Craft() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  return (
    <section id="craft" ref={ref} className="py-28 md:py-40 bg-espresso text-ivory relative overflow-hidden" style={{ backgroundColor: "oklch(0.22 0.028 55)", color: "oklch(0.985 0.008 85)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6 relative">
          <motion.div style={{ y }} className="relative aspect-[4/5] overflow-hidden">
            <img src={craftImg} alt="Silversmith at work" loading="lazy" width={1400} height={1600} className="w-full h-full object-cover" />
          </motion.div>
        </div>
        <div className="md:col-span-6">
          <p className="text-xs uppercase tracking-[0.4em] opacity-60 mb-6">— The Atelier</p>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-8">
            Struck by hand.<br />
            <span className="script" style={{ color: "oklch(0.82 0.08 78)" }}>Held for lifetimes.</span>
          </h2>
          <p className="text-lg leading-relaxed opacity-80 max-w-lg mb-10">
            In our workshop, sterling silver is drawn, hammered and chased by fourth-generation silversmiths. No mould, no shortcut — only the slow rhythm of chisel on metal.
          </p>
          <div className="grid grid-cols-3 gap-6 border-t pt-8" style={{ borderColor: "oklch(0.985 0.008 85 / 0.15)" }}>
            {[
              ["04", "Generations"],
              ["925", "Sterling silver"],
              ["100%", "Handmade"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-4xl mb-1">{n}</div>
                <div className="text-[10px] uppercase tracking-[0.28em] opacity-60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Ethos() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  return (
    <section ref={ref} id="journal" className="py-28 md:py-40 overflow-hidden">
      <motion.div style={{ x: x1 }} className="whitespace-nowrap font-display text-[18vw] leading-none text-foreground/[0.06]">
        heirloom · heirloom · heirloom
      </motion.div>
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-16 text-center">
        <p className="script text-4xl text-gold-gradient mb-8">Our promise</p>
        <p className="font-display text-3xl md:text-5xl leading-tight">
          Silver, in our hands, is not a metal.<br />
          It is a way of remembering — <em>a keepsake of the everyday sacred.</em>
        </p>
      </div>
      <motion.div style={{ x: x2 }} className="whitespace-nowrap font-display text-[18vw] leading-none text-foreground/[0.06] text-right">
        amrit · amrit · amrit
      </motion.div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { q: "The rudraksh pendant Amrit made for my father is now the piece we pass down. Nothing else in our home carries this weight.", n: "Ananya R., Jaipur" },
    { q: "I've bought silver in Milan, Bangkok, Mumbai. Nothing has the soul of what leaves this atelier.", n: "Kabir M., London" },
    { q: "They restored my grandmother's antique bowl and it looks alive again. Craft as memory-keeping.", n: "Priya S., Delhi" },
  ];
  return (
    <section className="py-28 md:py-40 bg-ivory border-y border-border/60">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-16">— Kept & carried</p>
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          {items.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15 }}
              className="space-y-6"
            >
              <p className="font-display text-2xl md:text-3xl leading-snug">"{t.q}"</p>
              <footer className="text-xs uppercase tracking-[0.28em] text-muted-foreground">— {t.n}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="py-24 md:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-6">— Enquire</p>
            <h2 className="font-display text-5xl md:text-8xl leading-[0.9]">
              Begin a<br />
              <span className="script text-gold-gradient">private commission.</span>
            </h2>
            <p className="max-w-md mt-8 text-foreground/70 leading-relaxed">
              Wedding sets, devotional idols, restored antiques — write to us and we'll design a piece that carries your family forward.
            </p>
          </div>
          <div className="md:col-span-5 space-y-5 md:pt-24">
            <a href="mailto:hello@amritsilver.in" className="flex items-center gap-3 group border-t border-border/60 pt-5">
              <Mail className="w-4 h-4 text-gold" />
              <span className="text-lg group-hover:text-accent transition-colors">hello@amritsilver.in</span>
              <ArrowUpRight className="w-4 h-4 ml-auto group-hover:rotate-45 transition-transform" />
            </a>
            <a href="tel:+919999999999" className="flex items-center gap-3 group border-t border-border/60 pt-5">
              <Phone className="w-4 h-4 text-gold" />
              <span className="text-lg group-hover:text-accent transition-colors">+91 99999 99999</span>
              <ArrowUpRight className="w-4 h-4 ml-auto group-hover:rotate-45 transition-transform" />
            </a>
            <a href="#" className="flex items-center gap-3 group border-t border-b border-border/60 py-5">
              <Instagram className="w-4 h-4 text-gold" />
              <span className="text-lg group-hover:text-accent transition-colors">@amritsilver</span>
              <ArrowUpRight className="w-4 h-4 ml-auto group-hover:rotate-45 transition-transform" />
            </a>
          </div>
        </div>

        <div className="border-t border-border/60 pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl normal-case tracking-normal text-foreground">Amrit</span>
            <span className="script text-xl text-gold-gradient normal-case tracking-normal">Silver</span>
          </div>
          <div>© {new Date().getFullYear()} Amrit Silver — Handcrafted in India</div>
        </div>
      </div>
    </footer>
  );
}
