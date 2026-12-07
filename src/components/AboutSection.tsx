import { ClipboardList, Rocket, Route } from "lucide-react";
import Container from "@/components/base/Container";
import SectionTitle from "@/components/base/SectionTitle";

const highlights = [
  {
    title: "Do problema ao código",
    text: "Levanto os requisitos, prototipo no Figma e programo a tela em React.",
    Icon: Route,
  },
  {
    title: "Produto e requisitos",
    text: "BRD, histórias de usuário, mapeamento de processos em BPMN e documentação clara.",
    Icon: ClipboardList,
  },
  {
    title: "Entrega em produção",
    text: "Sistemas em uso por clientes reais, com atenção à usabilidade.",
    Icon: Rocket,
  },
];

const AboutSection = () => (
  <section id="sobre" className="bg-secondary/50 py-section">
    <Container>
      <SectionTitle highlight="mim" className="mb-8">
        Sobre
      </SectionTitle>

      <div className="max-w-reading space-y-4 text-lead text-muted-foreground">
        <p>
          Sou analista de requisitos e sistemas e desenvolvedora front-end. Gosto de <strong className="font-semibold text-foreground">entender o problema antes de escrever a primeira linha de código</strong>: levanto requisitos, desenho os fluxos e transformo necessidades reais em sistemas que fazem sentido para quem usa.
        </p>
        <p>
          Sou formada em Análise e Desenvolvimento de Sistemas e tenho mais de 10 anos em TI. No suporte a sistemas, aprendi a observar como o usuário trabalha antes de propor qualquer solução.
        </p>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {highlights.map(({ title, text, Icon }) => (
          <li key={title} className="rounded-lg border border-border bg-card p-6 shadow-soft">
            <Icon size={24} className="mb-4 text-primary" aria-hidden="true" />
            <h3 className="mb-2 text-h3">{title}</h3>
            <p className="text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default AboutSection;
