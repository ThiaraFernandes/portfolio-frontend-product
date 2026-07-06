import { Mail, Github, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="section-padding bg-secondary/50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Vamos <span className="gradient-text">conversar</span>?
        </h2>
        <p className="text-muted-foreground mb-8">
          Estou aberta a novas oportunidades em desenvolvimento front-end ou
          análise de requisitos e produto, além de colaborações.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:thiararfernandes@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            <Mail size={18} />
            thiararfernandes@gmail.com
          </a>
          <div className="flex items-center gap-3">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;