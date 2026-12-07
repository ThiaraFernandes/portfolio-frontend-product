import { ClipboardList, Database, Monitor, Wrench } from "lucide-react";
import Container from "@/components/base/Container";
import SectionTitle from "@/components/base/SectionTitle";

const skillGroups = [
  {
    title: "Front-end",
    summary: "Construo interfaces web e mobile.",
    items: ["React", "React Native", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Styled Components", "Bootstrap", "APIs REST"],
    Icon: Monitor,
  },
  {
    title: "Back-end & dados",
    summary: "Cuido de login, dados e automações.",
    items: ["Supabase", "PostgreSQL", "MongoDB", "Google Sheets"],
    Icon: Database,
  },
  {
    title: "Produto & requisitos",
    summary: "Entendo o problema e desenho a solução.",
    items: ["Levantamento de requisitos", "BRD", "Histórias de usuário", "BPMN", "Figma", "Usabilidade", "Scrum", "Kanban"],
    Icon: ClipboardList,
  },
  {
    title: "Ferramentas",
    summary: "Organizo, versiono e documento o trabalho.",
    items: ["Git", "GitHub", "Figma", "Vercel", "Jira", "Trello", "Miro", "Notion", "Confluence"],
    Icon: Wrench,
  },
];

const SkillsSection = () => (
  <section id="habilidades" className="py-section">
    <Container>
      <SectionTitle highlight="faço" className="mb-8">
        O que eu
      </SectionTitle>

      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {skillGroups.map(({ title, summary, items, Icon }) => (
          <li key={title} className="rounded-lg border border-border bg-card p-6 shadow-soft">
            <div className="mb-4 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon size={24} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-h3">{title}</h3>
                <p className="text-muted-foreground">{summary}</p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="rounded-md border border-border bg-background px-3 py-1.5 text-base">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default SkillsSection;
