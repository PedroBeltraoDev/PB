import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marina Silva",
    role: "Desenvolvedora Frontend",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marina",
    content: "Impressionante! Recebi 3 propostas de emprego em menos de um mês depois de colocar meu portfólio no ar. O design é incrível e totalmente profissional.",
    rating: 5
  },
  {
    name: "Carlos Mendes",
    role: "Designer UX/UI",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    content: "A equipe entendeu perfeitamente minha visão e entregou algo além das expectativas. O processo foi rápido e super profissional.",
    rating: 5
  },
  {
    name: "Ana Oliveira",
    role: "Estudante de TI",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    content: "Como estudante, achei que seria caro, mas o investimento valeu muito a pena. Agora tenho um portfólio que mostra meus projetos de forma profissional.",
    rating: 5
  },
  {
    name: "Rafael Costa",
    role: "Freelancer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rafael",
    content: "Meus clientes adoraram o novo portfólio! É muito mais fácil mostrar meu trabalho agora. Recomendo para qualquer profissional.",
    rating: 5
  },
  {
    name: "Juliana Santos",
    role: "Product Manager",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana",
    content: "Excelente custo-benefício. O portfólio ficou moderno, responsivo e fácil de atualizar. Exatamente o que eu precisava!",
    rating: 5
  },
  {
    name: "Pedro Alves",
    role: "Desenvolvedor Full Stack",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
    content: "Superou minhas expectativas! Design limpo, código otimizado e entrega rápida. Profissionalismo do início ao fim.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#ffffff05_0%,transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            O que dizem nossos clientes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mais de 500 profissionais já transformaram suas carreiras.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-500" />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-slate-200 text-slate-200" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed relative z-10">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/5 p-0.5">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-full h-full rounded-full bg-background"
                    />
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-white/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity -z-10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
