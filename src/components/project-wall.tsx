export interface ProjectScreenshot {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

function ProjectColumn({ projects, direction }: { projects: readonly ProjectScreenshot[]; direction: "up" | "down" }) {
  if (projects.length === 0) return null;
  // Repeat short collections so each identical loop segment fills the viewport.
  const repeated = Array.from({ length: Math.max(1, Math.ceil(6 / projects.length)) }, () => projects).flat();
  return (
    <div className={`project-wall-column project-wall-column-${direction}`}>
      <div className="project-wall-track">
        {[0, 1].map((copy) => (
          <div className="project-wall-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {repeated.map((project, index) => (
              <figure className="project-wall-card" key={`${project.id}-${index}`}>
                <img src={project.src} alt={copy === 0 && index < projects.length ? project.alt : ""} width={project.width} height={project.height} decoding="async" />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectWall({ projects }: { projects: readonly ProjectScreenshot[] }) {
  if (projects.length === 0) return null;
  const left = projects.filter((_, index) => index % 2 === 0);
  const right = projects.filter((_, index) => index % 2 === 1);
  return (
    <div className="project-wall" role="region" aria-label="Theorem Team Shopify project showcase">
      <ProjectColumn projects={left} direction="up" />
      <ProjectColumn projects={right.length > 0 ? right : left} direction="down" />
    </div>
  );
}