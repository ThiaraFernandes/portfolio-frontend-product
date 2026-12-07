import Container from "@/components/base/Container";
import SectionTitle from "@/components/base/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const ProjectsSection = () => (
  <section id="projetos" className="bg-secondary/50 py-section">
    <Container>
      <SectionTitle highlight="destaque" className="mb-8">
        Projetos em
      </SectionTitle>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Container>
  </section>
);

export default ProjectsSection;
