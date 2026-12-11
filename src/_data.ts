const ascii = `Yokusu , Watashi no Portfolio 👋🏼`;

export const resume = {
  name: "Saad",
  ascii,

  location: "Casablanca, Morocco",
  locationLink: "https://www.google.com/maps/place/Casablanca",

  about:
    "I’m a <strong>Computer Science student</strong> , interested in <strong>software</strong>, <strong>systems</strong>, and understanding how things work under the hood.",

  languagesSummary:
  "Currently learning <strong>TypeScript</strong> and <strong>Pyhton</strong>, with a focus on building solid programming fundamentals.",
 
  runtimesSummary:
  "Messing around with <strong>Node.js</strong> and <strong>Deno</strong> when I feel like building something.",
  
skills: [
  "JavaScript",
  "TypeScript",
  "Python",
  "Git",
  "Linux",
  "Networking",
  "Computer Architecture",
  "Algorithms & Data Structures"
  ],

  contact: {
  email: "saadxe8@gmail.com",
  social: {
    GitHub: {
      name: "GitHub",
      url: "https://github.com/nv8v",
    },
    Linkedin: {
      name: "Linkedin",
      url: "www.linkedin.com/in/saadelmanyani",
      },
    },
  },

  resumeLink: "./documents/resume.pdf",

  futurePlans:
  "Exploring <strong>Networks</strong>,<strong>Artificial Intelligence</strong>, <strong>Computer Systems</strong> , while slowly going deeper down the rabbit hole and improving my programming skills.",

  projects: [
  {
    title: "Balagh",
    active: true,
    description:
      "A civic reporting platform for Casablanca. Helping residents report urban issues such as damaged roads, broken streetlights, and waste through photo-based reports, location tracking, and a public map.",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/nv8v/Balagh",
      },
      {
        name: "Live Demo",
        url: "https://nv8v.github.io/Balagh/",
      },
    ],
  },
],
} as const;

declare global {
  namespace Lume {
    interface Data {
      resume: typeof resume;
    }
  }
}
