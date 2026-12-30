// ============================================================
// Everything about you lives here: home page, Experience, About.
// The list of projects and research is in work.ts.
// The full page for each piece is in pages/.
// ============================================================

export const site = {
  name: "Gage Boyd",
  description:
    "Mathematics and computer science student at Northern Arizona University. Machine learning research, software, hardware and mathematics.",
  // A square photo in /public, or null to show the initials instead.
  portrait: "/gage-boyd.jpg" as string | null,
  initials: "GB",
  synopsis:
    "I study mathematics and computer science at Northern Arizona University. I like hard problems, and I’ve gone after them in a research lab, on a $16M construction project, and in competition.",
  // The rows on the home page. The Research row is filled in from work.ts.
  facts: [
    ["Degrees", "B.S. Mathematics, B.S. Computer Science"],
    ["GPA", "3.63, Dean’s List"],
    ["Graduating", "May 2029"],
    ["Looking for", "Internships in software, machine learning and hardware"],
  ] as [string, string][],
  factsAfterResearch: [
    ["Recently", "Top 220 of 4,012 in the Jump Trading Probability Cup"],
    ["Off the clock", "Chess, poker, MMA, long novels"],
  ] as [string, string][],
  links: {
    resume: "/Gage-Boyd-Resume.pdf",
    email: "mailto:gagewboyd@gmail.com",
    linkedin: "https://www.linkedin.com/in/gage-boyd-9078063bb/",
    github: "https://github.com/gageinthecage",
  },
};

export type Job = {
  when: string;
  title: string;
  place: string;
  points: string[];
  link?: { slug: string; label: string }; // a piece from work.ts
};

export const experience: Job[] = [
  {
    when: "May 2026 to now",
    title: "Machine Learning Research Assistant",
    place: "UQLID Lab, Northern Arizona University",
    points: [
      "Compared nine families of models for predicting which vibrations a material blocks: neural networks, Gaussian processes, boosted trees, random forests and others, all scored on the same five splits and the same 1,000 held-out designs.",
      "Cut the error on the gap’s center 11.8% below the lab’s starting network with an ensemble of five, and its median error 25%.",
      "Traced what error was left to one cause. About 4% of designs land on the wrong branch, where the answer jumps from one gap to another, and those few designs dominate the total.",
      "Checked whether the models knew when they were wrong. Ranges meant to hold 95% of the time held 90%, so they need calibrating before anyone relies on them.",
    ],
    link: { slug: "lattices", label: "See the research" },
  },
  {
    when: "Summer 2026",
    title: "Project Engineer Intern",
    place: "Achen-Gardner Construction, Phoenix",
    points: [
      "Tracked quantities and drafted submittals, purchase orders, subcontracts, RFIs and letters of intent for a $16M public intersection project.",
      "Checked vendor submittals against the approved materials lists and caught more than 10 mismatches before anything was bought.",
      "Drew traffic control plans in Bluebeam and AutoCAD, and drafted guaranteed maximum price submittals for the City of Buckeye.",
    ],
    link: { slug: "civilflow", label: "CivilFLOW, software for this kind of paperwork" },
  },
];

export const cup = {
  when: "2026",
  title: "Jump Trading Probability Cup",
  place: "Top 220 of 4,012, the top 5.5%",
  text: "An open contest in putting probabilities on real events, ranked by accuracy over a season. I started from market odds, took out the bookmaker’s margin, and pushed the consensus further from 50% where it was too timid.",
  rank: 220,
  field: 4012,
};

export const tools: [string, string][] = [
  ["Languages", "Python, C++, SQL, Java, JavaScript, TypeScript, MATLAB"],
  ["Machine learning", "PyTorch, scikit-learn, pandas, NumPy"],
  ["Building and shipping", "React, Next.js, FastAPI, Docker, Linux, Git, Arduino"],
];

export const about = {
  opening:
    "Wrestling taught me unforgettable life lessons: discipline, grit, determination, and loss.",
  sections: [
    {
      title: "Fighting",
      text: [
        "The serenity you get from putting your all into something is unforgettable. I aspire to treat all my ventures the way I did wrestling, BJJ, and Muay Thai. Regardless of loss or victory, the sport of fighting is good for body, mind, and soul.",
      ],
    },
    {
      title: "Poker",
      text: [
        "Poker takes a certain degree of luck. Many people point to that and say it makes it a lesser game than chess. I’d argue the exact opposite. Managing luck, knowing when to bet on it and when to bet against it, is as close to life as one game can get.",
      ],
    },
    {
      title: "Chess",
      text: [
        "Six distinct pieces on a 64-square board, yet it embodies the highest form of intelligence, creativity, and problem solving.",
      ],
    },
    {
      title: "Books",
      text: [
        "Literature is as human as a thing can be: something that comes purely from the fibers of one’s being and, read by different people, can carry vastly different meanings.",
      ],
      books: [
        "Blood Meridian",
        "The Count of Monte Cristo",
        "Dune",
        "The Lord of the Rings",
        "A Game of Thrones",
      ],
    },
  ] as { title: string; text: string[]; books?: string[] }[],
};
