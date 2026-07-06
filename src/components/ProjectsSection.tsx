import { ExternalLink, Github, BookOpen } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  caseUrl?: string;
  status?: string;
}

const projects: Project[] = [
  {
    title: "CRM Mobile — Gestão para Academia",
    description:
      "Aplicativo de gestão para academia, do levantamento de requisitos ao app funcional. Inclui mapeamento de processos em BPMN, user stories, BRD e protótipo navegável no Figma.",
    tech: ["React Native", "Expo", "TypeScript", "Redux", "Supabase"],
    caseUrl: "https://thiara-programacao.notion.site/Aplicativo-Gest-o-de-Academia-39596a760c9d80b0970edc16e562fa73?source=copy_link",
  },
  {
    title: "SaaS — Agendamento para Clínica de Estética",
    description:
      "Sistema completo de agendamento. Front-end em React e TypeScript; back-end com Supabase e automação via n8n.",
    tech: ["React", "TypeScript", "Supabase", "n8n"],
    liveUrl: "https://forteti-agendamento.netlify.app/",
    status: "Em desenvolvimento",
  },
  {
    title: "Sistema Login Fullstack",
    description:
      "Aplicação fullstack com autenticação, cadastro, edição e exclusão de usuários.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://loginusuarios.vercel.app/",
    repoUrl: "https://github.com/ThiaraFernandes/sistema-login-fullstack",
  },
  {
    title: "DesafioHub",
    description:
      "Plataforma para exibição de projetos com autenticação e design responsivo.",
    tech: ["React", "TypeScript", "Styled Components", "Firebase Auth"],
    liveUrl: "https://desafiohub.vercel.app/",
    repoUrl: "https://github.com/ThiaraFernandes/desafiohub",
  },
  {
    title: "Personal Trainer",
    description:
      "Site profissional para personal trainer, desenvolvido para apresentar os serviços oferecidos, destacar resultados reais de alunas e facilitar o contato e agendamento de aulas.",
    tech: ["React", "JavaScript"],
    liveUrl: "https://landing-page-personal-trainer.vercel.app/",
    repoUrl: "https://github.com/ThiaraFernandes/landing-page-personal-trainer"
  },
  {
    title: "Natal Kids",
    description:
      "Site Interativo de Natal para Crianças ",
    tech: ["React", "JavaScript", "Bootstrap", "Styled Components"],
    liveUrl: "https://natal-kids.vercel.app/",
    repoUrl: "https://github.com/ThiaraFernandes/natal-kids"
  },
];

const ProjectsSection = () => {
  return (
    <section id="projetos" className="section-padding bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Projetos em <span className="gradient-text">destaque</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-card rounded-2xl border border-border p-6 flex flex-col justify-between hover:border-primary/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-semibold text-lg leading-snug">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground whitespace-nowrap shrink-0">
                      {project.status}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-md bg-secondary text-muted-foreground font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-border hover:border-primary hover:text-primary transition-colors"
                  >
                    <Github size={16} />
                    Código
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={16} />
                    Ver site
                  </a>
                )}
                {project.caseUrl && (
                  <a
                    href={project.caseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    <BookOpen size={16} />
                    Ver case completo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;