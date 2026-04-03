import { siteConfig, experience, achievements } from "@/lib/data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "About — Vilas C P",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 ">

      <Navbar/>
      <section className="mb-16 animate-fade-up" >
        <h1 className="font-serif text-4xl font-medium text-ink mt-3 mb-8">
          {siteConfig.name}
        </h1>
        <p className="text-muted text-base leading-relaxed mb-2">
          {siteConfig.role}
        </p>
        <p className="font-mono text-xs text-muted">{siteConfig.location}</p>
      </section>

      <hr className="divider mb-12" />

      {/* Bio */}
      <section className="mb-16 animate-fade-up delay-1">
        <div className="prose-like space-y-4">
          {siteConfig.bioLong.split("\n\n").map((para, i) => (
            <p key={i} className="text-ink/80 leading-relaxed text-[15px]">
              {para}
            </p>
          ))}
        </div>
      </section>

      <hr className="divider mb-12" />

      {/* Experience */}
      <section className="mb-16 animate-fade-up delay-2">
        <h2 className="font-serif text-2xl font-medium mb-10">Work Experience</h2>

        <div className="space-y-12">
          {experience.map((job) => (
            <div key={job.company}>
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h3 className="font-serif text-base font-medium text-ink">{job.role}</h3>
                  <p className="text-sm text-muted">{job.company} · {job.location}</p>
                </div>
                <span className="font-mono text-xs text-muted whitespace-nowrap">{job.period}</span>
              </div>
              <p className="text-sm text-ink/80 leading-relaxed mb-4">{job.description}</p>
              <ul className="space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-muted">
                    <span className="text-accent mt-1.5 flex-shrink-0">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider mb-12" />

      {/* Achievements */}
      <section className="mb-16 animate-fade-up delay-3">
        <h2 className="font-serif text-2xl font-medium mb-10">Recognition</h2>

        <div className="space-y-6">
          {achievements.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-sm font-medium text-ink">{item.title}</h3>
                  <span className="font-mono text-xs text-muted">{item.year}</span>
                </div>
                <p className="text-sm text-muted mt-1 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider mb-12" />

      {/* Contact */}
      <section className="animate-fade-up delay-4">
        <h2 className="font-serif text-2xl font-medium mb-6">Let&apos;s Talk</h2>
        <p className="text-sm text-muted leading-relaxed mb-6">
          I&apos;m always open to interesting conversations — whether it&apos;s a collaboration, a question about something I&apos;ve built, or just a chat about software.
        </p>
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-block text-sm font-medium text-ink border border-ink px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
        >
          {siteConfig.email}
        </a>
      </section>
      <Footer/>
    </div>
  );
}
