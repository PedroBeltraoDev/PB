import { motion } from "motion/react";
import { ArrowRight, Sparkles, BadgeCheck } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-slate-900" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-24 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-24 right-0 w-72 h-72 bg-slate-700/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-slate-300" />
            <span className="text-sm uppercase tracking-[0.32em] text-slate-400">PB por Pedro Beltrão</span>
          </motion.div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
              Portfólio profissional
              <br />
              para sua carreira
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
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
              <div className="text-3xl font-bold text-white">500+</div>
              <div>Portfólios criados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">4.9/5</div>
              <div>Avaliação média</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">24-48h</div>
              <div>Entrega rápida</div>
            </div>
          </div>
        </motion.div>

        {/* Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-slate-900 rounded-3xl blur-3xl opacity-40" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-950 p-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1537141764123-3e635688d381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBsYXB0b3AlMjBtb2NrdXAlMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwZGFya3xlbnwxfHx8fDE3NzgyNzQ2MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Portfolio mockup"
                className="w-full h-auto rounded-2xl"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 px-4 py-3 bg-white/5 border border-white/10 rounded-xl"
            >
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Design aprovado</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 px-4 py-3 bg-white/5 border border-white/10 rounded-xl"
            >
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Deploy ativo</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
