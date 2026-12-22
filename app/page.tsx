import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/data/projects";

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-start justify-center gap-2 px-6 py-16 sm:px-24">
        <h1 className="font-title text-display font-bold text-black">Bode Cooper</h1>
        <p className="text-body font-bold text-secondary">
          Computer Science &amp; Entrepreneurship Student @ The University of Michigan
        </p>
      </section>

      <section className="flex flex-wrap items-center justify-center gap-8 p-4 sm:p-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </>
  );
}
