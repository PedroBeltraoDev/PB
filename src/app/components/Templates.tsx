import { motion } from "motion/react";
import { Eye, Sparkles } from "lucide-react";

const templates = [
  {
    name: "Minimalista",
    description: "Clean, elegante e direto ao ponto",
    image: "https://images.unsplash.com/photo-1676793894040-b6dd72276620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGFya3xlbnwxfHx8MTc3ODI3NDYzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-slate-700 to-slate-600",
    tags: ["Clean", "Profissional", "Simples"]
  },
  {
    name: "Moderno",
    description: "Sério, direto e contemporâneo",
    image: "https://images.unsplash.com/photo-1684569547117-e2d19fc6d796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGFya3xlbnwxfHx8MTc3ODI3NDYzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-slate-800 to-slate-700",
    tags: ["Contemporâneo", "Minimalista", "Forte"]
  },
  {
    name: "Corporativo",
    description: "Sério, confiável e executivo",
    image: "https://images.unsplash.com/photo-1762716514229-739f6769e282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGFya3xlbnwxfHx8MTc3ODI3NDYzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-slate-700 to-slate-600",
    tags: ["Executivo", "Formal", "Elegante"]
  }
];

export function Templates() {
  return (
    <section id="templates" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-slate-950/10 to-background" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-300">Templates Exclusivos</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Escolha seu estilo
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Templates sóbrios e personalizáveis para cada tipo de profissional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                  <img
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm z-20 flex items-center justify-center"
                  >
                    <div className="text-center space-y-3">
                      <Eye className="w-8 h-8 mx-auto text-white" />
                      <div className="text-white font-semibold">Visualizar Template</div>
                    </div>
                  </motion.div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-white">
                      {template.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {template.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${template.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity -z-10`} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Todos os templates são 100% personalizáveis de acordo com suas necessidades.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
