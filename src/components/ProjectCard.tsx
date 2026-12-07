import { BookOpen, ImageIcon, Mail } from "lucide-react";
import Badge from "@/components/base/Badge";
import Button from "@/components/base/Button";
import type { Project } from "@/data/projects";
import { EMAIL } from "@/data/social";

// Toda imagem salva nesta pasta com o nome do slug aparece no card correspondente
const images = import.meta.glob<string>("../assets/projects/*.{webp,png,jpg,jpeg}", {
  eager: true,
  import: "default",
});

const findImage = (slug: string) =>
  Object.entries(images).find(([path]) => path.split("/").pop()?.split(".")[0] === slug)?.[1];

const demoLink = (title: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Demonstração: ${title}`)}`;

const ProjectCard = ({ project }: { project: Project }) => {
  const { slug, titulo, subtitulo, problema, solucao, meuPapel, destaques, stack, status, destaque, links, privado } = project;
  const image = findImage(slug);

  const facts = [
    { label: "Problema", text: problema },
    { label: "Solução", text: solucao },
    { label: "Meu papel", text: meuPapel },
  ];

  return (
    <article
      aria-labelledby={`projeto-${slug}`}
      className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-soft transition-shadow duration-200 hover:shadow-lift"
    >
      <div className="flex aspect-video items-center justify-center bg-accent">
        {image ? (
          <img
            src={image}
            alt={project.imagemAlt}
            width={1280}
            height={720}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <p className="flex flex-col items-center gap-2 text-accent-foreground">
            <ImageIcon size={32} aria-hidden="true" />
            Imagens em breve
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 lg:p-8">
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge variant={status === "Em uso" ? "strong" : "neutral"}>{status}</Badge>
            {privado && <Badge>Projeto privado</Badge>}
          </div>
          <h3 id={`projeto-${slug}`} className="text-h3">
            {titulo}
          </h3>
          <p className="font-medium text-primary">{subtitulo}</p>
        </div>

        <dl className="space-y-3">
          {facts.map(({ label, text }) => (
            <div key={label}>
              <dt className="text-sm font-semibold uppercase tracking-wide">{label}</dt>
              <dd className="max-w-reading text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>

        {destaque && (
          <ul className="space-y-2">
            {destaques.slice(0, 3).map((item) => (
              <li key={item} className="border-l-2 border-gold pl-3 leading-snug">
                {item}
              </li>
            ))}
          </ul>
        )}

        <ul aria-label="Tecnologias" className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <li key={item} className="rounded-md border border-border bg-background px-2.5 py-1 text-sm">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-1">
          {links.case ? (
            <Button href={links.case}>
              <BookOpen size={18} aria-hidden="true" />
              Ver case completo
            </Button>
          ) : links.site ? (
            <Button href={links.site}>Ver projeto</Button>
          ) : (
            <Button href={demoLink(titulo)}>
              <Mail size={18} aria-hidden="true" />
              Solicitar demonstração
            </Button>
          )}
          {!privado && links.codigo && (
            <Button href={links.codigo} variant="secondary">
              Ver código
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
