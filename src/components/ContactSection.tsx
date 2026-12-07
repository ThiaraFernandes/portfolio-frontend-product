import { Linkedin, Mail } from "lucide-react";
import Button from "@/components/base/Button";
import Container from "@/components/base/Container";
import SectionTitle from "@/components/base/SectionTitle";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/data/social";

const ContactSection = () => (
  <section id="contato" className="bg-secondary/50 py-section">
    <Container className="flex flex-col items-center gap-6 text-center">
      <SectionTitle highlight="conversar" suffix="?">
        Vamos
      </SectionTitle>

      <p className="max-w-reading text-lead text-muted-foreground">
        Tem um processo que ainda vive em planilhas e mensagens, ou uma vaga em front-end, requisitos ou produto? Me
        escreva.
      </p>

      <a
        href={`mailto:${EMAIL}`}
        className="flex min-h-11 max-w-full items-center font-display text-h3 font-semibold text-primary underline decoration-gold decoration-2 underline-offset-8 [overflow-wrap:anywhere]"
      >
        {EMAIL}
      </a>

      <div className="flex flex-wrap justify-center gap-3">
        <Button href={`mailto:${EMAIL}`}>
          <Mail size={18} aria-hidden="true" />
          Enviar e-mail
        </Button>
        <Button href={LINKEDIN_URL} variant="secondary">
          <Linkedin size={18} aria-hidden="true" />
          Ver LinkedIn
        </Button>
      </div>

      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center text-muted-foreground underline underline-offset-4 hover:text-primary"
      >
        Ver meu GitHub<span className="sr-only"> (abre em nova aba)</span>
      </a>
    </Container>
  </section>
);

export default ContactSection;
