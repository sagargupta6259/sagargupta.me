import { ArrowUp, Terminal } from "lucide-react";
import { SocialIcon } from "@/components/ui/TechIcon";
import { portfolioConfig } from "@/data/portfolio";

export function Footer() {
  const { profile, navigation } = portfolioConfig;

  return (
    <footer className="relative z-10 border-t border-[#22D3EE]/15 bg-[#071923]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-base font-bold text-[#E6FAFF]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22D3EE]/35 bg-[#0D2935] text-[#22D3EE]">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{profile.name}</span>
            </a>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#E6FAFF]/65">
              {profile.title}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#E6FAFF]/70"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#22D3EE]"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#22D3EE]/20 bg-[#0D2935] text-[#E6FAFF] transition-colors hover:border-[#5EEAD4]/60 hover:text-[#22D3EE]"
              >
                <SocialIcon platform={link.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#22D3EE]/10 pt-6 text-xs text-[#E6FAFF]/55 sm:flex-row sm:items-center">
          <p>
            © 2026 {profile.name}. Built with Next.js, TypeScript, Tailwind CSS
            &amp; Framer Motion.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/20 bg-[#0D2935] px-3 py-1.5 font-medium text-[#E6FAFF] transition-colors hover:border-[#5EEAD4]/55 hover:text-[#22D3EE]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
