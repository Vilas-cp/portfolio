import Link from "next/link";
import { siteConfig, projects, experience, achievements } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 ">
      <Navbar/>
      {/* Hero */}
     
      <section className="mb-10 animate-fade-up py-5" style={{ fontFamily: "var(--font-poppins)" }}>
      
        <h1 className="text-4xl sm:text-5xl font-medium text-ink leading-tight mb-6" style={{ fontFamily: "var(--font-cormorant-garamond)" }}>
          Hi, I&apos;m {siteConfig.name.split(" ")[0]}.
        </h1>
        <p className="text-muted text-lg leading-relaxed max-w-lg">
          {siteConfig.bio}
        </p>
        <div className="flex items-center gap-4 mt-8">
          <Link
            href="/projects"
            className="text-sm font-medium text-ink border border-ink px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
          >
            View Projects
          </Link>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm text-muted hover:text-ink transition-colors"
          >
            Get in touch →
          </a>
        </div>
      </section>

      <hr className="divider mb-10" />

      {/* Selected Projects */}
     
 <section className="mb-10 animate-fade-up delay-3">
        <h2 className="font-serif text-2xl font-medium mb-10">Experience</h2>

        <div className="space-y-8">
          {experience.map((job) => (
            <div key={job.company} className="grid grid-cols-[1fr_auto] gap-4">
              <div>
                <h3 className="font-serif text-base font-medium text-ink">
                  {job.role}
                </h3>
                <p className="text-sm text-muted mb-3">{job.company} · {job.location}</p>
                <p className="text-sm text-ink/80 leading-relaxed">{job.description}</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-xs text-muted whitespace-nowrap">{job.period}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <hr className="divider mb-10" />

      {/* Experience */}
       <section className="mb-10 animate-fade-up delay-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-2xl font-medium">Selected Projects</h2>
          <Link
            href="/projects"
            className="text-sm text-muted hover:text-ink transition-colors"
          >
            All projects →
          </Link>
        </div>

        <div className="space-y-0">
          {projects.slice(0, 3).map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-start justify-between py-5 border-b border-border last:border-b-0 hover:opacity-80 transition-opacity"
            >
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-base font-medium text-ink">
                    {project.title}
                  </h3>
                </div>
                <p className="text-sm text-muted">{project.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs text-muted/70 bg-border/60 px-1.5 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-ink transition-colors flex-shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      </section>

      <hr className="divider mb-10" />

      {/* Achievements */}
      <section className="animate-fade-up delay-4">
        <h2 className="font-serif text-2xl font-medium mb-10">Achievements</h2>

        <div className="space-y-5">
          {achievements.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-sm font-medium text-ink">{item.title}</h3>
                  <span className="font-mono text-xs text-muted flex-shrink-0">{item.year}</span>
                </div>
                <p className="text-sm text-muted mt-1 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer/>
    </div>
  );
}
