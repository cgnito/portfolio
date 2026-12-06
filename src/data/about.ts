export type AboutSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type AboutGoals = {
  heading: string;
  items: string[];
};

export const aboutPage = {
  label: "ABOUT / 03",
  heading: "My name is Ayo.",
  introduction: [
    "Hi, I'm Ayo, an Electronics and Computer Engineering student at Lagos State University, Nigeria.",
    "I really love engineering, building things, and understanding how things work. I'm naturally curious, and I enjoy learning about the things that interest me, experimenting with ideas, and figuring things out for myself.",
    "I'm interested in being at the forefront of technology. I want to contribute to its advancement through engineering, research, and building things that can make human life better. I'm particularly interested in the intersection of backend engineering, systems, and AI.",
  ],
  sections: [
    {
      id: "outside-engineering",
      heading: "Outside engineering",
      paragraphs: [
        "There's more to me than engineering. I love music and football, I enjoy working out, and I value spending time with people. I especially enjoy meaningful conversations and getting to know how other people think.",
        "I've also been trying to explore art more. It's a side of myself I've neglected for a while, and I want to make more room for creativity and expression. I don't want my entire life to revolve around engineering. I want to keep exploring different interests and enjoy the process of becoming a more well-rounded person.",
      ],
    },
  ],
  goals: {
    heading: "A few things I hope to do in 2027.",
    items: [
      "Get the opportunity to work at an ambitious startup, ideally a YC-backed company working on AI engineering or related technology.",
      "Organise 12 tech outreach visits during the year, starting with primary and secondary schools around the Epe community, to introduce younger students to technology and engineering.",
      "Make more room for personal growth, meaningful relationships, and the people who matter to me.",
      "Explore art and creative expression more intentionally, instead of continually putting that side of myself aside.",
    ],
  },
} satisfies {
  label: string;
  heading: string;
  introduction: string[];
  sections: AboutSection[];
  goals: AboutGoals;
};
