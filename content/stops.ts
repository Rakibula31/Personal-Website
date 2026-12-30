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
  label: string;
  /** Short line shown in the "Where to?" menu. */
  blurb: string;
  /** Label on the bus shelter sign. */
  sign: string;
  /** Name of the place, shown on arrival. */
  place: string;
  /** One line shown on arrival, nudging the visitor to look around. */
  welcome: string;
  /** Overlay tint applied to the street at this stop. */
  tint: string | null;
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

export const about = {
  heading: "Hi, I'm Rakibul",
  paragraphs: [
    "I'm from Queens, New York, and I study Mathematics and Computing at Georgia Tech (May 2028).",
    "This summer I interned at IBM on the Dependency Based Build team, and next summer I'll be a software engineering intern at Capital One. Before that I did research and TA work at the University at Buffalo.",
    "I like building things that are fast, careful and a little bit playful. Away from the keyboard you'll find me hiking, playing pickup basketball or pickleball, or cooking dim bhuna.",
  ],
  facts: [
    ["From", "Queens, New York"],
    ["Studying", "Mathematics & Computing, Georgia Tech"],
    ["Graduating", "May 2028"],
    ["Next up", "Capital One, Summer 2027"],
  ] as [string, string][],
};

export const stops: Stop[] = [
  {
    id: "home",
    label: "Home",
    blurb: "Home · Jamaica, Queens",
    sign: "JAMAICA",
    place: "Jamaica, Queens",
    welcome: "Home sweet Queens. Click the kid, the pigeons, or the tablet.",
    tint: null,
    entries: [],
  },
  {
    id: "experience",
    label: "Experience",
    blurb: "Capital One, IBM, Buffalo",
    sign: "DOWNTOWN",
    place: "Downtown",
    welcome: "Take a look around. Glowing buildings open the stories inside.",
    tint: "#ff9d4a",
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
    blurb: "ToroRise, game engine, tutoring app",
    sign: "ARCADE",
    place: "The Arcade",
    welcome: "Insert curiosity. Each machine is a project.",
    tint: "#4ad6c1",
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
  {
    id: "courses",
    label: "Courses",
    blurb: "Math & Computing at Georgia Tech",
    sign: "GA TECH",
    place: "Georgia Tech",
    welcome: "Wander the quad. Signs, the tower and the notebook are clickable.",
    tint: "#ff6fa8",
    entries: [
      {
        title: "Applied Combinatorics",
        subtitle: "Graphs, counting and generating functions",
        meta: "Georgia Tech",
        sections: [
          {
            heading: "Route planning",
            body: "A bus network makes a good graph. Stops become vertices and connections become edges. I studied graph coloring, paths and ways to count possibilities.",
          },
        ],
      },
      {
        title: "Computer Organization",
        subtitle: "LC-3, C and memory",
        meta: "Georgia Tech",
        sections: [
          {
            heading: "Under the hood",
            body: "I worked with assembly, stack frames, pointers and the way a computer represents data in memory.",
          },
        ],
      },
      {
        title: "Data Structures & Algorithms",
        subtitle: "Trees, graphs and search",
        meta: "Georgia Tech",
        sections: [
          {
            heading: "Finding a path",
            body: "I studied graph traversal, shortest paths and how the choice of data structure affects running time.",
          },
        ],
      },
      {
        title: "More coursework",
        subtitle: "Mathematics and Computing · May 2028",
        meta: "Georgia Tech",
        sections: [
          {
            heading: "Mathematics",
            body: "Differential Equations, Linear Algebra and Foundations of Mathematics & Computing.",
          },
          { heading: "Programming", body: "Object-Oriented Programming." },
        ],
      },
    ],
  },
  {
    id: "activities",
    label: "Activities",
    blurb: "Hiking, sports and cooking",
    sign: "THE PARK",
    place: "The Park",
    welcome: "Off the clock. Hoops, nets, trails and a picnic table.",
    tint: "#7bd65a",
    entries: [
      {
        title: "Hiking",
        subtitle: "From Guatemala to Yosemite",
        meta: "Clouds Rest · Yosemite",
        sections: [
          {
            heading: "A few favorite trails",
            body: "I love hiking. My trips have taken me up Acatenango in Guatemala, across Old Rag in Virginia and out to Clouds Rest in Yosemite.",
          },
        ],
      },
      {
        title: "Basketball",
        subtitle: "Pickup games in Queens",
        meta: "Basketball · Queens",
        sections: [
          {
            heading: "On the court",
            body: "I love playing pickup back home in Queens. I'm working on my conditioning so I can keep running late in a game.",
          },
        ],
      },
      {
        title: "Pickleball",
        subtitle: "Another reason to get outside",
        meta: "Pickleball",
        sections: [
          {
            heading: "Between games",
            body: "I also like to fit in some pickleball when I get the chance.",
          },
        ],
      },
      {
        title: "Cooking",
        subtitle: "Dim bhuna, steak and more",
        meta: "From my kitchen",
        sections: [
          {
            heading: "What I cook",
            body: "One of my go-to meals is dim bhuna with rice. I also like experimenting with the sear on a shell steak.",
          },
        ],
      },
    ],
  },
];

export const tracks = [
  { song: "Passionfruit", artist: "Drake" },
  { song: "No Pole", artist: "Don Toliver" },
  { song: "Jungle", artist: "Drake" },
];
