import { motion } from "motion/react";
import { MessageSquare, Palette, Code, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Você envia suas informações",
    description: "Compartilhe seus dados profissionais, projetos e preferências de design com clareza.",
    gradient: "from-slate-800 to-slate-700"
  },
  {
    icon: Palette,
    number: "02",
    title: "Criamos o design",
    description: "Desenvolvemos um visual alinhado à sua marca pessoal e à proposta do seu portfólio.",
    gradient: "from-slate-700 to-slate-600"
  },
  {
    icon: Code,
    number: "03",
    title: "Desenvolvimento",
    description: "Transformamos o design em código otimizado, responsivo e de fácil manutenção.",
    gradient: "from-slate-800 to-slate-700"
  },
  {
    icon: Rocket,
    number: "04",
    title: "Entrega online",
    description: "Seu portfólio fica publicado e disponível para ser compartilhado imediatamente.",
    gradient: "from-slate-700 to-slate-600"
  }
];

export function Process() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-slate-950/10 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-800/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Como funciona?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Um processo claro e eficiente para criar seu portfólio profissional.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-white/10" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="relative h-full">
                    <div className="flex justify-center mb-6">
                      <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} p-0.5`}>
                        <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center">
                          <span className="text-2xl font-bold text-white">
                            {step.number}
                          </span>
                        </div>
                      </div>
                      {index < steps.length - 1 && (
                        <div className="hidden lg:block absolute top-10 right-0 translate-x-1/2 w-3 h-3 rounded-full bg-white/20" />
                      )}
                    </div>

                    <div className="flex justify-center mb-4">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.gradient} bg-opacity-10 flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    <div className="text-center space-y-3">
                      <h3 className="text-xl font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white/70 animate-pulse" />
              <span className="text-white font-semibold">Prazo de entrega:</span>
            </div>
            <span className="text-slate-300">de 2 a 4 dias úteis</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
