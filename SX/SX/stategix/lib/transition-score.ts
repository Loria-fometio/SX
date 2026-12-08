export type TransitionScore = {
  total: number;
  label: string;
  breakdown: { label: string; points: number; maximum: number }[];
};

type TransitionPayload = Record<string, unknown> & {
  age?: unknown;
  yearsExperience?: unknown;
  responsibility?: unknown;
  currentSituation?: unknown;
  monetizableProject?: unknown;
  transitionDirection?: unknown;
  transitionDirectionOther?: unknown;
  transferableSkills?: unknown;
};

const responsibilityPoints: Record<string, number> = {
  "top-management": 15,
  "senior-management": 13,
  "division-head": 11,
  "service-head": 9,
  "experienced-staff": 7,
  other: 4,
};

export function scoreTransition(payload: TransitionPayload): TransitionScore {
  const age = Number(payload.age) || 0;
  const yearsExperience = Number(payload.yearsExperience) || 0;
  const responsibility = typeof payload.responsibility === "string" ? payload.responsibility : "";
  const situation = typeof payload.currentSituation === "string" ? payload.currentSituation : "";
  const project = typeof payload.monetizableProject === "string" ? payload.monetizableProject : "";
  const directions = Array.isArray(payload.transitionDirection)
    ? payload.transitionDirection.filter((value): value is string => typeof value === "string")
    : [];
  const specificDirections = directions.filter((value) => value !== "all-above");
  const skills = typeof payload.transferableSkills === "string"
    ? payload.transferableSkills.split(/\r?\n|,|;|\s+et\s+/i).map((skill) => skill.trim()).filter(Boolean).length
    : 0;

  const directionPoints = directions.includes("all-above")
    ? 6
    : specificDirections.length === 1
      ? 10
      : specificDirections.length > 1
        ? 8
        : payload.transitionDirectionOther ? 6 : 0;
  const breakdown = [
    { label: "Âge cible (45 ans et plus)", points: age >= 45 ? 15 : 0, maximum: 15 },
    { label: "Expérience (20 ans et plus)", points: Math.min(Math.max(yearsExperience, 0), 20), maximum: 20 },
    { label: "Niveau de responsabilité", points: responsibilityPoints[responsibility] ?? 0, maximum: 15 },
    { label: "Situation de transition", points: situation === "preparing-retirement" ? 10 : situation === "active" ? 8 : situation === "other" ? 4 : 0, maximum: 10 },
    { label: "Projet ou offre monétisable", points: project === "yes" ? 15 : project === "no" ? 8 : project === "other" ? 5 : 0, maximum: 15 },
    { label: "Clarté de la direction choisie", points: directionPoints, maximum: 10 },
    { label: "Compétences transférables citées", points: Math.min(skills, 3) * 5, maximum: 15 },
  ];
  const total = breakdown.reduce((sum, item) => sum + item.points, 0);

  return {
    total,
    label: total >= 70 ? "Fort alignement" : total >= 45 ? "En construction" : "À approfondir",
    breakdown,
  };
}