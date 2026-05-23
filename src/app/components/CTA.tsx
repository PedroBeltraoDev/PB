import { motion } from "motion/react";
import { ArrowRight, Instagram, MessageCircle, Sparkles, CheckCircle } from "lucide-react";

export function CTA() {
  return (
    <section id="cta" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-slate-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative p-1 rounded-3xl bg-white/5 border border-white/10">
            <div className="relative bg-slate-950 rounded-3xl p-12 md:p-16">
              <div className="absolute top-8 right-8">
                <Sparkles className="w-8 h-8 text-slate-500" />
              </div>
              <div className="absolute bottom-8 left-8">
                <Sparkles className="w-6 h-6 text-slate-500" />
              </div>

              <div className="text-center space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    Pronto para <span className="text-slate-200">se destacar?</span>
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Comece sua jornada profissional com um portfólio que realmente impressiona.
                    Entre em contato direto e receba um orçamento personalizado.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <motion.a
                    href="https://www.instagram.com/pedrobeltrao.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group w-full sm:w-auto px-8 py-4 bg-white text-black rounded-xl flex items-center justify-center gap-3 hover:bg-slate-200 transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                    <span className="font-semibold">Falar no Instagram</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="https://wa.me/5581999133387"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group w-full sm:w-auto px-8 py-4 bg-emerald-500 text-white rounded-xl flex items-center justify-center gap-3 hover:bg-emerald-600 transition-all"
                  >
                    <MessageCircle className="w-5 h-5 text-white" />
                    <span className="font-semibold text-white">Chamar no WhatsApp</span>
                    <ArrowRight className="w-5 h-5 text-white" />
                  </motion.a>
                </div>

                <div className="pt-8 grid gap-4 sm:grid-cols-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <CheckCircle className="w-4 h-4 text-slate-200" />
                    <span>Entrega em até 5 dias úteis</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <CheckCircle className="w-4 h-4 text-slate-200" />
                    <span>Garantia de satisfação</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <CheckCircle className="w-4 h-4 text-slate-200" />
                    <span>Suporte incluso</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 rounded-3xl bg-white/5 blur-2xl opacity-20 -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
