export type Section = { heading: string; body: string };

export type Entry = {
  title: string;
  subtitle: string;
  /** Dates, stack, place: the small line under the title. */
  meta: string;
  sections: Section[];
};

export type Stop = {
  id: string;
  /** Section name: the main heading everywhere. */
  label: string;
  /** The real Queens location, shown as the smaller subtitle. */
  place: string;
  /** Label on the shelter's LED board and the bus's next-stop display. */
  sign: string;
  /** Entries for sections that open as a list of cards (About and Contact have their own content). */
  entries: Entry[];
};

export const profile = {
  name: "Rakibul Alam",
  tagline: "Software engineer · Georgia Tech · Queens, NY",
  email: "Ralam32@gatech.edu",
  github: "https://github.com/Rakibula31",
  linkedin: "https://www.linkedin.com/in/rakibula",
  resume: "/Rakibul-Alam.pdf",
};

export const stops: Stop[] = [
  { id: "home", label: "Home", place: "Hillside Ave & 179th St", sign: "HILLSIDE AV / 179 ST", entries: [] },
  {
    id: "experience",
    label: "Experience",
    place: "Flushing Meadows – Unisphere",
    sign: "UNISPHERE",
    entries: [
      {
        title: "Capital One",
        subtitle: "Incoming software engineering intern",
        meta: "Summer 2027 · Technology Internship Program",
        sections: [
          {
            heading: "Next summer",
            body: "I'll join Capital One's Technology Internship Program as a software engineering intern.",
          },
        ],
      },
      {
        title: "IBM",
        subtitle: "Software engineering intern · Dependency Based Build",
        meta: "May – August 2026 · Java, Groovy, YAML",
        sections: [
          {
            heading: "Making build configuration faster",
            body: "Teams had to hand-edit YAML files to change build options. I extended zBuilder to accept custom command-line arguments so teams could pass those changes directly.",
          },
          {
            heading: "An estimated 15 minutes saved per build",
            body: "Across 350+ enterprise configurations, the change reduced manual configuration effort by 30%. It shipped in DBB 4.0.",
          },
          {
            heading: "Making results easier to inspect",
            body: "I extended JSON reporting with customizable HTML reports using AnyTypeRecords. The feature improved visibility across 10,000+ builds and also shipped in DBB 4.0.",
          },
          {
            heading: "Updating COBOL documentation",
            body: "I wrote scripts that identify changed code and regenerate only the relevant documentation sections, reducing AI token use.",
          },
        ],
      },
      {
        title: "University at Buffalo",
        subtitle: "Undergraduate researcher · Decision and Risk Lab",
        meta: "May – July 2025 · Python, Flask, JavaScript",
        sections: [
          {
            heading: "Exploring misinformation",
            body: "I connected interactive web views to Flask services so researchers could explore how misinformation spreads across networks of 5,000+ data points.",
          },
          {
            heading: "Mapping coverage",
            body: "I used Voronoi diagrams to model police response coverage near campus across five or more scenarios. I worked with two faculty members and three graduate researchers.",
          },
        ],
      },
      {
        title: "Computer Science TA",
        subtitle: "Teaching assistant · Python",
        meta: "February – May 2025 · University at Buffalo",
        sections: [
          {
            heading: "Teaching debugging",
            body: "I reviewed 250+ Python assignments, gave students feedback on code quality and worked through bugs with them one-on-one.",
          },
          {
            heading: "Working in teams",
            body: "I mentored student project teams on collaboration and introduced data science concepts.",
          },
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    place: "Flushing – Main St",
    sign: "FLUSHING / MAIN ST",
    entries: [
      {
        title: "ToroRise",
        subtitle: "Personal finance dashboard",
        meta: "Next.js · React · Supabase · Clerk · Plaid",
        sections: [
          {
            heading: "One view across accounts",
            body: "I built a dashboard to track spending, credit usage and financial health across 1,000+ transactions from three or more financial institutions.",
          },
          {
            heading: "From transactions to patterns",
            body: "I built AI-assisted analysis to highlight spending spikes, recurring expenses and opportunities to save across multiple months.",
          },
          {
            heading: "Behind the interface",
            body: "Clerk handles authentication. I used dynamic routing and more than ten reusable components to keep the dashboard responsive.",
          },
        ],
      },
      {
        title: "2D Platformer",
        subtitle: "Game engine · Physics and adaptive enemies",
        meta: "Java · Vector2D · SpriteGraphics",
        sections: [
          {
            heading: "Building the engine",
            body: "I split rendering, physics and entities into separate modules and built a custom rendering pipeline with vector math.",
          },
          {
            heading: "Enemy behavior",
            body: "I combined physics and event-driven movement for the player and five or more enemy types. Decision trees let enemies respond to changing game conditions, including invincibility.",
          },
        ],
      },
      {
        title: "Algebra for Growers",
        subtitle: "Interactive Algebra I tutor",
        meta: "Python · Tkinter",
        sections: [
          {
            heading: "Separating lessons from logic",
            body: "I built a desktop tutoring app with distinct modules for lesson content, application logic and session state. That lets me change what a lesson teaches without rewriting the interface.",
          },
        ],
      },
    ],
  },
  { id: "about", label: "About Me", place: "Jackson Heights – 74th St", sign: "JACKSON HTS / 74 ST", entries: [] },
  { id: "contact", label: "Contact", place: "Long Island City – Gantry Plaza", sign: "LIC / GANTRY PLAZA", entries: [] },
];

/** Old deep links keep working: they land on About Me. */
export const aliases: Record<string, string> = { courses: "about", activities: "about" };

export const tracks = [
  { song: "Passionfruit", artist: "Drake" },
  { song: "No Pole", artist: "Don Toliver" },
  { song: "Jungle", artist: "Drake" },
];
