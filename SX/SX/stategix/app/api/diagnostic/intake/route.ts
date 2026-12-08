import { NextResponse } from "next/server";
import db from "@/lib/db";
import { scoreTransition } from "@/lib/transition-score";

const allowedValues = {
  maritalStatus: ["single", "married", "widowed", "other"],
  responsibility: ["top-management", "senior-management", "division-head", "service-head", "experienced-staff", "other"],
  currentSituation: ["active", "preparing-retirement", "other"],
  transitionDirection: ["intrapreneurial", "entrepreneurial", "active-retirement", "all-above"],
  monetizableProject: ["yes", "no", "other"],
  interviewFormat: ["in-person", "remote", "other"],
};

function cleanText(value: unknown, maxLength = 2000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });

  const directions = Array.isArray(body.transitionDirection)
    ? body.transitionDirection.filter((value): value is string => typeof value === "string" && allowedValues.transitionDirection.includes(value))
    : [];
  const payload = {
    fullName: cleanText(body.fullName, 160),
    age: Number(body.age),
    city: cleanText(body.city, 160),
    maritalStatus: cleanText(body.maritalStatus, 40),
    maritalStatusOther: cleanText(body.maritalStatusOther, 160),
    phone: cleanText(body.phone, 60),
    email: cleanText(body.email, 254).toLowerCase(),
    currentRole: cleanText(body.currentRole, 160),
    organization: cleanText(body.organization, 200),
    yearsExperience: Number(body.yearsExperience),
    expertise: cleanText(body.expertise, 500),
    responsibility: cleanText(body.responsibility, 60),
    responsibilityOther: cleanText(body.responsibilityOther, 160),
    currentSituation: cleanText(body.currentSituation, 60),
    currentSituationOther: cleanText(body.currentSituationOther, 160),
    transitionDirection: directions,
    transitionDirectionOther: cleanText(body.transitionDirectionOther, 300),
    monetizableProject: cleanText(body.monetizableProject, 40),
    projectOther: cleanText(body.projectOther, 300),
    transferableSkills: cleanText(body.transferableSkills, 2000),
    interviewFormat: cleanText(body.interviewFormat, 40),
    interviewFormatOther: cleanText(body.interviewFormatOther, 160),
    availability: cleanText(body.availability, 1000),
    comments: cleanText(body.comments, 2000),
  };

  const requiredText = [payload.fullName, payload.city, payload.phone, payload.email, payload.currentRole, payload.organization, payload.expertise, payload.transferableSkills, payload.availability];
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
  const choiceIsValid = (key: keyof typeof allowedValues, value: string) => allowedValues[key].includes(value);
  const invalid = requiredText.some((value) => !value)
    || !emailIsValid
    || !Number.isInteger(payload.age)
    || payload.age < 18
    || payload.age > 100
    || !Number.isInteger(payload.yearsExperience)
    || payload.yearsExperience < 0
    || payload.yearsExperience > 80
    || !choiceIsValid("maritalStatus", payload.maritalStatus)
    || (payload.maritalStatus === "other" && !payload.maritalStatusOther)
    || !choiceIsValid("responsibility", payload.responsibility)
    || (payload.responsibility === "other" && !payload.responsibilityOther)
    || !choiceIsValid("currentSituation", payload.currentSituation)
    || (payload.currentSituation === "other" && !payload.currentSituationOther)
    || (!directions.length && !payload.transitionDirectionOther)
    || !choiceIsValid("monetizableProject", payload.monetizableProject)
    || (payload.monetizableProject === "other" && !payload.projectOther)
    || !choiceIsValid("interviewFormat", payload.interviewFormat)
    || (payload.interviewFormat === "other" && !payload.interviewFormatOther);

  if (invalid) return NextResponse.json({ error: "Vérifiez les champs obligatoires et les réponses sélectionnées." }, { status: 400 });

  const result = db.prepare("INSERT INTO transition_questionnaires (payload) VALUES (?)").run(JSON.stringify(payload));
  return NextResponse.json({ ok: true, id: result.lastInsertRowid, score: scoreTransition(payload) }, { status: 201 });
}