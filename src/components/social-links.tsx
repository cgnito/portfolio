import { socialLinks } from "@/data/socials";

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${className}`}
    >
      {socialLinks.map((link) => (
        <li key={link.label}>
          {link.href ? (
            <a
              href={link.href}
              className="text-muted underline decoration-border transition-colors hover:text-foreground hover:decoration-accent"
            >
              {link.label}
            </a>
          ) : (
            <span className="text-muted">{link.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
