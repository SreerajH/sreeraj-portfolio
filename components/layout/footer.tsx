import Image from "next/image";
import Link from "next/link";
import { ArrowUp, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { HomeLink, SectionLink } from "@/components/layout/nav-links";
import { SECTIONS } from "@/lib/sections";

const SOCIAL = [
  {
    href: "/Sreeraj-H-Resume.pdf",
    label: "Resume",
    icon: FileText,
  },
  {
    href: "https://linkedin.com/in/sreerajh",
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
  {
    href: "https://github.com/SreerajH",
    label: "GitHub",
    icon: GithubIcon,
  },
  {
    href: "mailto:sreerajh52@gmail.com",
    label: "Email",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border-hair">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3 md:gap-6">
        <div>
          <HomeLink
            className="inline-block"
          >
            <Image
              src="/logo.png"
              alt="Sreeraj H home"
              width={207}
              height={206}
              className="h-9 w-9 transition-transform duration-300 hover:rotate-[-8deg]"
            />
          </HomeLink>
          <p className="mt-2 text-xs text-text-dim">© 2026 Sreeraj H</p>
        </div>

        <ul className="flex flex-wrap items-center gap-8 md:justify-center">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <SectionLink
                id={s.id}
                className="nav-link text-[15px] font-medium text-text/85 hover:text-text"
              >
                {s.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <ul className="flex gap-4 md:justify-end">
          {SOCIAL.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.label}>
                <Link
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hair text-text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-border-hair">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 text-[0.7rem] uppercase tracking-[0.15em] text-text-dim">
          <p>Last updated November 2026</p>
          <HomeLink className="nav-link inline-flex items-center gap-1.5 text-text-muted hover:text-text">
            Back to top
            <ArrowUp className="h-3 w-3" />
          </HomeLink>
        </div>
      </div>
    </footer>
  );
}
