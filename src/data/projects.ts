export type Project = {
  slug: string;
  name: string;
  /** One line: what it is, in plain words. */
  line: string;
  /** Two or three sentences: what it does and what was hard. */
  story: string;
  stack: string[];
  /** Where to see it. Private code is fine; the story is public. */
  url?: string;
  repo?: string;
  image?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "quirilo",
    name: "Quirilo",
    line: "A LaTeX editor on the web where coding agents write with you.",
    story:
      "Source and PDF side by side, compiled in the browser with TeX Live running as WebAssembly, so hosting costs nothing. Claude Code and Codex connect over MCP: you see their cursor, and every change they make waits for you to accept or revert it.",
    stack: ["TypeScript", "WebAssembly", "MCP", "GitHub API"],
    url: "https://quirilo.davydautech.org",
    featured: true,
  },
  {
    slug: "holtty",
    name: "Holtty",
    line: "A system monitor that draws your machine as twinkling dot-matrix graphs.",
    story:
      "A desktop app drawn on the GPU with GPUI, for macOS, Linux and Windows. Click a card to see which processes use the CPU, GPU or network, or what fills your disk. Each number comes from three operating systems that expose it in very different ways.",
    stack: ["Rust", "GPUI"],
    repo: "https://github.com/TechOctopus/holtty",
    image: "/holtty.png",
    featured: true,
  },
  {
    slug: "fleet",
    name: "fleet",
    line: "One repository that sets up coding agents on every machine I use.",
    story:
      "Skills, MCP servers, settings and instructions for Claude Code and Codex live in git. Push to main and my laptop and home server pick it up within 15 minutes. Anything set by hand is never overwritten.",
    stack: ["Python", "launchd", "systemd"],
    featured: true,
  },
  {
    slug: "home-server",
    name: "Brainhome",
    line: "An old laptop that never sleeps, run from my phone.",
    story:
      "A dashboard for my home server: live readings, a terminal in the browser, system updates, backups, and a switch that turns off the laptop's screen and keyboard so it runs as a server. Only my own devices on Tailscale can open it.",
    stack: ["Node", "WebSocket", "systemd", "Tailscale"],
    featured: true,
  },
  {
    slug: "nehnutelnosti-alt",
    name: "nehnutelnosti-alt",
    line: "Flat hunting in Bratislava, sorted by how long the tram takes.",
    story:
      "An alternative front end for the Slovak real-estate portal. Each listing shows public-transport time to the places you care about and the real monthly price, with energy costs parsed out of free-text descriptions.",
    stack: ["Node", "SQLite", "MapLibre"],
    url: "https://techoctopus.github.io/nehnutelnosti-alt/",
    repo: "https://github.com/TechOctopus/nehnutelnosti-alt",
  },
  {
    slug: "aetherveil",
    name: "Aetherveil",
    line: "An open-world action RPG in WebGPU, with online co-op.",
    story: "Climbing, gliding, elemental combat and a day–night cycle in the browser, with a Node co-op server friends join over the local network.",
    stack: ["WebGPU", "Node"],
  },
  {
    slug: "bord",
    name: "Bord",
    line: "An infinite canvas of things worth keeping, searchable by meaning.",
    story: "A research bot saves what I react to. Search mixes exact words with local embeddings, so an English query finds a Russian video.",
    stack: ["React", "SQLite", "Embeddings"],
  },
  {
    slug: "display-core",
    name: "display-core",
    line: "A C library for a 128×128 screen on a Raspberry Pi 5.",
    story: "Text, shapes and animations over SPI, talking to Linux directly with no GPIO libraries.",
    stack: ["C", "Raspberry Pi"],
  },
  {
    slug: "timeless",
    name: "Timeless",
    line: "Your friends' local time on a world map.",
    story: "A clickable prototype of an iPhone app idea, with real time zones and the live day–night line.",
    stack: ["React", "TypeScript"],
    repo: "https://github.com/TechOctopus/timeless",
  },
];

export const featured = projects.filter((p) => p.featured);
export const more = projects.filter((p) => !p.featured);
