import { useEffect, useRef, useState } from "react";
import {
  useMotionValue,
  animate,
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const projects = [
  {
    number: "01",
    name: "Rumah Teduh",
    type: "Renovasi menyeluruh · 240 m²",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    alt: "Ruang keluarga hangat dengan material kayu dan jendela besar",
  },
  {
    number: "02",
    name: "Ruang Pulang",
    type: "Interior hunian · 165 m²",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    alt: "Interior rumah kontemporer bernuansa natural",
  },
  {
    number: "03",
    name: "Rumah Rona",
    type: "Perluasan & fasad · 310 m²",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    alt: "Rumah modern dengan desain fasad yang bersih",
  },
  {
    number: "04",
    name: "Teras Senja",
    type: "Renovasi ruang keluarga · 190 m²",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    alt: "Ruang keluarga modern dengan material natural",
  },
  {
    number: "05",
    name: "Rumah Akar",
    type: "Konstruksi hunian · 275 m²",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    alt: "Rumah kontemporer dengan taman dan fasad terang",
  },
  {
    number: "06",
    name: "Ruang Teduh",
    type: "Desain interior · 145 m²",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    alt: "Interior hunian minimalis dengan pencahayaan hangat",
  },
];

const testimonials = [
  {
    quote:
      "Prosesnya terasa tenang karena kami selalu tahu apa yang sedang dikerjakan. Hasil akhirnya lebih baik dari yang kami bayangkan.",
    name: "Keluarga Pratama",
    detail: "Renovasi rumah · Jakarta",
  },
  {
    quote:
      "Tim ARKA membantu menerjemahkan ide kami menjadi ruang yang nyaman, dengan komunikasi yang jelas di setiap tahap.",
    name: "Nadia & Arif",
    detail: "Desain interior · Tangerang",
  },
  {
    quote:
      "Pengerjaannya rapi dan perhatian pada detail terasa sampai ke hasil akhirnya. Rumah kami terasa seperti rumah lagi.",
    name: "Keluarga Wijaya",
    detail: "Renovasi hunian · Jakarta",
  },
];

const services = [
  {
    number: "01",
    title: "Renovasi rumah",
    text: "Pembaruan ruang dari satu sudut hingga seluruh rumah, dirancang agar terasa tepat untuk hidup sehari-hari.",
  },
  {
    number: "02",
    title: "Desain interior",
    text: "Perencanaan ruang, pemilihan material, dan detail yang menyatukan fungsi dengan karakter pemilik.",
  },
  {
    number: "03",
    title: "Konstruksi & bangun",
    text: "Pekerjaan struktur dan pembangunan dengan koordinasi lapangan yang rapi dan transparan.",
  },
  {
    number: "04",
    title: "Kemitraan proyek",
    text: "Kolaborasi kerja yang andal untuk kontraktor, desainer, dan pemasok material bangunan.",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className="ml-2 align-[-1px] text-[17px]">
      {diagonal ? "↗" : "→"}
    </span>
  );
}

function SectionTag({
  number,
  children,
  light = false,
}: {
  number: string;
  children: string;
  light?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[12px] font-semibold tracking-[.2em] max-[650px]:text-[10px] ${light ? "text-white/80" : "text-[#77766d]"}`}
    >
      <span className={light ? "text-[#c5c5b5]" : "text-[#a2a18f]"}>
        {number}
      </span>
      <span>{children}</span>
    </div>
  );
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("id-ID"),
  );
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, value, {
      duration: prefersReducedMotion ? 0 : 2,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [count, isInView, prefersReducedMotion, value]);

  return <motion.span ref={ref}>{roundedCount}</motion.span>;
}


type Project = (typeof projects)[number];

const photoVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const layoutClass = index === 1
    ? "mt-[93px] max-[650px]:mt-0"
    : index === 2
      ? "col-start-1 -mt-[13px] w-[74%] max-[650px]:col-auto max-[650px]:mt-0 max-[650px]:w-full"
      : "";
  const ratioClass = index === 1
    ? "aspect-[.98/1] max-[650px]:aspect-[1.12/1]"
    : index === 2
      ? "aspect-[1.05/1] max-[650px]:aspect-[1.12/1]"
      : "aspect-[1.16/1]";

  return (
    <motion.button
      type="button"
      className={`group block w-full cursor-pointer border-0 bg-transparent p-0 text-left transition-transform ${layoutClass}`}
      onClick={onOpen}
      variants={photoVariants}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.99 }}
      layout
    >
      <motion.div ref={photoRef} className={`relative aspect-[1.15/1] overflow-hidden bg-[#ddd9d0] ${ratioClass}`}>
        <motion.img
          layoutId={`project-photo-${project.number}`}
          className="absolute -inset-y-[8%] left-0 h-[116%] w-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
          style={{ y: imageY }}
          src={project.image}
          alt={project.alt}
          loading="lazy"
        />
        <span className="absolute bottom-[14px] right-[14px] grid h-9 w-9 place-items-center rounded-full bg-paper"><Arrow diagonal /></span>
      </motion.div>
      <span className="mt-4 grid grid-cols-[42px_1fr] max-[650px]:mt-3">
        <span className="pt-1 text-[10px] text-[#89877c]">{project.number} —</span>
        <span><strong className="block font-display text-lg font-medium leading-tight">{project.name}</strong><small className="mt-[5px] block text-[10px] text-[#77756c]">{project.type}</small></span>
      </span>
    </motion.button>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { scrollYProgress, scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 110]);
  const whatsapp =
    "https://wa.me/?text=Halo%20ARKA%2C%20saya%20ingin%20berdiskusi%20tentang%20proyek%20renovasi.";
  const closeMenu = () => setMenuOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-paper text-ink">
        <motion.div
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-[#85876b]"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
        <header className="sticky top-0 z-20 flex h-[82px] items-center justify-between border-b border-ink/10 bg-paper/95 px-[6.1%] backdrop-blur-sm max-[650px]:h-[70px] max-[900px]:px-[5%]">
          <a
            className="flex items-center gap-2.5 text-ink"
            href="#home"
            aria-label="ARKA Renovation, beranda"
            onClick={closeMenu}
          >
            <span className="w-[34px] font-display text-[35px] font-semibold leading-[.9] tracking-[-5px]">
              A<span className="text-[#99987c]">·</span>
            </span>
            <span className="font-brand text-[15px] font-extrabold leading-[.9] tracking-[.13em]">
              ARKA{" "}
              <small className="mt-1.5 block font-sans text-[9px] font-medium tracking-[.28em]">
                RENOVATION
              </small>
            </span>
          </a>
          <button
            className="hidden h-[38px] w-[38px] flex-col justify-center gap-1.5 border-0 bg-transparent p-2 max-[650px]:flex"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="h-px w-[22px] bg-ink" />
            <span className="h-px w-[22px] bg-ink" />
          </button>
          <nav
            className="flex items-center gap-[37px] text-[13px] text-[#47453f] max-[900px]:gap-[22px] max-[650px]:hidden"
            aria-label="Navigasi utama"
          >
            <a
              className="transition-colors hover:text-[#898b6f]"
              href="#tentang"
              onClick={closeMenu}
            >
              Tentang
            </a>
            <a
              className="transition-colors hover:text-[#898b6f]"
              href="#layanan"
              onClick={closeMenu}
            >
              Layanan
            </a>
            <a
              className="transition-colors hover:text-[#898b6f]"
              href="#proyek"
              onClick={closeMenu}
            >
              Proyek
            </a>
            <a
              className="transition-colors hover:text-[#898b6f]"
              href="#kontak"
              onClick={closeMenu}
            >
              Kontak
            </a>
            <motion.a
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-medium tracking-[0.02em] text-paper transition-colors hover:bg-ink/90"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <span>Konsultasi</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <Arrow diagonal />
              </span>
            </motion.a>
          </nav>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="absolute left-0 right-0 top-[70px] z-20 flex flex-col items-stretch gap-0 overflow-hidden border-t border-ink/15 bg-paper px-[6%] pb-6 pt-2 min-[651px]:hidden"
                aria-label="Navigasi utama"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: "easeInOut" }}
              >
                <a
                  className="border-b border-ink/15 py-3.5 text-[13px]"
                  href="#tentang"
                  onClick={closeMenu}
                >
                  Tentang
                </a>
                <a
                  className="border-b border-ink/15 py-3.5 text-[13px]"
                  href="#layanan"
                  onClick={closeMenu}
                >
                  Layanan
                </a>
                <a
                  className="border-b border-ink/15 py-3.5 text-[13px]"
                  href="#proyek"
                  onClick={closeMenu}
                >
                  Proyek
                </a>
                <a
                  className="border-b border-ink/15 py-3.5 text-[13px]"
                  href="#kontak"
                  onClick={closeMenu}
                >
                  Kontak
                </a>
                <a
                  className="group mt-3.5 inline-flex w-full items-center justify-between border border-ink bg-ink px-5 py-3.5 text-[13px] font-medium uppercase tracking-widest text-paper transition-colors duration-200 hover:bg-transparent hover:text-ink"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                >
                  <span>Konsultasi</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <Arrow diagonal />
                  </span>
                </a>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <section className="relative h-[min(740px,calc(100svh-82px))] min-h-[570px] overflow-hidden bg-[#6b665b] text-white max-[650px]:h-[min(720px,calc(100svh-70px))] max-[650px]:min-h-[610px]">
          <motion.div
            className="absolute inset-0 bg-cover bg-[position:57%_center] min-[651px]:bg-[position:center_55%]"
            style={{
              y: heroY,
              scale: 1.06,
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90')",
            }}
            role="img"
            aria-label="Interior rumah luas dengan cahaya matahari alami"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(22,23,19,.57)_0%,rgba(22,23,19,.23)_48%,rgba(22,23,19,.06)_100%),linear-gradient(0deg,rgba(15,16,13,.32),transparent_40%)] max-[650px]:bg-[linear-gradient(90deg,rgba(22,23,19,.56),rgba(22,23,19,.12)),linear-gradient(0deg,rgba(15,16,13,.42),transparent_53%)]" />
          <motion.div
            className="absolute left-[11.1%] top-1/2 z-[1] w-[min(690px,77%)] -translate-y-[46%] max-[900px]:left-[9%] max-[650px]:left-[7%] max-[650px]:top-[48%] max-[650px]:w-[86%]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.15,
            }}
          >
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[.2em] text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c5c6a8]" /> RUANG
              YANG DIRANCANG UNTUK HIDUP
            </div>
            <h1 className="mb-[39px] mt-[27px] font-display text-[clamp(3.4rem,7.5vw,6.5rem)] font-medium leading-[.99] tracking-[-.055em] max-[650px]:mb-[29px] max-[650px]:mt-[25px] max-[650px]:text-[clamp(3.125rem,13vw,4.7rem)]">
              Membangun ruang.
              <br />
              <em>Menghidupkan</em> cerita.
            </h1>
            <div className="flex items-end gap-[38px] max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-[19px]">
              <p className="max-w-[340px] text-[14px] leading-[1.8] text-white/80 max-[650px]:max-w-[305px] max-[650px]:text-[13px]">
                Renovasi dan konstruksi yang dikerjakan dengan perhatian pada
                setiap detail—dari gagasan pertama sampai ruang siap dihuni.
              </p>
              <motion.a
                className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-paper px-5 py-3.5 text-[13px] font-medium tracking-[0.02em] text-[#25241f] shadow-xs transition-colors duration-200 hover:bg-[#d9d8c9]"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
              >
                <span>Ceritakan rencana Anda</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <Arrow diagonal />
                </span>
              </motion.a>
            </div>
          </motion.div>
          <div className="absolute bottom-[37px] right-[6.1%] z-[1] flex items-center gap-[15px] text-[9px] tracking-[.17em] text-white/75 max-[650px]:bottom-6 max-[650px]:right-[7%]">
            <span>01 / 04</span>
            <span className="h-px w-12 bg-white/55" />
            <span>ARKA RENOVATION</span>
          </div>
        </section>

        <section
          className="px-[11.1%] pb-28 pt-[118px] max-[900px]:px-[8%] max-[650px]:px-[7%] max-[650px]:pb-[73px] max-[650px]:pt-[77px]"
          id="tentang"
        >
          <SectionTag number="01">TENTANG ARKA</SectionTag>
          <motion.div
            className="mt-[46px] grid grid-cols-[1.15fr_.8fr] items-end gap-[8%] max-[650px]:mt-8 max-[650px]:block"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <h2 className="font-display text-[clamp(2.4rem,5vw,3.875rem)] font-medium leading-[1.08] tracking-[-.045em] max-[650px]:text-[clamp(2.4rem,10vw,3.375rem)]">
              Ruang yang baik
              <br />
              dimulai dari <em>mendengar.</em>
            </h2>
            <div className="pb-[5px] max-[650px]:mt-[23px] max-[650px]:max-w-[420px]">
              <p className="text-[13px] leading-[1.9] text-[#706e66]">
                Setiap rumah punya cerita dan kebutuhan yang berbeda. Kami
                mendengarkan, merencanakan dengan cermat, lalu mewujudkannya
                melalui kerja yang terukur dan komunikasi yang terbuka.
              </p>
              <a
                className="mt-[23px] inline-block border-b border-[#aaa99e] pb-2 text-[12px]"
                href="#layanan"
              >
                Kenali cara kerja kami <Arrow />
              </a>
            </div>
          </motion.div>
          <motion.div
            className="mt-[83px] grid grid-cols-[repeat(3,1fr)_1.35fr] gap-5 border-t border-ink/15 pt-6 max-[650px]:mt-[51px] max-[650px]:grid-cols-3 max-[650px]:gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {(
              [
                ["12", "+", "Tahun pengalaman"],
                ["86", "", "Proyek terselesaikan"],
                ["100", "%", "Perhatian pada detail"],
              ] as const
            ).map(([value, suffix, label]) => (
              <motion.div
                key={label}
                className="flex flex-col gap-[5px]"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <strong className="font-display text-[38px] font-medium leading-none tracking-[-.04em] max-[650px]:text-[32px]">
                  <Counter value={Number(value)} />
                  <span className="text-2xl text-[#92947a]">{suffix}</span>
                </strong>
                <small className="text-[10px] text-muted max-[650px]:text-[9px]">
                  {label}
                </small>
              </motion.div>
            ))}
            <motion.p
              className="justify-self-end self-center font-display text-[14px] italic leading-[1.7] text-[#747267] max-[650px]:col-span-full max-[650px]:mt-2 max-[650px]:justify-self-start"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Tim yang solid. Proses yang jelas.
              <br />
              Hasil yang terasa seperti rumah.
            </motion.p>
          </motion.div>
        </section>

        <section
          className="grid grid-cols-[.82fr_1fr] gap-[11%] bg-[#e9e8df] px-[11.1%] py-[105px] max-[900px]:gap-[7%] max-[900px]:px-[8%] max-[650px]:block max-[650px]:px-[7%] max-[650px]:py-[77px]"
          id="layanan"
        >
          <motion.div
            className="section-heading"
            variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <SectionTag number="02">APA YANG KAMI KERJAKAN</SectionTag>
            <h2 className="mt-[39px] font-display text-[clamp(2.4rem,5vw,3.875rem)] font-medium leading-[1.08] tracking-[-.045em] max-[650px]:mt-[30px] max-[650px]:text-[clamp(2.4rem,10vw,3.375rem)]">
              Dari rencana
              <br />
              menjadi <em>kenyataan.</em>
            </h2>
            <p className="mt-[22px] max-w-[270px] text-[13px] leading-[1.9] text-[#706e66] max-[650px]:mb-[30px] max-[650px]:mt-4">
              Satu tim untuk menjaga setiap bagian proyek tetap terhubung,
              terencana, dan dikerjakan dengan baik.
            </p>
          </motion.div>
          <div className="border-t border-ink/15">
            {services.map((service) => (
              <motion.a
                className="grid grid-cols-[35px_1fr_24px] items-center gap-[13px] border-b border-ink/15 py-[21px] transition-colors max-[650px]:grid-cols-[27px_1fr_21px] max-[650px]:gap-[9px] max-[650px]:py-[17px]"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                key={service.number}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.45,
                  delay: Number(service.number) * 0.07,
                }}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.995 }}
              >
                <span className="self-start pt-[3px] text-[9px] text-[#898979]">
                  {service.number}
                </span>
                <span>
                  <strong className="block font-display text-[19px] font-medium leading-tight max-[650px]:text-lg">
                    {service.title}
                  </strong>
                  <small className="mt-[7px] block max-w-[360px] text-[12px] leading-[1.7] text-[#747269] max-[650px]:text-[10px]">
                    {service.text}
                  </small>
                </span>
                <span className="justify-self-end text-[#66684f]">
                  <Arrow diagonal />
                </span>
              </motion.a>
            ))}
          </div>
        </section>

        <section
          className="px-[11.1%] pb-[117px] pt-[116px] max-[900px]:px-[8%] max-[650px]:px-[7%] max-[650px]:pb-[77px] max-[650px]:pt-[78px]"
          id="proyek"
        >
          <motion.div
            className="portfolio-head mb-[49px] flex items-end justify-between max-[650px]:mb-[30px] max-[650px]:block"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div>
              <SectionTag number="03">PILIHAN PROYEK</SectionTag>
              <h2 className="mt-[38px] font-display text-[clamp(2.4rem,5vw,3.875rem)] font-medium leading-[1.08] tracking-[-.045em] max-[650px]:mt-[29px] max-[650px]:text-[clamp(2.4rem,10vw,3.375rem)]">
                Ruang dengan
                <br />
                <em>rasa yang berbeda.</em>
              </h2>
            </div>
            <p className="mb-[5px] max-w-[220px] text-[13px] leading-[1.9] text-[#706e66] max-[650px]:mt-[15px]">
              Setiap proyek adalah hasil percakapan, pertimbangan, dan kerja
              bersama.
            </p>
          </motion.div>
          <motion.div className="grid grid-cols-[1.15fr_.85fr] items-start gap-x-[25px] gap-y-[47px] max-[650px]:grid-cols-1 max-[650px]:gap-y-[31px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: 0.14 } } }}>
            {projects.map((project, index) => (
              <ProjectCard key={project.number} project={project} index={index} onOpen={() => setSelectedProject(project)} />
            ))}
          </motion.div>
          <a
            className="mt-12 inline-block border-b border-[#aaa99e] pb-2 text-[12px] max-[650px]:mt-[35px]"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Bicarakan proyek Anda <Arrow />
          </a>
        </section>

        <AnimatePresence>
          {selectedProject && (
            <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
              <motion.div className="relative w-full max-w-5xl" layout onClick={(event) => event.stopPropagation()}>
                <motion.button type="button" className="absolute -top-12 right-0 z-10 rounded-full border border-white/40 px-4 py-2 text-sm text-white" onClick={() => setSelectedProject(null)} aria-label="Tutup foto">Tutup ×</motion.button>
                <motion.img
                  key={selectedProject.number}
                  layoutId={`project-photo-${selectedProject.number}`}
                  className="max-h-[78vh] w-full rounded-sm object-contain"
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -90) setSelectedProject(projects[(projects.indexOf(selectedProject) + 1) % projects.length]);
                    if (info.offset.x > 90) setSelectedProject(projects[(projects.indexOf(selectedProject) - 1 + projects.length) % projects.length]);
                  }}
                  whileDrag={{ scale: 0.98, cursor: "grabbing" }}
                />
                <div className="mt-4 flex items-center justify-between text-white"><span className="font-display text-2xl">{selectedProject.name}</span><span className="text-sm text-white/70">Geser foto untuk melihat proyek lain</span></div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="quote-section grid min-h-[490px] grid-cols-2 bg-[#44483c] text-[#f3f1e9] max-[650px]:grid-cols-1">
          <motion.div
            className="min-h-[470px] bg-cover bg-center max-[650px]:min-h-[300px]"
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            style={{
              backgroundImage:
                "linear-gradient(rgba(24,25,20,.08),rgba(24,25,20,.08)),url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1500&q=85')",
            }}
            role="img"
            aria-label="Detail interior yang tenang dengan material alami"
          />
          <div className="relative px-[14%] pb-[55px] pl-[14%] pr-[16%] pt-[77px] max-[900px]:px-[10%] max-[650px]:px-[8%] max-[650px]:pb-[90px] max-[650px]:pt-[52px]">
            <SectionTag number="04" light>
              TENTANG MEREKA
            </SectionTag>
            <div className="mt-[45px] font-display text-[90px] leading-[.8] text-[#a5a68c] max-[650px]:mt-9 max-[650px]:text-[75px]">
              “
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <blockquote className="my-[15px] font-display text-[clamp(1.3rem,2.4vw,1.94rem)] font-medium leading-[1.35] tracking-[-.02em]">
                  {testimonials[quoteIndex].quote}
                </blockquote>
                <div className="flex items-center gap-[14px]">
                  <span className="h-px w-[29px] bg-[#a5a68c]" />
                  <span>
                    <strong className="block text-[12px] font-medium">
                      {testimonials[quoteIndex].name}
                    </strong>
                    <small className="mt-[5px] block text-[10px] text-[#cac9be]">
                      {testimonials[quoteIndex].detail}
                    </small>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
            <div
              className="absolute bottom-[50px] right-[12%] flex items-center gap-[13px] text-[9px] text-[#b9b9ab] max-[650px]:bottom-[38px] max-[650px]:right-[8%]"
              aria-label="Pilih testimoni"
            >
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  className={`cursor-pointer border-0 bg-transparent p-1 text-[#b9b9ab] transition-colors ${index === quoteIndex ? "text-white" : ""}`}
                  aria-label={`Testimoni ${index + 1}`}
                  aria-pressed={index === quoteIndex}
                  onClick={() => setQuoteIndex(index)}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          className="px-[11.1%] pb-[95px] pt-[112px] max-[900px]:px-[8%] max-[650px]:px-[7%] max-[650px]:pb-[65px] max-[650px]:pt-[78px]"
          id="kontak"
        >
          <SectionTag number="05">LANGKAH BERIKUTNYA</SectionTag>
          <div className="mt-[42px] grid grid-cols-[1.1fr_.8fr] gap-[12%] max-[650px]:mt-[31px] max-[650px]:block">
            <motion.div
              className="contact-copy"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <h2 className="font-display text-[clamp(2.5rem,5vw,3.875rem)] font-medium leading-[1.08] tracking-[-.045em] max-[650px]:text-[clamp(2.5rem,10vw,3.44rem)]">
                Punya ruang
                <br />
                untuk <em>diwujudkan?</em>
              </h2>
              <p className="mt-[19px] max-w-[315px] text-[12px] leading-[1.8] text-[#747269]">
                Ceritakan rencana Anda. Kami siap membantu mencari langkah yang
                paling tepat.
              </p>
              <motion.a
                className="group mt-6 inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3.5 text-xs font-medium tracking-[0.02em] text-paper transition-colors duration-200 hover:bg-olive"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
              >
                <span>Mulai percakapan</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <Arrow diagonal />
                </span>
              </motion.a>
            </motion.div>
            <div className="grid gap-[22px] pt-[9px] max-[650px]:mt-[42px] max-[650px]:grid-cols-2 max-[650px]:gap-x-3">
              <div>
                <small className="mb-[11px] block text-[9px] tracking-[.17em] text-[#89877c]">
                  HUBUNGI KAMI
                </small>
                <a
                  className="block w-fit text-[12px] leading-[1.8]"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp <Arrow diagonal />
                </a>
                <a
                  className="block w-fit text-[12px] leading-[1.8]"
                  href="mailto:halo@arkarenovation.id"
                >
                  halo@arkarenovation.id <Arrow diagonal />
                </a>
              </div>
              <div>
                <small className="mb-[11px] block text-[9px] tracking-[.17em] text-[#89877c]">
                  AREA LAYANAN
                </small>
                <p className="text-[12px] leading-[1.8]">
                  Jakarta & sekitarnya
                  <br />
                  Indonesia
                </p>
              </div>
              <div>
                <small className="mb-[11px] block text-[9px] tracking-[.17em] text-[#89877c]">
                  JAM KERJA
                </small>
                <p className="text-[12px] leading-[1.8]">
                  Senin – Sabtu
                  <br />
                  09.00 – 17.00 WIB
                </p>
              </div>
            </div>
          </div>
          <div className="mt-[63px] h-[265px] bg-[#e7e5dc] grayscale saturate-[.65] max-[650px]:mt-[37px] max-[650px]:h-[230px]">
            <iframe
              className="block h-full w-full border-0"
              title="Peta area Jakarta"
              src="https://maps.google.com/maps?q=Jakarta%2C%20Indonesia&t=&z=11&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <footer className="flex items-center justify-between gap-5 border-t border-ink/15 px-[6.1%] py-[26px] max-[900px]:flex-wrap max-[650px]:grid max-[650px]:grid-cols-2 max-[650px]:gap-y-[18px] max-[650px]:px-[7%] max-[650px]:py-6">
          <a className="flex items-center gap-2.5 text-ink" href="#home">
            <span className="w-[27px] font-display text-[27px] font-semibold leading-[.9] tracking-[-5px]">
              A<span className="text-[#99987c]">·</span>
            </span>
            <span className="font-brand text-[12px] font-extrabold tracking-[.13em]">
              ARKA{" "}
              <small className="mt-1 block font-sans text-[6px] font-medium tracking-[.28em]">
                RENOVATION
              </small>
            </span>
          </a>
          <span className="justify-self-end text-right font-display text-[13px] italic text-[#78766d]">
            Ruang yang tumbuh bersama cerita Anda.
          </span>
          <span className="text-[9px] tracking-[.1em] text-[#77756c]">
            © 2026 ARKA RENOVATION
          </span>
          <a
            className="justify-self-end text-[9px] tracking-[.1em] text-ink"
            href="#home"
          >
            KEMBALI KE ATAS ↑
          </a>
        </footer>
      </main>
    </MotionConfig>
  );
}

export default App;
