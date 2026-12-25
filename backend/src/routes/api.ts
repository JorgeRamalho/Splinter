import { Router } from "express";
import { getTrack, goalIds, listTracks } from "../curriculum/index.js";
import { getStudent, saveStudent } from "../db.js";
import { consult } from "../engine/consultant.js";
import { gradeDiagnostic, seedMastery } from "../engine/diagnostic.js";
import { findExercise, gradeExercise } from "../engine/grader.js";
import { buildPlan, nextLessonId } from "../engine/planner.js";
import { buildProgress } from "../engine/progress.js";
import { buildSession } from "../engine/session.js";
import { nowIso, uid } from "../engine/text.js";
import { mentorReply } from "../engine/tutor.js";
import type { GoalId, LevelId, StudentRecord } from "../types.js";

const levels: LevelId[] = ["iniciante", "intermediario", "avancado"];

export const api = Router();

api.get("/health", (_req, res) => {
  res.json({
    product: "Splinter",
    role: "mentor acadêmico inteligente",
    version: "1.0.0",
    status: "ok",
    engine: "ativo",
    tracks: goalIds,
    timestamp: nowIso(),
  });
});

api.get("/tracks", (_req, res) => {
  res.json({ tracks: listTracks() });
});

api.post("/students", (req, res) => {
  const { name, goal, level, hoursPerWeek, deadlineWeeks } = req.body ?? {};
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    res.status(400).json({ error: "Informe um nome com pelo menos 2 caracteres." });
    return;
  }
  if (!goalIds.includes(goal)) {
    res.status(400).json({ error: "Objetivo inválido." });
    return;
  }
  if (!levels.includes(level)) {
    res.status(400).json({ error: "Nível inválido." });
    return;
  }
  const hours = Number(hoursPerWeek);
  const weeks = Number(deadlineWeeks);
  if (!Number.isFinite(hours) || hours < 1 || hours > 40) {
    res.status(400).json({ error: "Horas semanais devem estar entre 1 e 40." });
    return;
  }
  if (!Number.isFinite(weeks) || weeks < 2 || weeks > 52) {
    res.status(400).json({ error: "Prazo deve estar entre 2 e 52 semanas." });
    return;
  }

  const record: StudentRecord = {
    profile: {
      id: uid("stu"),
      name: name.trim(),
      goal: goal as GoalId,
      level: level as LevelId,
      hoursPerWeek: hours,
      deadlineWeeks: weeks,
      createdAt: nowIso(),
      diagnosticCompleted: false,
    },
    mastery: {},
    completedLessons: [],
    completedExercises: [],
    attempts: [],
    difficulties: [],
    mentorLog: [],
  };
  saveStudent(record);
  res.status(201).json({ student: record.profile });
});

function loadStudent(id: string) {
  const record = getStudent(id);
  return record;
}

api.get("/students/:id", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  res.json({
    student: record.profile,
    diagnostic: record.diagnostic ?? null,
    plan: record.plan ?? null,
  });
});

api.get("/students/:id/diagnostic", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  const track = getTrack(record.profile.goal);
  res.json({
    track: { id: track.id, title: track.title },
    questions: track.diagnostic.map((question) => ({
      id: question.id,
      prompt: question.prompt,
      options: question.options,
    })),
  });
});

api.post("/students/:id/diagnostic", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  const answers = Array.isArray(req.body?.answers) ? req.body.answers : [];
  const track = getTrack(record.profile.goal);
  if (answers.length < track.diagnostic.length) {
    res.status(400).json({ error: "Responda todas as questões do diagnóstico." });
    return;
  }
  record.diagnostic = gradeDiagnostic(record, answers);
  record.mastery = seedMastery(record);
  record.profile.diagnosticCompleted = true;
  record.plan = buildPlan(record);
  saveStudent(record);
  res.json({
    diagnostic: record.diagnostic,
    plan: record.plan,
  });
});

api.get("/students/:id/plan", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  if (!record.plan) {
    res.status(409).json({ error: "O plano ainda não foi gerado. Conclua o diagnóstico." });
    return;
  }
  res.json({ plan: record.plan, track: getTrack(record.profile.goal).title });
});

api.get("/students/:id/session", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  if (!record.profile.diagnosticCompleted) {
    res.status(409).json({ error: "Conclua o diagnóstico antes da sessão." });
    return;
  }
  res.json(buildSession(record));
});

api.post("/students/:id/lessons/:lessonId/complete", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  const track = getTrack(record.profile.goal);
  const lesson = track.lessons.find((item) => item.id === req.params.lessonId);
  if (!lesson) {
    res.status(404).json({ error: "Aula não encontrada." });
    return;
  }
  if (!record.completedLessons.includes(lesson.id)) {
    record.completedLessons.push(lesson.id);
  }
  saveStudent(record);
  res.json({ completedLessons: record.completedLessons });
});

api.post("/students/:id/exercises/:exerciseId/submit", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  const exercise = findExercise(record, req.params.exerciseId);
  if (!exercise) {
    res.status(404).json({ error: "Exercício não encontrado." });
    return;
  }
  const answer = String(req.body?.answer ?? "");
  if (!answer.trim()) {
    res.status(400).json({ error: "Envie uma resposta." });
    return;
  }
  const result = gradeExercise(record, exercise, answer);
  if (record.plan) {
    record.plan.currentLessonId = nextLessonId(record);
  }
  saveStudent(record);
  res.json({
    result,
    progress: buildProgress(record),
    nextLessonId: record.plan?.currentLessonId ?? null,
  });
});

api.get("/students/:id/progress", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  res.json(buildProgress(record));
});

api.post("/students/:id/mentor", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  const message = String(req.body?.message ?? "").trim();
  if (!message) {
    res.status(400).json({ error: "Escreva uma mensagem para o mentor." });
    return;
  }
  const reply = mentorReply(record, message);
  record.mentorLog.push(
    { role: "student", text: message, createdAt: nowIso() },
    { role: "mentor", text: reply, createdAt: nowIso() }
  );
  saveStudent(record);
  res.json({ reply, log: record.mentorLog.slice(-12) });
});

api.post("/students/:id/consult", (req, res) => {
  const record = loadStudent(req.params.id);
  if (!record) {
    res.status(404).json({ error: "Estudante não encontrado." });
    return;
  }
  const question = String(req.body?.question ?? "").trim();
  if (!question) {
    res.status(400).json({ error: "Escreva a pergunta da consultoria." });
    return;
  }
  res.json(consult(record, question));
});
