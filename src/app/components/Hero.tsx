import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BadgeCheck, Instagram, Linkedin, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import pedroImage from "../img/imgPedroIA.png";

const projectSlides = [
  {
    title: "Projeto 01",
    description: "Imagem do projeto em breve",
    video: "",
    image: "",
  },
  {
    title: "Projeto 02",
    description: "Imagem do projeto em breve",
    video: "",
    image: "",
  },
  {
    title: "Projeto 03",
    description: "Imagem do projeto em breve",
    video: "",
    image: "",
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = projectSlides[activeSlide];

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.hidden) {
        return;
      }

      setActiveSlide((current) => (current + 1) % projectSlides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-slate-900" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-24 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-24 right-0 w-72 h-72 bg-slate-700/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto space-y-24">
        <div className="grid min-h-[calc(100vh-10rem)] lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
                Portfólio profissional
                <br />
                para sua carreira
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0">
                Transforme seu currículo em uma presença digital clara, elegante e alinhada à sua identidade profissional.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a
                href="#cta"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 bg-white text-black rounded-xl flex items-center justify-center gap-2 hover:bg-slate-200 transition-all"
              >
                <span className="font-semibold">Quero meu portfólio</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#templates"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white/10 rounded-xl flex items-center justify-center gap-2 hover:border-white/20 transition-all"
              >
                <span className="font-semibold text-white">Ver exemplos</span>
              </motion.a>
            </div>

            <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-8 text-sm text-muted-foreground">
              <div>
                <div className="text-3xl font-bold text-white">100+</div>
                <div>Portfólios criados</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">4.9/5</div>
                <div>Avaliação média</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">1 - 4 dias</div>
                <div>Entrega rápida</div>
              </div>
            </div>
          </motion.div>

          {/* Projects carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-slate-900 rounded-3xl blur-3xl opacity-40" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-2 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="w-3 h-3 rounded-full bg-red-400/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>

              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0"
                  >
                    {slide.video ? (
                      <video
                        key={slide.video}
                        src={slide.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    ) : slide.image ? (
                      <ImageWithFallback
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="flex h-full flex-col justify-between bg-[radial-gradient(circle_at_top_left,#10b98133,transparent_35%),linear-gradient(135deg,#020617,#111827_55%,#0f172a)] p-6">
                        <div className="grid gap-3">
                          <div className="h-5 w-32 rounded-full bg-white/20" />
                          <div className="h-4 w-56 max-w-full rounded-full bg-white/10" />
                          <div className="h-4 w-44 max-w-full rounded-full bg-white/10" />
                        </div>
                        <div className="space-y-3">
                          <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">
                            {slide.title}
                          </p>
                          <p className="text-2xl font-bold text-white">{slide.description}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 px-4 py-3 bg-white/5 border border-white/10 rounded-xl"
            >
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Projetos em destaque</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Profile */}
        <motion.div
          id="sobre"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center"
        >
          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-slate-950 shadow-2xl">
              <ImageWithFallback
                src={pedroImage}
                alt="Foto de Pedro Beltrão"
                className="w-[280px] h-[340px] sm:w-[360px] sm:h-[430px] object-cover object-[center_40%]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href="https://www.linkedin.com/in/pedro-beltrao123"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition-all hover:bg-white/10 hover:text-white"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/pedrobeltrao.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-200 transition-all hover:bg-emerald-500/20 hover:text-emerald-100"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
            </div>
          </div>

          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 text-sm uppercase tracking-[0.32em] text-emerald-300">
              <Sparkles className="w-4 h-4" /> Quem sou eu?
            </span>
            <div className="space-y-4 max-w-2xl mx-auto lg:mx-0">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
                Pedro Beltrão -
                <br />
                Desenvolvedor
              </h2>
              <p className="text-lg md:text-xl text-slate-300">
                Bacharelando de ciência da computação com experiência prática em desenvolvimento de software e full-stack, com o lançamento bem-sucedido do aplicativo A PALAVRA na Google Play Store e projetos como freelancer.
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=br.com.apalavra.app&hl=pt_BR"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200 transition-colors hover:bg-emerald-500/20 hover:text-emerald-100"
              >
                A PALAVRA na Google Play
              </a>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                Desenvolvimento Full-Stack
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                Projetista Freelancer
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
