import { projects, featuredProject } from "../data/projects";

export default function ProjectShowcase() {
  const otherProjects = projects.filter((p) => p.id !== featuredProject.id);

  return (
    <section id="projetos" className="max-w-7xl mx-auto px-6 py-24">
      <p className="uppercase tracking-widest text-earth text-sm mb-2 text-center">
        Portfólio
      </p>
      <h2 className="font-serif text-3xl sm:text-4xl text-center mb-14">
        Projetos que valorizam o lar
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FeaturedCard project={featuredProject} />
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project }) {
  return (
    <div className="lg:col-span-2 relative rounded-2xl overflow-hidden group">
      <img
        src={project.images[0]}
        alt={`${project.name}, ${project.area}, ${project.location}`}
        className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/20 to-transparent" />
      <div className="absolute bottom-0 p-8 text-sand">
        <p className="text-xs uppercase tracking-widest text-copper mb-2">
          {project.area} · {project.location}
        </p>
        <h3 className="font-serif text-2xl mb-3">{project.name}</h3>
        <p className="max-w-lg text-sand/85 text-sm leading-relaxed hidden sm:block">
          {project.description}
        </p>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const hasImage = project.images.length > 0;
  return (
    <div className="relative rounded-2xl overflow-hidden group h-[220px] lg:h-auto lg:flex-1">
      {hasImage ? (
        <img
          src={project.images[0]}
          alt={`${project.name}, ${project.area}, ${project.location}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-earth to-copper" />
      )}
      <div className="absolute inset-0 bg-graphite/40 group-hover:bg-graphite/55 transition-colors" />
      <div className="absolute bottom-0 p-5 text-sand">
        <p className="text-xs uppercase tracking-widest text-copper mb-1">
          {project.area} · {project.location}
        </p>
        <h3 className="font-serif text-lg">{project.name}</h3>
      </div>
    </div>
  );
}
