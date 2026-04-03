import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-2xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <p className="font-serif text-sm text-ink font-medium">{siteConfig.name}</p>
          <p className="text-xs text-muted mt-1">{siteConfig.location}</p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-xs text-muted hover:text-ink transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
