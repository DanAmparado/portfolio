export type Project = {
  name: string;
  description: string;
  stack: string[];
  repo: string;
  demo?: string;
  api?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    name: "Nosso Sangue",
    description: "Multiplatform blood donation platform connecting donors, blood centers, and IoT cold-chain sensors.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "React Native", "ESP32"],
    repo: "https://github.com/DanAmparado/Projeto_semestre_4",
    demo: "https://nosso-sangue.vercel.app/",
    api: "https://nosso-sangue-api.onrender.com/docs",
    highlight: "REST API documented with OpenAPI, Row Level Security, real-time monitoring, deployed on Render + Vercel.",
  },
  {
    name: "E-DUCA",
    description: "Full-stack platform aimed at democratizing access to education.",
    stack: ["React", "Node.js", "Express", "Prisma", "MongoDB", "JWT"],
    repo: "https://github.com/DanAmparado/e-duca-semestre-3",
    highlight: "Authentication flow, admin dashboard, CRUD, database seeding, separated frontend/backend.",
  },
  {
    name: "VIO Web",
    description: "Collaborative TypeScript project developed during the 4th semester.",
    stack: ["TypeScript", "Web"],
    repo: "https://github.com/DanAmparado/vio-web",
  },
  {
    name: "Pousada App",
    description: "Cloud-oriented application exploring infrastructure and deployment concepts.",
    stack: ["JavaScript", "Cloud"],
    repo: "https://github.com/DanAmparado/pousada-app",
  },
  {
    name: "Projeto Atendimento",
    description: "Frontend technical challenge built for a real hiring process.",
    stack: ["TypeScript", "Frontend"],
    repo: "https://github.com/DanAmparado/projeto_atendimento",
  },
  {
    name: "Agenda Contatos",
    description: "Project focused on version control and CI/CD automation workflows.",
    stack: ["JavaScript", "CI/CD"],
    repo: "https://github.com/DanAmparado/agenda-contatos",
  },
];
