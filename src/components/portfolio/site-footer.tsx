import { siteConfig } from "@/data/portfolio";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/40 py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-foreground">{siteConfig.name}</p>
          <p className="mt-1 text-xs">
            © {year} · Crafted with Next.js, Tailwind, Framer Motion, and ShadCN UI.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          <a className="hover:text-foreground" href={siteConfig.social.github}>
            GitHub
          </a>
          <a className="hover:text-foreground" href={siteConfig.social.linkedin}>
            LinkedIn
          </a>
          <a className="hover:text-foreground" href={`mailto:${siteConfig.email}`}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
