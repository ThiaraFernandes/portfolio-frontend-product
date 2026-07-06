const experiences = [
  {
    role: "Desenvolvedora & Analista de Requisitos",
    company: "Projeto pessoal — CRM Mobile para Academia",
    period: "2026",
    description:
      "Condução completa de um projeto de produto: levantamento de requisitos, mapeamento de processos em BPMN, escrita de user stories e BRD, prototipação no Figma e desenvolvimento do aplicativo em React Native e Expo.",
  },
  {
    role: "Desenvolvedora Front-End",
    company: "Projeto freelance — SaaS para Clínica de Estética",
    period: "2026",
    description:
      "Desenvolvimento do front-end em React e TypeScript de um sistema de agendamento com automação de atendimento via WhatsApp, integrado a Supabase.",
  },
  {
    role: "Desenvolvedora Front-End (Colaboradora)",
    company: "VestSurf",
    period: "Outubro/2025 – Março/2026",
    description:
      "Desenvolvimento de aplicativo mobile com React Native e TypeScript. Responsável por colocar o app em funcionamento, atualmente em fase de testes.",
  },
  {
    role: "Técnica de TI",
    company: "Justiça Federal / RJ",
    period: "2013 – 2024",
    description:
      "Suporte técnico a sistemas, hardware, redes e servidores. Atendimento a magistrados e servidores com soluções rápidas e eficazes.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Experiência <span className="gradient-text">profissional</span>
        </h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.role + exp.company}
              className="relative pl-6 border-l-2 border-border"
            >
              <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-primary" />
              <h3 className="font-semibold text-lg">{exp.role}</h3>
              <p className="text-sm text-primary font-medium">{exp.company}</p>
              <p className="text-xs text-muted-foreground mt-1">{exp.period}</p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;