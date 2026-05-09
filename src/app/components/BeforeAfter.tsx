import { motion } from "motion/react";
import { ArrowRight, FileText, Globe, XCircle, CheckCircle } from "lucide-react";

export function BeforeAfter() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            A diferença é visível
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja como um portfólio focado em clareza e profissionalismo faz a sua apresentação evoluir.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-slate-600/20 rounded-2xl blur-lg opacity-40" />
            <div className="relative bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10">
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-sm text-red-300 font-semibold">ANTES</span>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="w-8 h-8 text-slate-200" />
                  <div>
                    <div className="text-sm text-muted-foreground">curriculo_final_v3.pdf</div>
                    <div className="text-xs text-muted-foreground">120 KB</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-3 bg-white/10 rounded w-3/4" />
                  <div className="h-3 bg-white/10 rounded w-full" />
                  <div className="h-3 bg-white/10 rounded w-5/6" />
                  <div className="h-2 bg-white/5 rounded w-1/2 mt-4" />
                  <div className="h-2 bg-white/5 rounded w-2/3" />
                  <div className="h-2 bg-white/5 rounded w-3/5" />
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <p className="flex items-center gap-2 text-sm text-red-300">
                  <XCircle className="w-4 h-4" />
                  Difícil de se destacar
                </p>
                <p className="flex items-center gap-2 text-sm text-red-300">
                  <XCircle className="w-4 h-4" />
                  Sem interatividade
                </p>
                <p className="flex items-center gap-2 text-sm text-red-300">
                  <XCircle className="w-4 h-4" />
                  Visual genérico
                </p>
                <p className="flex items-center gap-2 text-sm text-red-300">
                  <XCircle className="w-4 h-4" />
                  Limitado a PDF
                </p>
              </div>
            </div>
          </motion.div>

          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowRight className="w-12 h-12 text-slate-300" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-slate-600/20 rounded-2xl blur-lg opacity-30" />
            <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.04] border border-white/20 rounded-2xl p-8 backdrop-blur-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-emerald-300 font-semibold">DEPOIS</span>
              </div>

              <div className="bg-slate-900 border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-8 h-8 text-slate-200" />
                  <div>
                    <div className="text-sm text-white font-semibold">seuportfolio.com</div>
                    <div className="text-xs text-muted-foreground">Online e acessível</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-4 bg-white/10 rounded-lg w-3/4" />
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="h-16 bg-slate-700 rounded-lg border border-white/10" />
                    <div className="h-16 bg-slate-700 rounded-lg border border-white/10" />
                  </div>
                  <div className="h-3 bg-white/20 rounded w-full" />
                  <div className="h-3 bg-white/20 rounded w-5/6" />
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <p className="flex items-center gap-2 text-sm text-emerald-300">
                  <CheckCircle className="w-4 h-4" />
                  Destaque profissional
                </p>
                <p className="flex items-center gap-2 text-sm text-emerald-300">
                  <CheckCircle className="w-4 h-4" />
                  Totalmente interativo
                </p>
                <p className="flex items-center gap-2 text-sm text-emerald-300">
                  <CheckCircle className="w-4 h-4" />
                  Design personalizado
                </p>
                <p className="flex items-center gap-2 text-sm text-emerald-300">
                  <CheckCircle className="w-4 h-4" />
                  Compartilhável por link
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
