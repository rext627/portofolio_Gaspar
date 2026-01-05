import { Goal, Persona, Project, projects } from "@/data/projects";

function scoreProject(p: Project, persona: Persona, goal: Goal) {
  let s = 0;

  // cocok persona
  if (p.roles.includes(persona)) s += 4;

  // cocok goal
  if (p.goals.includes(goal)) s += 4;

  // bonus: tag yang mengindikasikan “keren” buat persona tertentu
  const tags = p.tags.join(" ").toLowerCase();

  if (persona === "HR") {
    if (p.highlights.length >= 3) s += 2;
    if (tags.includes("dashboard") || tags.includes("refactor")) s += 1;
  }

  if (persona === "Client") {
    if (
      tags.includes("web app") ||
      tags.includes("auth") ||
      tags.includes("mysql")
    )
      s += 2;
  }

  if (persona === "Dev") {
    if (tags.includes("next.js") || tags.includes("refactor")) s += 2;
  }

  return s;
}

export function recommendProjects(persona: Persona, goal: Goal, limit = 3) {
  const ranked = [...projects]
    .map((p) => ({ p, s: scoreProject(p, persona, goal) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map(({ p }) => ({
      ...p,
      reason:
        persona === "HR"
          ? "Menunjukkan impact, kerapian struktur, dan hasil yang bisa diukur."
          : persona === "Client"
          ? "Paling relevan untuk kebutuhan bisnis & implementasi nyata."
          : "Menarik secara teknis dan clean implementation.",
    }));

  return ranked;
}
