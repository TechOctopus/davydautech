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
  /** The back of the card: what opens when someone flips it on the desk. */
  details?: {
    paragraphs: string[];
    /** Short extras, shown as a list. */
    alsoIn?: string[];
    /** A video (mp4/webm in public/media) or an image. Videos play muted and loop. Width and
     * height keep the back from jumping while it loads. */
    media?: { kind: "video" | "image"; src: string; poster?: string; alt: string; width: number; height: number };
  };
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
    details: {
      paragraphs: [
        "Quirilo is an Overleaf-style LaTeX editor I built to write my master's thesis together with coding agents. Source and PDF sit side by side; double-click a line to find it in the PDF, or the PDF to jump back to the source.",
        "Everything compiles in the browser. pdfLaTeX, XeLaTeX or LuaLaTeX run as WebAssembly with Biber or BibTeX, the way latexmk would, and TeX Live's packages and fonts download the first time a document needs them. The hosting runs no compute at all.",
        "Claude Code and Codex connect through an MCP server and get the same tools I have: edit, compile, read sources, use git. Their cursor shows up in the editor, and every change they make stays marked until I accept or revert it.",
        "Sources turns the bibliography into a graph: where each paper is cited, notes per source, and for every citation the passages in the paper's PDF that match the sentence citing it.",
      ],
      alsoIn: [
        "GitHub import, pull, push, branches and revert",
        "Overleaf zip in, project zip out",
        "Share links to view or edit, with or without an account",
        "The last 150 versions of every file",
      ],
    },
  },
  {
    slug: "holtty",
    name: "Holtty",
    line: "A system monitor that draws your machine as twinkling dot-matrix graphs.",
    story:
      "A desktop app drawn on the GPU with GPUI, for macOS, Linux and Windows. Click a card to see which processes use the CPU, GPU or network, or what fills your disk. Each number comes from three operating systems that expose it in very different ways.",
    stack: ["Rust", "GPUI"],
    url: "https://holtty.davydautech.org",
    repo: "https://github.com/TechOctopus/holtty",
    image: "/holtty.png",
    featured: true,
    details: {
      media: { kind: "image", src: "/holtty.png", width: 1440, height: 900, alt: "Holtty on Linux: CPU, memory, GPU, temperature, storage and network as dot-matrix graphs" },
      paragraphs: [
        "Holtty is a system monitor for macOS, Linux and Windows. Six cards show the last ten minutes of CPU, memory, GPU, temperature, storage and network as twinkling dot-matrix graphs.",
        "It's written in Rust and drawn on the GPU with GPUI, the UI framework behind the Zed editor. A small command, holtty, prints every reading once, or as JSON.",
        "Each card opens a page: which processes use the CPU, the GPU or the network, what holds your memory, and what fills each disk, with buttons to clear caches and empty the trash. The hard part is that every one of these numbers comes from a different place on each operating system.",
        "With the system's reduce-motion setting on, nothing twinkles and the window is only redrawn when a reading arrives.",
      ],
    },
  },
  {
    slug: "fleet",
    name: "fleet",
    line: "One repository that sets up coding agents on every machine I use.",
    story:
      "Skills, MCP servers, settings and instructions for Claude Code and Codex live in git. Push to main and my laptop and home server pick it up within 15 minutes. Anything set by hand is never overwritten.",
    stack: ["Python", "launchd", "systemd"],
    featured: true,
    details: {
      paragraphs: [
        "Coding agents are configured per machine: skills, MCP servers, settings and global instructions, separately for Claude Code and for Codex. fleet keeps all of it in one git repository.",
        "Push to main and every machine picks the change up within 15 minutes, through launchd on macOS and a systemd timer or cron on Linux. Secrets stay in a local file on each machine and fill placeholders in the shared config.",
        "Settings are merged rather than replaced, anything configured by hand is never overwritten, and removing a skill from the repository removes it everywhere.",
        "Adding something takes one sentence to an agent, \"add this to fleet\": a fleet skill knows the layout and pushes the change.",
      ],
    },
  },
  {
    slug: "home-server",
    name: "Brainhome",
    line: "An old laptop that never sleeps, run from my phone.",
    story:
      "A dashboard for my home server: live readings, a terminal in the browser, system updates, backups, and a switch that turns off the laptop's screen and keyboard so it runs as a server. Only my own devices on Tailscale can open it.",
    stack: ["Node", "WebSocket", "systemd", "Tailscale"],
    featured: true,
    details: {
      paragraphs: [
        "Brainhome is an old laptop that now works as my home server, running coding agents, local AI models and backups. Its dashboard is how I look after it, usually from my phone.",
        "The status page shows CPU, memory, GPU, temperature, storage and network. There's a real terminal in the browser, a page for system updates, the state of the daily Quirilo backup, readings from a Raspberry Pi, and a switch for the local AI models.",
        "Server mode turns off the built-in screen, keyboard and touchpad and keeps the machine from ever sleeping. Laptop mode brings them back, and a reboot always restores the laptop, so a mistake can't lock me out.",
        "Nothing listens on the open internet. Tailscale handles HTTPS and tells the dashboard who is asking; every page, action and terminal requires my identity, and the few root actions go through helpers that accept only a fixed list of commands.",
      ],
    },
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
    details: {
      media: { kind: "image", src: "/media/nehnutelnosti-alt.jpg", width: 1440, height: 900, alt: "Listings in Bratislava, each with public-transport times to two places, next to a map of prices" },
      paragraphs: [
        "I built it while looking for a flat in Bratislava. It's an alternative front end for nehnutelnosti.sk that puts the two things I cared about on every listing: how long the commute takes, and what the rent really costs.",
        "Add your places, like work or family, and each listing shows door-to-door public-transport time with lines and transfers, from the open Transitous routing API. Click a time to draw the route on the map.",
        "Energy and service charges are read from the listing's structured data or parsed out of free text in Slovak, so a price reads 1 100 € (800 € + 300 €). Values found in free text are marked as approximate.",
        "Everything is cached in SQLite, and requests to the portal go through a polite queue with a daily budget. The demo is a static snapshot of about 40 listings.",
      ],
      alsoIn: ["Photo carousel on every listing", "Price history and bumped dates", "Favourites, hidden listings and notes", "Light and dark themes"],
    },
  },
  {
    slug: "aetherveil",
    name: "Aetherveil",
    line: "An open-world action RPG in WebGPU, with online co-op.",
    story: "Climbing, gliding, elemental combat and a day–night cycle in the browser, with a Node co-op server friends join over the local network.",
    stack: ["WebGPU", "Node"],
    details: {
      paragraphs: [
        "Aetherveil is an original open-world action RPG. It runs in any browser with WebGPU, on the Shallot engine, and as a macOS app.",
        "You lead a party of four characters, each tied to an element, switch between them mid-fight and chain elemental reactions while clearing camps across a valley with a full day and night cycle.",
        "You can climb any cliff, glide on rising wind, swim, and plunge-attack from the air. Friends on the same network join through a co-op server that the game hosts itself.",
      ],
    },
  },
  {
    slug: "bord",
    name: "Bord",
    line: "An infinite canvas of things worth keeping, searchable by meaning.",
    story: "A research bot saves what I react to. Search mixes exact words with local embeddings, so an English query finds a Russian video.",
    stack: ["Node", "React", "SQLite", "EmbeddingGemma"],
    details: {
      paragraphs: [
        "Bord is an infinite canvas of things worth keeping. When I react with a heart or a fire to a reply from my research bot in Telegram, the bot saves the source, its findings and any media to the board.",
        "Related items gather into districts. Zoomed out, each district is a stack of covers; zoom in or click one to see its cards, and drag cards between districts.",
        "Search mixes exact words, through SQLite full-text search, with meaning, through EmbeddingGemma running on the CPU inside the server. \"How to promote an app\" finds a Russian video about app marketing, and nothing leaves the machine.",
        "Agents use it too, through a small command-line tool that searches the board and adds to it.",
      ],
    },
  },
  {
    slug: "display-core",
    name: "display-core",
    line: "A C library for a 128×128 screen on a Raspberry Pi 5.",
    story: "Text, shapes and animations over SPI, talking to Linux directly with no GPIO libraries.",
    stack: ["C", "Raspberry Pi", "SPI"],
    details: {
      paragraphs: [
        "display-core is a small C library that draws text, shapes and animations on a 1.44-inch, 128×128 ST7735R screen wired to a Raspberry Pi 5.",
        "It talks to Linux directly, with no Python and no GPIO libraries, and the wiring table in the README is the whole setup.",
        "The demo cycles through a colour test, animated plasma, a starfield and a rotating cube, switching scenes every six seconds.",
      ],
    },
  },
  {
    slug: "timeless",
    name: "Timeless",
    line: "Your friends' local time on a world map.",
    story: "A clickable prototype of an iPhone app idea, with real time zones and the live day–night line.",
    stack: ["React", "TypeScript"],
    repo: "https://github.com/TechOctopus/timeless",
    details: {
      paragraphs: [
        "Timeless is an idea for an iPhone app: see your friends on a world map with their local time, get a notification when one of them changes time zone, and keep their clocks on your lock screen.",
        "This is the clickable prototype I made to try it: sign-up, finding friends, the map with time-zone bands and the real day–night line, notifications and lock-screen widgets. The times are real and follow daylight saving; the people are made up.",
        "On a desktop it runs inside an iPhone frame, with a demo panel for triggering notifications.",
      ],
    },
  },
];

export const featured = projects.filter((p) => p.featured);
export const more = projects.filter((p) => !p.featured);
