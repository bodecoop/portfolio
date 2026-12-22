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

      {/* Grid of fixed 612px columns (as many as fit), centered as a block, so a lone card on the last row sits in the left column. */}
      <section className="grid justify-center gap-8 p-4 sm:grid-cols-[repeat(auto-fill,612px)] sm:p-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </>
  );
}
