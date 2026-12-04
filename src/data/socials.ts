export type SocialLink =
  | { label: string; href: string }
  | { label: string; email: string };

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/cgnito" },
  { label: "X", href: "https://x.com/ayoseed" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayoseed/" },
  { label: "Email", email: "abdulrahmon11052008@gmail.com" },
];
