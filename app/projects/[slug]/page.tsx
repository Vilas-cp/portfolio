"use client"
import Link from "next/link";
import { projects } from "@/lib/data";
import {  useParams } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranchIcon } from "lucide-react";



export default function ProjectPage() {
  const params=useParams();



  const project = projects.find((p) => p.slug === params.slug);

  if (!project) return <div>Slug not found: {params.slug}</div>;

  const currentIndex = projects.findIndex((p) => p.slug === params.slug);
  const next = projects[currentIndex + 1];
  const prev = projects[currentIndex - 1];

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">

      {/* Back link */}
      <div className="mb-12 animate-fade-up">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Projects
        </Link>
      </div>

      {/* Header */}
      <section className="mb-12 animate-fade-up delay-1">
        <div className="flex items-center gap-3 mb-4">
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
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink mb-4">
          {project.title}
        </h1>
        <p className="text-muted text-lg leading-relaxed">{project.tagline}</p>

        {/* Links */}
        <div className="flex items-center gap-4 mt-8">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink border border-ink px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
          >
            <GitBranchIcon className="w-3.5 h-3.5" />
            View Source
          </a>
        </div>
      </section>

      <hr className="divider mb-12" />

      {/* Tech Stack */}
      <section className="mb-12 animate-fade-up delay-2">
        <h2 className="font-mono text-xs text-muted tracking-widest uppercase mb-4">
          Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-sm text-ink/80 bg-border/60 px-3 py-1"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <hr className="divider mb-12" />

      {/* About this project */}
      <section className="mb-12 animate-fade-up delay-2">
        <h2 className="font-serif text-xl font-medium text-ink mb-6">
          About this project
        </h2>
        <div className="space-y-4">
          {project.longDescription.split("\n\n").map((para, i) => (
            <p key={i} className="text-ink/80 leading-relaxed text-[15px]">
              {para}
            </p>
          ))}
        </div>
      </section>

      <hr className="divider mb-12" />

      {/* Highlights */}
      <section className="mb-16 animate-fade-up delay-3">
        <h2 className="font-serif text-xl font-medium text-ink mb-6">
          Key Results
        </h2>
        <ul className="space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="text-accent font-mono text-sm mt-0.5 flex-shrink-0">→</span>
              <span className="text-sm text-ink/80 leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <hr className="divider mb-12" />

      {/* Prev / Next */}
      <nav className="flex items-center justify-between animate-fade-up delay-4">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex flex-col gap-1"
          >
            <span className="font-mono text-xs text-muted">← Previous</span>
            <span className="font-serif text-sm font-medium text-ink group-hover:text-accent transition-colors">
              {prev.title}
            </span>
          </Link>
        ) : <div />}

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-1"
          >
            <span className="font-mono text-xs text-muted">Next →</span>
            <span className="font-serif text-sm font-medium text-ink group-hover:text-accent transition-colors">
              {next.title}
            </span>
          </Link>
        ) : <div />}
      </nav>
    </div>
  );
}
