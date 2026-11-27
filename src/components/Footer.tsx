import { ArrowUp, Terminal } from "lucide-react";
import { SocialIcon } from "@/components/ui/TechIcon";
import { portfolioConfig } from "@/data/portfolio";

async function CopyrightYear() {
  "use cache";
  return <span>{new Date().getFullYear()}</span>;
}

export function Footer() {
  const { profile, navigation } = portfolioConfig;

  return (
    <footer className="border-t border-white/[0.08] bg-[#040406]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-base font-bold text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#0d131f] text-cyan-300">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{profile.name}</span>
            </a>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
              {profile.title}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.platform === "email" ? undefined : "_blank"}
                rel={
                  link.platform === "email" ? undefined : "noopener noreferrer"
                }
                aria-label={link.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <SocialIcon platform={link.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © <CopyrightYear /> {profile.name}. Built with Next.js,
            TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
