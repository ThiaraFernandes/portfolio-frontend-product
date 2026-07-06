const skills = [
  { category: "Linguagens", items: ["JavaScript", "TypeScript"] },
  { category: "Front-End", items: ["React", "React Native", "Consumo de APIs REST"] },
  { category: "Estilização", items: ["CSS3", "Bootstrap", "Styled Components", "StyleSheet"] },
  { category: "Back-End & Dados", items: ["Supabase", "MongoDB"] },
  { category: "Ferramentas de Dev", items: ["Git", "GitHub"] },
  { category: "Produto & Metodologia Ágil", items: ["Jira", "Figma", "Miro", "Trello", "Notion", "Confluence"] },
];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Habilidades <span className="gradient-text">técnicas</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;