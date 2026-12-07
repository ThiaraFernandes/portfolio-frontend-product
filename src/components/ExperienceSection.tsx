import Container from "@/components/base/Container";
import SectionTitle from "@/components/base/SectionTitle";

const experiences = [
  {
    role: "Desenvolvedora & Analista de Requisitos",
    company: "Thicode Studio · Freelancer",
    period: "2026 – atual",
    deliveries: [
      "Levanto requisitos e desenvolvo sistemas sob medida para pequenos negócios.",
      "Coloquei em uso o app de gestão de uma academia e o app de controle de pacotes de sessões.",
      "Levei o ERP de confecção ao piloto com um cliente real.",
    ],
  },
  {
    role: "Desenvolvedora Front-End (Colaboradora)",
    company: "VestSurf",
    period: "Out/2025 – Mar/2026",
    deliveries: [
      "Revisei funcionalidades e corrigi bugs do app mobile em React Native e TypeScript.",
      "Gerei builds e testei em dispositivos físicos, colocando o app em funcionamento.",
    ],
  },
  {
    role: "Técnica de TI",
    company: "Justiça Federal / RJ",
    period: "2013 – 2024",
    deliveries: [
      "Dei suporte a sistemas, hardware, redes e servidores por mais de 10 anos.",
      "Atendi magistrados e servidores em ambiente de alta demanda.",
      "Atuei com equipes multidisciplinares na melhoria de processos internos.",
    ],
  },
  {
    role: "Auxiliar de Processamento de Dados",
    company: "FDC Sistemas · Fábrica de software",
    period: "2012 – 2013",
    deliveries: [
      "Instalei e dei suporte aos sistemas desenvolvidos pelos programadores da casa.",
      "Tive meu primeiro contato com o ciclo de software.",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experiencia" className="py-section">
    <Container>
      <SectionTitle highlight="profissional" className="mb-8">
        Experiência
      </SectionTitle>

      <ol className="space-y-8 border-l-2 border-border">
        {experiences.map(({ role, company, period, deliveries }) => (
          <li key={company} className="relative pl-6 md:pl-8">
            <span
              className="absolute left-0 top-2 h-3 w-3 -translate-x-[calc(50%+1px)] rounded-full bg-gold"
              aria-hidden="true"
            />
            <h3 className="text-h3">{role}</h3>
            <p className="font-medium text-primary">{company}</p>
            <p className="text-sm text-muted-foreground">{period}</p>
            <ul className="mt-3 max-w-reading list-disc space-y-1 pl-5 text-muted-foreground marker:text-gold">
              {deliveries.map((delivery) => (
                <li key={delivery}>{delivery}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);

export default ExperienceSection;
