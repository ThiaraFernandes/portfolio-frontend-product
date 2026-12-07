import { MapPin } from "lucide-react";
import profileSmall from "@/assets/profile-384.webp";
import profileLarge from "@/assets/profile-768.webp";
import Button from "@/components/base/Button";
import Container from "@/components/base/Container";
import SocialLinks from "@/components/SocialLinks";
import { resume } from "@/data/resume";

const proofs = [
  "+10 anos em TI",
  "Sistemas em uso por clientes reais",
  "Do levantamento de requisitos ao deploy",
];

const HeroSection = () => (
  <section aria-labelledby="titulo-principal" className="py-section lg:py-24">
    <Container className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
      <div className="space-y-6 lg:col-span-3">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Olá, eu sou</p>
          <h1 id="titulo-principal" className="text-h1">
            Thiara <span className="text-primary">Fernandes</span>
          </h1>
          <p className="text-lg font-medium">
            <span className="block">Analista de Requisitos e Sistemas</span>
            <span className="block text-muted-foreground">Desenvolvedora Front-End</span>
          </p>
        </div>

        <p className="max-w-reading text-lead text-muted-foreground">
          Desenvolvo produtos digitais que resolvem problemas reais: do levantamento de requisitos ao sistema
          funcionando nas mãos do cliente.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button href="#projetos">Ver projetos</Button>
          {resume ? (
            <Button href={resume.href} variant="secondary" download>
              Baixar currículo (PDF, {resume.size})
            </Button>
          ) : (
            <Button href="#contato" variant="secondary">
              Fale comigo
            </Button>
          )}
        </div>

        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {proofs.map((proof) => (
            <li key={proof} className="border-l-2 border-gold pl-3 font-medium leading-snug">
              {proof}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="flex items-center gap-2 text-muted-foreground">
            <MapPin size={18} aria-hidden="true" />
            Itaperuna / RJ — Brasil
          </p>
          <SocialLinks />
        </div>
      </div>

      <div className="mx-auto w-full max-w-64 sm:max-w-72 lg:col-span-2 lg:max-w-sm">
        <img
          src={profileLarge}
          srcSet={`${profileSmall} 384w, ${profileLarge} 768w`}
          sizes="(min-width: 1024px) 24rem, 18rem"
          alt="Retrato de Thiara Fernandes sorrindo"
          width={768}
          height={960}
          className="aspect-[4/5] h-auto w-full rounded-3xl object-cover shadow-lift"
        />
      </div>
    </Container>
  </section>
);

export default HeroSection;
