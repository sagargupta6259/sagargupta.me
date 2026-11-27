import {
  Atom,
  Braces,
  Code2,
  Cpu,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Mail,
  Palette,
  Server,
  Terminal,
  Webhook,
  Wind,
  Workflow,
} from "lucide-react";
import type { SocialLink } from "@/data/portfolio";

export function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedinIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function InstagramIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialLink["platform"];
  className?: string;
}) {
  switch (platform) {
    case "github":
      return <GithubIcon className={className} />;
    case "linkedin":
      return <LinkedinIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
    case "x":
      return <Globe className={className} aria-hidden="true" />;
  }
}

const SKILL_BADGE_MAP: Record<
  string,
  { abbr: string; colorClass: string }
> = {
  c: { abbr: "C", colorClass: "text-sky-300 border-sky-400/30 bg-sky-400/10" },
  cpp: {
    abbr: "C++",
    colorClass: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  },
  java: {
    abbr: "JV",
    colorClass: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  python: {
    abbr: "PY",
    colorClass: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  },
  javascript: {
    abbr: "JS",
    colorClass: "text-yellow-300 border-yellow-400/30 bg-yellow-400/10",
  },
  typescript: {
    abbr: "TS",
    colorClass: "text-blue-300 border-blue-400/30 bg-blue-400/10",
  },
};

export function SkillGlyph({ iconKey }: { iconKey: string }) {
  const monoBadge = SKILL_BADGE_MAP[iconKey];
  if (monoBadge) {
    return (
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${monoBadge.colorClass}`}
        aria-hidden="true"
      >
        {monoBadge.abbr}
      </span>
    );
  }

  const iconClass = "h-4 w-4";
  let icon = <Code2 className={iconClass} aria-hidden="true" />;
  let boxStyle = "border-slate-700 bg-slate-800/70 text-slate-200";

  switch (iconKey) {
    case "html":
      icon = <FileCode2 className={iconClass} aria-hidden="true" />;
      boxStyle = "border-orange-400/30 bg-orange-400/10 text-orange-300";
      break;
    case "css":
      icon = <Palette className={iconClass} aria-hidden="true" />;
      boxStyle = "border-sky-400/30 bg-sky-400/10 text-sky-300";
      break;
    case "react":
      icon = <Atom className={iconClass} aria-hidden="true" />;
      boxStyle = "border-cyan-400/30 bg-cyan-400/10 text-cyan-300";
      break;
    case "nextjs":
      icon = <Layers className={iconClass} aria-hidden="true" />;
      boxStyle = "border-white/25 bg-white/10 text-white";
      break;
    case "tailwind":
      icon = <Wind className={iconClass} aria-hidden="true" />;
      boxStyle = "border-teal-400/30 bg-teal-400/10 text-teal-300";
      break;
    case "nodejs":
      icon = <Server className={iconClass} aria-hidden="true" />;
      boxStyle = "border-emerald-400/30 bg-emerald-400/10 text-emerald-300";
      break;
    case "express":
      icon = <Workflow className={iconClass} aria-hidden="true" />;
      boxStyle = "border-slate-400/30 bg-slate-400/10 text-slate-200";
      break;
    case "api":
      icon = <Webhook className={iconClass} aria-hidden="true" />;
      boxStyle = "border-indigo-400/30 bg-indigo-400/10 text-indigo-300";
      break;
    case "git":
      icon = <GitBranch className={iconClass} aria-hidden="true" />;
      boxStyle = "border-rose-400/30 bg-rose-400/10 text-rose-300";
      break;
    case "github":
      icon = <GithubIcon className={iconClass} />;
      boxStyle = "border-purple-400/30 bg-purple-400/10 text-purple-300";
      break;
    case "vscode":
      icon = <Braces className={iconClass} aria-hidden="true" />;
      boxStyle = "border-blue-400/30 bg-blue-400/10 text-blue-300";
      break;
    case "linux":
      icon = <Terminal className={iconClass} aria-hidden="true" />;
      boxStyle = "border-amber-400/30 bg-amber-400/10 text-amber-300";
      break;
    default:
      icon = <Cpu className={iconClass} aria-hidden="true" />;
  }

  return (
    <span
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${boxStyle}`}
      aria-hidden="true"
    >
      {icon}
    </span>
  );
}
