export type HomeSocialLink =
  | { label: string; href: string }
  | { label: string; email: string };

export const introduction = {
  heading: "Hello, I'm Ayo.",
  paragraphs: [
    "I'm an Electronics and Computer Engineering student interested in understanding how things work and building things from scratch.",
    "I spend a lot of time exploring systems, backend engineering, and ideas that catch my attention. I enjoy experimenting with things and occasionally going down interesting rabbit holes.",
    "This is where I keep some of the things I build, write, and explore.",
    "Outside of that, I enjoy football, music, and going to the gym.",
  ],
};

export const homePortrait = {
  src: "/ayo-childhood.jpg",
  alt: "Ayo as a young child in a graduation gown",
  width: 1920,
  height: 1984,
  caption: "Five-year-old Ayo",
  ageIntro: "I've been on this earth for...",
};

export const homeSocialLinks: HomeSocialLink[] = [
  { label: "GitHub", href: "https://github.com/cgnito" },
  { label: "X", href: "https://x.com/ayoseed" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayoseed/" },
  { label: "Email", email: "abdulrahmon11052008@gmail.com" },
];

export const homeSubstack = {
  label: "Substack",
  href: "https://substack.com/@ayoseed",
  note: "Random thoughts, random writings, just me being me.",
};

