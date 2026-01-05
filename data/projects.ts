export type Persona = "HR" | "Client" | "Dev";
export type Goal = "Hiring" | "Build MVP" | "Improve UI" | "Scale";

export type Project = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  roles: Persona[];
  goals: Goal[];
  highlights: string[];
  link?: string;
  github?: string;
  screenshots?: string[]; // path di /public/projects/...
};

export const projects: Project[] = [
  {
    id: "enterprise-dashboard",
    title: "Enterprise Dashboard (Banking feel)",
    desc: "Dashboard admin modern dengan metric cards, tabel, filter, dan UX enterprise.",
    tags: ["Dashboard", "UI", "Next.js", "Tailwind"],
    roles: ["HR", "Client", "Dev"],
    goals: ["Improve UI", "Scale", "Hiring"],
    highlights: ["UI rapi enterprise", "Komponen reusable", "KPI mudah dibaca"],
    link: "/projects/enterprise-dashboard",
  },
  {
    id: "booking-futsal",
    title: "Booking Futsal Web App",
    desc: "Sistem booking: jadwal, admin panel, laporan, autentikasi.",
    tags: ["Web App", "Next.js", "MySQL", "Auth"],
    roles: ["Client", "Dev"],
    goals: ["Build MVP", "Scale"],
    highlights: [
      "Booking otomatis",
      "Admin panel",
      "Mengurangi bentrok jadwal",
    ],
    link: "/projects/booking-futsal",
  },
  {
    id: "ci3-modernization",
    title: "CI3 Legacy Modernization",
    desc: "Refactor struktur & upgrade UI tanpa mengubah core backend.",
    tags: ["CodeIgniter 3", "PHP", "Refactor", "UI"],
    roles: ["HR", "Dev"],
    goals: ["Improve UI", "Scale", "Hiring"],
    highlights: ["Lebih maintainable", "UI naik level", "Bug mudah dilacak"],
    link: "/projects/ci3-modernization",
  },
];
