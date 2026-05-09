import { Instagram, Linkedin, Github, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">PB</h3>
            <p className="text-sm text-muted-foreground">
              Portfólios por Pedro Beltrão. Design sóbrio, direto e profissional.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Navegação</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#templates" className="hover:text-white transition-colors">Templates</a></li>
              <li><a href="#cta" className="hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/pedrobeltrao.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <Instagram className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <Github className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
              </a>
              <a
                href="mailto:contato@pb.design"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <Mail className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} PB. Criado por Pedro Beltrão.
          </p>
        </div>
      </div>
    </footer>
  );
}
