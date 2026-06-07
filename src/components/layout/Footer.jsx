import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { personal } from "@data/portfolioData";

const SOCIALS = [
  { icon: Github, href: personal.socials.github, label: "GitHub" },
  { icon: Linkedin, href: personal.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personal.socials.twitter, label: "Twitter" },
  { icon: Mail, href: personal.socials.email, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-dark-border py-10 mt-0">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-sm gradient-text mb-1">
            Nilesh.
          </p>
          <p className="text-xs text-gray-500">
            Designed &amp; built by{" "}
            <span className="text-gray-400">{personal.name}</span> ·{" "}
            {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex gap-3">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 flex items-center justify-center border border-dark-border rounded-lg text-gray-500 hover:text-accent hover:border-accent transition-all"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
