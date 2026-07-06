const AboutSection = () => {
  return (
    <section id="sobre" className="section-padding bg-secondary/50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Sobre <span className="gradient-text">mim</span>
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Desenvolvedora Front-End com sólida base em React, TypeScript e React Native.
          </p>
          <p>
            Ao longo dos projetos que desenvolvi, percebi que meu maior interesse está em
            entender o problema antes de escrever a primeira linha de código: mapear fluxos,
            levantar requisitos e traduzir necessidades reais em soluções que façam sentido
            para quem usa. Foi o que apliquei no desenvolvimento de um CRM mobile para uma
            academia, com React Native e Expo, onde documentei todo o fluxo do sistema — do
            mapeamento de processos em BPMN às user stories e ao protótipo no Figma — além
            de codar e publicar a aplicação.
          </p>
          <p>
            Hoje concilio a atuação como desenvolvedora — atualmente em um app mobile com
            React Native e TypeScript para uso industrial, além de um SaaS de agendamento
            para clínica de estética em desenvolvimento — com o aprofundamento em análise
            de requisitos e UX, unindo visão técnica e visão de produto num único processo.
          </p>
          <p>
            Tenho perfil colaborativo, comunicação clara e foco em qualidade de entrega,
            com aprendizado contínuo como parte do meu dia a dia.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;