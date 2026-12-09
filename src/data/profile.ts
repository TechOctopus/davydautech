// Everything the site says about me lives here and in projects.ts.
// Lines marked TODO need a real value before the site goes public.

export const profile = {
  name: "Heorhi Davydau",
  handle: "TechOctopus",
  location: "Slovakia",
  role: "Software engineer",
  dayJob: { title: "Frontend developer", company: "Zurich Insurance" },
  summary:
    "I build software end to end: web apps, a Rust desktop app, games, and tools that let coding agents work next to people. By day I'm a frontend developer at Zurich Insurance.",
  languages: ["TypeScript", "Rust", "Go", "Python", "C"],
  links: {
    github: "https://github.com/TechOctopus",
    linkedin: "", // TODO
    email: "", // TODO: which address should be public?
  },
};

// Newest first. Dates stay out until I fill them in.
export const timeline = [
  {
    what: "Frontend developer",
    where: "Zurich Insurance",
    when: "", // TODO
    note: "Front ends for a global insurer, from the Slovak office.", // TODO: say it in your own words
  },
  {
    what: "Master's thesis",
    where: "Faculty of Informatics and Information Technologies, STU Bratislava",
    when: "", // TODO
    note: "A lab for human–machine interaction in connected automated mobility: CARLA driving simulation co-simulated with ns-3 networking.",
  },
];
