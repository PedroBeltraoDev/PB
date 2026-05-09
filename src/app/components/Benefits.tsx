import { motion } from "motion/react";
import { Sparkles, Smartphone, Zap, Rocket, Search, Award } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Visual Profissional",
    description: "Design moderno e elegante que destaca suas habilidades e projetos de forma impactante",
    gradient: "from-slate-700 to-slate-600"
  },
  {
    icon: Smartphone,
    title: "100% Responsivo",
    description: "Perfeito em qualquer dispositivo - desktop, tablet ou smartphone",
    gradient: "from-slate-800 to-slate-700"
  },
  {
    icon: Zap,
    title: "Entrega Rápida",
    description: "Seu portfólio pronto o quanto antes. Rapidez sem comprometer a qualidade",
    gradient: "from-slate-700 to-slate-600"
  },
  {
    icon: Rocket,
    title: "Deploy Incluso",
    description: "Publicamos seu portfólio online disponível na internet em qualquer lugar do mundo",
    gradient: "from-slate-800 to-slate-700"
  },
  {
    icon: Search,
    title: "SEO Otimizado",
    description: "Configuração básica de SEO para melhorar sua visibilidade online",
    gradient: "from-slate-700 to-slate-600"
  },
  {
    icon: Award,
    title: "Design Moderno",
    description: "Tendências atuais de design, animações suaves e microinterações",
    gradient: "from-slate-800 to-slate-700"
  }
];

export function Benefits() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-slate-950/10 to-background" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Por que escolher
            <br />
            nosso serviço?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tudo que você precisa para se destacar no mercado profissional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all">
                  <div className="mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-slate-200 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>

                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity -z-10`} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
