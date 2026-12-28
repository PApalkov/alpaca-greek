/**
 * Mock exams in the format of the Ελληνομάθεια certificate (Centre for the Greek Language): four
 * papers of 25 points, each with its own time limit; a paper is passed with 60 % (15 points) and
 * the exam only when all four are. Reading and listening are marked by the app; writing and
 * speaking go to an AI with the examiner's prompt (src/program/aiPrompts.ts).
 *
 * Unlike a lesson, a mock exam is a paper: instructions are in Greek only, nothing is translated
 * or explained until the paper is handed in. The real papers use pictures in two tasks; here those
 * tasks are replaced by text tasks of the same size and weight.
 */
import { checkAnswer, normalizeAnswer } from "../lib/greek";

export type ExamItem =
  /** ΣΩΣΤΟ / ΛΑΘΟΣ. */
  | { kind: "tf"; text: string; answer: boolean }
  /** One of a list where several are right («σημειώστε τις σωστές απαντήσεις»). */
  | { kind: "tick"; text: string; answer: boolean }
  /** α, β or γ; `answer` is the index of the right option. */
  | { kind: "choice"; text: string; options: string[]; answer: number }
  /** Pick the continuation from the task's `pool` (which holds two that fit nothing). */
  | { kind: "match"; text: string; answer: string }
  /** A short note typed into the gap ("___" in `text`). */
  | { kind: "note"; text: string; answer: string; accept?: string[] };

export interface ExamLine {
  who?: string;
  el: string;
  ru: string;
}

export interface ExamTask {
  /** As on the paper. The translation is shown only after the paper is handed in. */
  instruction: string;
  instructionRu: string;
  points: number;
  /** Reading: the text on the paper. */
  text?: { title?: string; lines: ExamLine[] };
  /** Listening: read aloud twice, shown only after the paper is handed in. */
  audio?: ExamLine[];
  /** «Παράδειγμα (0)». */
  example: { text: string; answer: string };
  /** For "match" items: every right answer, the example's and two extra ones. */
  pool?: string[];
  items: ExamItem[];
}

export interface ExamWritingTask {
  title: string;
  task: string;
  taskRu: string;
  points: number;
  words: [number, number];
  /** Printed on the paper before the learner's text (counts towards the length). */
  opening: string;
  /** Printed after it, e.g. the signature line. */
  closing?: string;
  closingRu?: string;
  model: string[];
}

export interface ExamSpeaking {
  /** The examiner's warm-up questions (not marked separately). */
  part1: string[];
  /** Topic questions, then the description of a photo. */
  part2: string[];
  photo: { ru: string; questions: string[] };
  /** Role-play: the learner's card and the partner's. */
  part3: { title: string; learner: string; learnerRu: string; partner: string };
}

export type ExamPartId = "reading" | "listening" | "writing" | "speaking";

export interface MockExam {
  id: string;
  level: string;
  title: string;
  titleRu: string;
  /** The epoch after which the course map offers this exam. */
  after: string;
  reading: { minutes: number; tasks: ExamTask[] };
  listening: { minutes: number; tasks: ExamTask[] };
  writing: { minutes: number; tasks: ExamWritingTask[] };
  speaking: { minutes: number; content: ExamSpeaking };
}

export const PART_ORDER: ExamPartId[] = ["reading", "listening", "writing", "speaking"];

export const PART_LABEL: Record<ExamPartId, { el: string; ru: string }> = {
  reading: { el: "Κατανόηση γραπτού λόγου", ru: "Чтение" },
  listening: { el: "Κατανόηση προφορικού λόγου", ru: "Аудирование" },
  writing: { el: "Παραγωγή γραπτού λόγου", ru: "Письмо" },
  speaking: { el: "Παραγωγή προφορικού λόγου", ru: "Говорение" },
};

export const PART_POINTS = 25;
/** 60 % of a paper. */
export const PASS_POINTS = 15;

export type ExamAnswer = boolean | number | string | null;

/** How a note sounds: homophone vowels merged, double consonants single, no accents. */
const sounds = (s: string) =>
  normalizeAnswer(s)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ς/g, "σ")
    .replace(/ου/g, "u")
    .replace(/([αε])υ/g, "$1β")
    .replace(/αι/g, "ε")
    .replace(/ει|οι|υι|η|υ/g, "ι")
    .replace(/ω/g, "ο")
    .replace(/γν/g, "χν")
    .replace(/([β-ψ])\1/g, "$1");

/**
 * Is this answer right? A note is right when the word is the one that was said: accents and spelling
 * by ear (Σάβατο, δορεάν) do not cost the point, as at the first levels of the real exam. A number may be
 * written in digits (8 for οχτώ, 3,50 € for τρία ευρώ και πενήντα λεπτά).
 */
export function itemCorrect(item: ExamItem, given: ExamAnswer): boolean {
  switch (item.kind) {
    case "tf":
      return given === item.answer;
    case "tick":
      return (given === true) === item.answer;
    case "choice":
      return given === item.answer;
    case "match":
      return given === item.answer;
    case "note": {
      if (typeof given !== "string" || given.trim() === "") return false;
      const keys = [item.answer, ...(item.accept ?? [])];
      return checkAnswer(given, keys, { digits: true }) !== "wrong" || keys.some((k) => sounds(k) === sounds(given));
    }
  }
}

/**
 * Points for one task. A «tick» list asks for a fixed number of ticks: a point for every right one,
 * and more ticks than the paper asks for earn nothing (the screen does not allow them). The guide
 * does not say how the real paper treats extra ticks; this is the mock's own rule.
 */
export function taskScore(task: ExamTask, answers: ExamAnswer[]): number {
  if (task.items[0]?.kind === "tick") {
    const right = task.items.filter((it) => it.answer === true).length;
    if (answers.filter((a) => a === true).length > right) return 0;
    const hits = task.items.filter((it, i) => it.answer === true && answers[i] === true).length;
    return (task.points * hits) / right;
  }
  const correct = task.items.filter((it, i) => itemCorrect(it, answers[i] ?? null)).length;
  return (task.points * correct) / task.items.length;
}

/** Points for a marked paper, to half a point. */
export function paperScore(tasks: ExamTask[], answers: ExamAnswer[][]): number {
  const sum = tasks.reduce((s, t, i) => s + taskScore(t, answers[i] ?? []), 0);
  return Math.round(sum * 2) / 2;
}

/** What is kept of a mock exam, in meta under "exam" by exam id. */
export interface ExamState {
  reading?: { score: number; date: string; answers: ExamAnswer[][] };
  listening?: { score: number; date: string; answers: ExamAnswer[][] };
  writing?: { texts: string[]; date: string };
}

export const reviewKeyOf = (examId: string, part: "writing" | "speaking") => `exam.${examId}.${part}`;
