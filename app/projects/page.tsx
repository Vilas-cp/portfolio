import Link from "next/link";
import { projects } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Projects — Vilas C P",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 ">

      <Navbar/>
      <section className="mb-16 animate-fade-up">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">Projects</span>
        <h1 className="font-serif text-4xl font-medium text-ink mt-3 mb-4">
          Things I&apos;ve Built
        </h1>
        <p className="text-muted text-base leading-relaxed max-w-md">
          A selection of projects — some shipped to production, some open source, all things I care about.
        </p>
      </section>

      <hr className="divider mb-8" />

      {/* Projects List */}
      <section className="animate-fade-up delay-2">
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block py-8 border-b border-border last:border-b-0 hover:opacity-80 transition-opacity"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-xl font-medium text-ink">
                    {project.title}
                  </h2>
                  <span
                    className={`font-mono text-xs px-1.5 py-0.5 ${
                      project.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : project.status === "Stable"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-gray-100 text-muted"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-muted text-sm mb-1">{project.tagline}</p>
                <p className="text-sm text-ink/70 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs text-muted/70 bg-border/60 px-1.5 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-ink transition-colors" />
                <span className="font-mono text-xs text-muted">{project.year}</span>
              </div>
            </div>
          </Link>
        ))}
      </section>
      <Footer/>
    </div>
  );
}
