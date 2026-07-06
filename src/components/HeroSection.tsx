import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import profileImg from "@/assets/profile.png";

const HeroSection = () => {
  return (
    <section className="section-padding min-h-[90vh] flex items-center">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <div className="flex-1 space-y-6">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Olá, eu sou
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Thiara <span className="gradient-text">Fernandes</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light">
            Desenvolvedora Front-End
            <span className="text-primary mx-2">·</span>
            Análise de Requisitos & UX
          </p>
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            Construo interfaces com React e React Native, mas meu foco vai além do código:
            mapeio fluxos, levanto requisitos e transformo necessidades reais em soluções
            usáveis — do entendimento do problema à entrega funcional.
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={16} />
            <span>Itaperuna / RJ — Brasil</span>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <a
              href="https://github.com/ThiaraFernandes"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>

            <a
              href="https://linkedin.com/in/thiarafernandes"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>

            <a
              href="mailto:thiararfernandes@gmail.com"
              className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="flex-shrink-0">
          <div className="w-48 h-48 md:w-56 md:h-56 lg:w-72 lg:h-72 rounded-full overflow-hidden ring-4 ring-accent">
            <img
              src={profileImg}
              alt="Thiara Fernandes"
              width={288}
              height={288}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;