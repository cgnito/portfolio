export type AboutSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export const aboutPage = {
  label: "ABOUT / 03",
  heading: "A little about me.",
  introduction: [
    "I'm Ayo, an Electronics and Computer Engineering student at Lagos State University, Nigeria.",
    "I like learning. A lot. I'm the kind of person who gets curious about something and wants to understand how it works, what happens underneath, and whether I can build it myself.",
    "That curiosity is a big part of why I enjoy engineering. I'm interested in backend development, systems, AI infrastructure, and computers in general. I like building things from scratch, experimenting with ideas, and learning by doing. Some of my projects start with a genuine question, others start with a random thought that refuses to leave my head.",
  ],
  sections: [
    {
      id: "beyond-engineering",
      heading: "Beyond engineering",
      paragraphs: [
        "But I don't want everything I do to revolve around engineering.",
        "I enjoy writing, exploring ideas, making things, and expressing myself creatively. I've been getting back into drawing and exploring visual storytelling too. Sometimes I just want to make something because I find it interesting, not because it solves a technical problem or adds something to my résumé.",
        "I also enjoy football, movies, humour, and the little random things that make everyday life interesting.",
      ],
    },
    {
      id: "a-thought-i-keep-coming-back-to",
      heading: "A thought I keep coming back to",
      paragraphs: [
        "I have a lot of interests and probably more ideas than I can keep up with. I'm still figuring things out, and I like that. I want to keep learning, keep exploring, and most importantly, enjoy the things I choose to spend my time doing.",
        "I don't want to be so focused on what comes next that I forget to enjoy what I'm doing right now.",
      ],
    },
  ],
  closing: "Still learning. Still making things. Still figuring it out.",
} satisfies {
  label: string;
  heading: string;
  introduction: string[];
  sections: AboutSection[];
  closing: string;
};
