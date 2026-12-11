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
    LinkedIn: {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/saadelmanyani/",
    },
  },
},


  resumeLink: "./documents/resume.pdf",

  futurePlans:
  "Exploring <strong>Networks</strong>, <strong>Artificial Intelligence</strong>, <strong>Computer Systems</strong>, while slowly going deeper down the rabbit hole and improving my programming skills.",

  projects: [
  {
  title: "Balagh",
  active: true,
  description: "Making urban issues easier to report, track, and resolve.",
  links: [
    {
      type: "GitHub",
      href: "https://github.com/nv8v/Balagh",
    },
    {
      type: "Live Demo",
      href: "https://nv8v.github.io/Balagh/",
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
