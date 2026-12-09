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
    source: "https://github.com/TechOctopus/davydautech",
  },
};

// Newest first. Dates stay out until I fill them in.
export const timeline = [
  {
    slug: "work-zurich",
    what: "Frontend developer",
    where: "Zurich Insurance",
    when: "", // TODO
    note: "Front ends for a global insurer, from the Slovak office.", // TODO: say it in your own words
    details: [
      // TODO: what you work on, in a sentence or two you're happy to make public.
      "I'm a frontend developer at Zurich Insurance, working from Slovakia.",
    ],
  },
  {
    slug: "work-thesis",
    what: "Master's thesis",
    where: "Faculty of Informatics and Information Technologies, STU Bratislava",
    when: "", // TODO
    note: "A lab for human–machine interaction in connected automated mobility: CARLA driving simulation co-simulated with ns-3 networking.",
    details: [
      "My master's thesis at the Faculty of Informatics and Information Technologies of STU in Bratislava: a laboratory for human–machine interaction in connected automated mobility.",
      "Part of it is a co-simulation that couples the CARLA driving simulator with the ns-3 network simulator and keeps them in sync, so vehicles in CARLA can talk to each other over a simulated network.",
      "I wrote it in Quirilo, the editor on this desk.",
    ],
    repo: "https://github.com/TechOctopus/carla-ns3-co-simulation",
  },
];
