import { motion } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "Quanto tempo demora para criar meu portfólio?",
    answer: "O prazo médio de entrega é de 2 a 4 dias úteis após o recebimento de todas as suas informações."
  },
  {
    question: "Preciso ter experiência técnica para ter um portfólio?",
    answer: "Não! Nosso serviço é ideal para iniciantes e profissionais experientes. Entregamos um projeto pronto para uso.",
  },
  {
    question: "O portfólio funciona bem em dispositivos móveis?",
    answer: "Sim! Todos os nossos portfólios são 100% responsivos e funcionam perfeitamente em smartphones, tablets e desktops."
  },
  {
    question: "Posso atualizar meu portfólio depois?",
    answer: "Sim. Você pode solicitar atualizações sempre que precisar, com opções de manutenção sob demanda."
  },
  {
    question: "O que está incluso no serviço?",
    answer: "Incluímos design personalizado, desenvolvimento responsivo, SEO básico, deploy em servidor profissional e suporte inicial."
  },
  {
    question: "Como funciona o processo de pagamento?",
    answer: "Trabalhamos com pagamento via PIX ou transferência. Normalmente 50% na entrada e 50% na entrega."
  },
  {
    question: "Vocês também ajudam com o conteúdo do portfólio?",
    answer: "Organizamos e apresentamos o conteúdo que você fornecer com foco em clareza e profissionalismo."
  },
  {
    question: "Qual a diferença entre os templates?",
    answer: "Cada template oferece um estilo diferente: minimalista, moderno ou corporativo. Todos são personalizáveis e adequados ao seu perfil."
  }
];

export function FAQ() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-slate-950/10 to-background" />

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Perguntas frequentes
          </h2>
          <p className="text-xl text-muted-foreground">
            Tire suas dúvidas sobre o serviço PB.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="group rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 backdrop-blur-sm overflow-hidden hover:border-white/20 transition-all"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group">
                    <span className="text-lg font-semibold text-white pr-8 group-hover:text-slate-200 transition-colors">
                      {faq.question}
                    </span>
                    <Plus className="w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            Ainda tem dúvidas?{' '}
            <a href="#cta" className="text-white hover:text-slate-300 transition-colors font-semibold">
              Entre em contato
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
