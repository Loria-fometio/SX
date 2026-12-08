import Database from "better-sqlite3";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const databasePath = process.env.DATABASE_PATH ?? path.join(process.cwd(), "strategix.sqlite");
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

const db = new Database(databasePath);
db.pragma("journal_mode = WAL");

// Local SQLite storage for the initial self-hosted platform workflow.
db.exec(`
  CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS profiles (user_id INTEGER PRIMARY KEY, goals TEXT DEFAULT '', level TEXT, interests TEXT DEFAULT '', diagnostic_score INTEGER, diagnostic_level TEXT, diagnostic_date TEXT, FOREIGN KEY(user_id) REFERENCES users(id));
  CREATE TABLE IF NOT EXISTS questions (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, options TEXT NOT NULL, weight INTEGER NOT NULL DEFAULT 1, position INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS transition_questionnaires (id INTEGER PRIMARY KEY AUTOINCREMENT, payload TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS diagnostic_answers (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, question_id INTEGER NOT NULL, answer_value INTEGER NOT NULL, score INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS formations (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, description TEXT NOT NULL, level TEXT NOT NULL, duration TEXT NOT NULL, image_url TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS coaching (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, coach TEXT NOT NULL, description TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS suggestions (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, admin_id INTEGER, type TEXT NOT NULL, content TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS progress (user_id INTEGER NOT NULL, formation_id INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'not_started', date TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, formation_id));
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires_at TEXT NOT NULL);
`);

const seedQuestions = [
  "Je définis clairement mes priorités professionnelles.", "Je transforme mes objectifs en plans d'action.", "Je prends des décisions avec confiance.", "Je communique mes idées avec impact.", "Je maîtrise les outils numériques utiles à mon activité.",
  "Je pilote les finances de mes projets avec rigueur.", "Je coordonne efficacement une équipe.", "Je gère mes projets selon un calendrier précis.", "Je développe régulièrement mes compétences.", "Je mesure les résultats de mes initiatives.",
];

if ((db.prepare("SELECT COUNT(*) AS count FROM questions").get() as { count: number }).count === 0) {
  const insert = db.prepare("INSERT INTO questions (text, options, weight, position) VALUES (?, ?, ?, ?)");
  seedQuestions.forEach((text, index) => insert.run(text, JSON.stringify([1, 2, 3, 4, 5]), 1, index + 1));
}

const formations = [
  ["Leadership & management", "Développez une posture de leader, mobilisez vos équipes et pilotez la performance.", "Intermediate", "3 jours", "/images/seminars/IMG_20260422_084149.jpg"],
  ["Entrepreneuriat stratégique", "Transformez une ambition en modèle économique, offre et feuille de route solide.", "Beginner", "2 jours", "/images/seminars/IMG_20260422_082845.jpg"],
  ["Data & IA appliquées", "Utilisez les données et l'intelligence artificielle avec méthode dans votre organisation.", "Advanced", "3 jours", "/images/seminars/IMG_20260422_082916.jpg"],
  ["Finance & pilotage", "Sécurisez vos décisions financières et structurez vos indicateurs de croissance.", "Intermediate", "2 jours", "/images/seminars/IMG_20260422_083812.jpg"],
  ["Prise de parole", "Construisez une communication claire, crédible et engageante en situation professionnelle.", "Beginner", "2 jours", "/images/seminars/IMG_20260422_095032.jpg"],
];
if ((db.prepare("SELECT COUNT(*) AS count FROM formations").get() as { count: number }).count === 0) {
  const insert = db.prepare("INSERT INTO formations (title, description, level, duration, image_url) VALUES (?, ?, ?, ?, ?)");
  formations.forEach((formation) => insert.run(...formation));
}
if ((db.prepare("SELECT COUNT(*) AS count FROM coaching").get() as { count: number }).count === 0) {
  db.prepare("INSERT INTO coaching (title, coach, description) VALUES (?, ?, ?)").run("Coaching stratégique 1:1", "Équipe Strategix", "Un accompagnement individuel pour clarifier vos décisions et passer à l'action.");
}

export type SessionUser = { id: number; name: string; email: string; role: "user" | "admin" };
export const hashPassword = (password: string) => crypto.scryptSync(password, "strategix", 64).toString("hex");
export const createSession = (userId: number) => {
  const token = crypto.randomBytes(32).toString("hex");
  db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(token, userId, new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString());
  return token;
};
export const getUserByToken = (token?: string): SessionUser | undefined => token ? db.prepare("SELECT u.id, u.name, u.email, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > ?").get(token, new Date().toISOString()) as SessionUser | undefined : undefined;
export const levelForScore = (score: number) => score <= 20 ? "Beginner" : score <= 35 ? "Intermediate" : "Advanced";
export default db;
