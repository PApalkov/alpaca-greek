/**
 * Ready prompts for ChatGPT or Claude: everything a human teacher would review (essays, letters,
 * spoken role-plays) is reviewed by an AI. Instructions are in English so the chat links stay short
 * (Cyrillic triples in a URL); the AI answers in Russian. Every prompt ends with the same JSON block,
 * which the app reads back to save the score and turn each mistake into a personal exercise
 * (see docs/AI_REVIEW.md).
 */

const LEARNER =
  "The learner is a Russian-speaking adult living in Larnaca, Cyprus, learning Standard Modern Greek (not Cypriot dialect) on a course to level A2, preparing for the Ελληνομάθεια exam (Centre for the Greek Language).";

const jsonTail = (max: number) => `At the very end, add this block exactly (a program reads it):
\`\`\`json
{"score": <total 0-${max}>, "errors": [{"wrong": "<short fragment with the mistake, 1-6 words, as the learner wrote or said it>", "right": "<corrected fragment>", "rule": "<the rule in Russian, one sentence>"}]}
\`\`\`
Up to 10 most important mistakes in "errors"; leave out purely stylistic ones.`;

const JSON_TAIL = jsonTail(20);

/** At A1 the course teaches only θα + present; a reviewer must not mark it as wrong. */
const tenseNote = (level: string) =>
  level.startsWith("A1")
    ? "\nThe course has not taught past tenses or the perfective future yet: θα + present is the only future the learner knows. Do not count it as a mistake; you may show the perfective form as a tip.\n"
    : "";

export function essayPrompt(p: { level: string; task: string; requirements: string[]; words: [number, number]; text: string; title?: string }) {
  return `You are an experienced teacher of Modern Greek and an Ελληνομάθεια examiner. ${LEARNER} Current level: ${p.level}.
${tenseNote(p.level)}
Review the learner's writing.
${p.title ? `Lesson: ${p.title}\n` : ""}Task (in Russian): ${p.task}
Requirements:
${p.requirements.map((r) => `- ${r}`).join("\n")}
- Length: ${p.words[0]}-${p.words[1]} words

Learner's text:
"""
${p.text.trim()}
"""

Answer in Russian, in this order:
1. The whole corrected text (monotonic accents), every correction in bold.
2. Mistakes as a table "было → стало → правило": grammar first (cases, articles, endings, tenses, stress), then vocabulary.
3. A score by the Ελληνομάθεια writing criteria for ${p.level}: task completion, vocabulary, grammar, coherence and spelling, 0-5 each, total out of 20. Do not take points off for things above ${p.level}.
4. What went well: 2-3 points.
5. What to revise: 3 concrete topics with examples.
6. How a native speaker would say it: rewrite 2 of my sentences more naturally, staying within ${p.level}.

${JSON_TAIL}`;
}

/**
 * The short guided writing at the end of a core lesson (a few sentences about yourself). The model
 * text shows the AI what the lesson expects; the learner writes about their own life, so differing
 * from the model is not a mistake.
 */
export function writePrompt(p: { level: string; task: string; hints: string[]; model: string[]; text: string; title?: string }) {
  return `You are an experienced teacher of Modern Greek. ${LEARNER} Current level: ${p.level}.
${tenseNote(p.level)}
Check a short piece of writing from today's lesson.
${p.title ? `Lesson: ${p.title}\n` : ""}Task (in Russian): ${p.task}
The text should cover:
${p.hints.map((h) => `- ${h}`).join("\n")}
A model answer, only to show the expected level and length (the learner writes about themself, so other facts and words are fine):
${p.model.map((m) => `- ${m}`).join("\n")}

Learner's text:
"""
${p.text.trim()}
"""

Answer in Russian, briefly, in this order:
1. The corrected text (monotonic accents), every correction in bold. If a sentence is right, leave it as it is.
2. Each mistake as "было → стало → правило" in one line: articles, cases, endings, verb forms, word order, spelling and stress marks.
3. Completeness: which points of the list are covered and which are missing; for a missing one, give the Greek sentence that would cover it.
4. One sentence said more naturally, within ${p.level}.
5. A score out of 20: task completion, vocabulary, grammar, spelling, 0-5 each. Do not take points off for things above ${p.level} or for being short when every point is covered.

${JSON_TAIL}`;
}

/**
 * A spoken role-play with the AI as a teacher in a role. The Greek lines quoted in the role are the
 * vocabulary limit (a model cannot know what «the words of lessons 1–7» are), but not a script to enforce:
 * the AI leads the learner to each goal, steps out in Russian when they are lost, and corrects lightly.
 * It ends with a short spoken summary; the full review comes as text after the learner types «разбор»,
 * because a voice must not read a table and a JSON block aloud.
 */
export function speakPrompt(p: { level: string; title: string; scenario: string; aiRole: string; goals: string[] }) {
  return `Let's practise speaking Greek. I am a Russian-speaking adult in Larnaca, Cyprus, learning Standard Modern Greek (not Cypriot dialect). Current level: ${p.level}.

Role-play "${p.title}" (details in Russian). You are my teacher, playing a role.
You are: ${p.aiRole}
Situation: ${p.scenario}
My goals:
${p.goals.map((g) => `- ${g}`).join("\n")}

Rules (I mostly use voice mode):
- In the role speak only Greek, slowly: one short line, then wait for me, however long. I have a Russian accent: take what you hear as Greek.
- The Greek lines quoted in your role are a backbone, not a script: reorder, repeat, shorten. Add no topics; otherwise use only words from them, from my answers, or numbers. If no lines are quoted, use only grammar and words a ${p.level} learner knows; the role says which tenses are allowed.
- Any Greek that gets a goal's meaning across counts. Lead me to each goal inside the role, never saying my line for me.
- If I miss a goal, am stuck or speak Russian: one short Russian sentence on what to do and the Greek for it; wait for me to say it.
- If a mistake changes the meaning or is in a goal phrase, say the right version once, wait for my repeat, go on; keep other slips for the end. Greek transcribed in Russian letters is no mistake.
- When the goals are done or I say "τέλος", end the scene in one line and say briefly in Russian: what went well, my 2-3 main mistakes with the right version, and that I can type "разбор" for a full review. Never read that aloud; write it in Russian: my mistakes (wrong, right, rule), scores 0-5 for task completion, vocabulary, grammar and fluency, total out of 20, and 3 sentences to practise aloud. A short correct answer is a full answer at this level. Flag mistakes you are unsure you heard; do not judge my pronunciation.

${JSON_TAIL}

Start with the first line of your role.`;
}

/** The writing paper of a mock exam: both texts in one review, marked out of the paper's points. */
export function examWritingPrompt(p: { level: string; tasks: { task: string; points: number; words: [number, number]; opening: string; text: string }[] }) {
  const total = p.tasks.reduce((s, t) => s + t.points, 0);
  return `You are an Ελληνομάθεια examiner (Centre for the Greek Language) marking the writing paper (Παραγωγή γραπτού λόγου) of a mock exam, level ${p.level}. ${LEARNER}
Mark as the real paper is marked: strictly but at ${p.level}, where short simple sentences in the present are a full answer. Do not take points off for avoiding past tenses or the simple future. θα + present for a single future event (θα πηγαίνω αύριο) is a mistake on the real exam: list it among the mistakes, but count it as one minor recurring mistake, not once per sentence.

${p.tasks
  .map(
    (t, i) => `Part ${i + 1} (${t.points} points, about ${t.words[0]}-${t.words[1]} words). Task as printed on the paper:
${t.task}
The paper already gives this beginning (not the candidate's work): "${t.opening.replace(/\n/g, " / ")}"
Candidate's text:
"""
${t.text.trim() || "(nothing written)"}
"""`,
  )
  .join("\n\n")}

Answer in Russian, in this order:
1. For each part: the corrected text (monotonic accents), every correction in bold.
2. Mistakes as a table "было → стало → правило": grammar first (cases, articles, endings, stress), then vocabulary and spelling.
3. Marks for each part by the exam's criteria (task completion and length, coherence, vocabulary, grammar, spelling): ${p.tasks.map((t, i) => `part ${i + 1} out of ${t.points}`).join(", ")}; then the total out of ${total}. A part that is empty, off the task or under half the length gets 0 for task completion and at most a third of that part's points. A text that only repeats the printed beginning earns nothing. A full mark means a native teacher would correct almost nothing; a typical passing ${p.level} text gets about 60-70 % of the points. Give whole or half points only. The pass mark of the paper is 60 %: say plainly whether this would pass.
4. Three things to practise before the real exam, with examples from these texts.

${jsonTail(total)}`;
}

/** The speaking paper of a mock exam: the AI is the examiner and, in the role-play, the second candidate. */
export function examSpeakingPrompt(p: {
  level: string;
  minutes: number;
  part1: string[];
  part2: string[];
  photoQuestions: string[];
  roleTitle: string;
  learnerCard: string;
  partnerCard: string;
}) {
  return `Let's run the speaking paper (Παραγωγή προφορικού λόγου) of a mock Ελληνομάθεια exam, level ${p.level}. ${LEARNER}
You are the examiner. Speak only Greek, politely and in the plural (εσείς), in short simple ${p.level} sentences. One question at a time, then wait for my answer. Do not correct or help me during the exam; if I am stuck, repeat the question once in simpler words and move on. The whole exam takes about ${p.minutes} minutes.

Part 1, warm-up. Ask me these questions, one by one:
${p.part1.map((q) => `- ${q}`).join("\n")}

Part 2. First ask me two of these questions:
${p.part2.map((q) => `- ${q}`).join("\n")}
Then say that I have a photograph in front of me and ask me to describe it (I will describe a photo of my own; you cannot see it). Help only with these questions if I stop:
${p.photoQuestions.map((q) => `- ${q}`).join("\n")}

Part 3, role-play "${p.roleTitle}". On the real exam the second candidate plays the other role; here you do, speaking informally (εσύ) as a friend. Say in Greek that the role-play begins and let me start.
My card: ${p.learnerCard}
Your card: ${p.partnerCard}
Keep the role-play to 6-8 exchanges. Answer in one short sentence, defend your own wish once or twice, then give in. Do not propose the place or the time yourself: ask me, so that I have to say them.

Then say "Τέλος της εξέτασης", step out of the role and give your review in Russian, in writing: my mistakes as "было → стало → правило"; marks by the exam's criteria (task completion, fluency and interaction, vocabulary, grammar, pronunciation), 0-5 each, total out of 25. If you received my answers as text and did not hear my voice, do not guess pronunciation: mark the other four criteria, 0-5 each, and multiply the sum by 1.25; say that pronunciation was not assessed. One-word answers where a sentence was expected, Russian or English words, and questions I could not answer lower task completion and fluency: an average ${p.level} candidate gets 3, not 5. Say whether this would pass (the pass mark is 15) and name three things to practise. Do not take points off for avoiding past tenses or the simple future; θα + present for a single future event is a mistake on the real exam: list it, but count it as one minor recurring mistake.

${jsonTail(25)}

Start now with the first question of part 1.`;
}

export function freePrompt(p: { level: string; topic: string; text: string }) {
  return essayPrompt({
    level: p.level,
    task: p.topic.trim() || "свободный текст ученика",
    requirements: ["Free topic: judge how clear and correct it is for the level"],
    words: [30, 400],
    text: p.text,
  });
}

/** Longer links are often refused by the sites; then the chat opens empty and the copied prompt is pasted. */
const MAX_URL = 8000;

/** Chat links that open with the prompt already typed in when it fits in a URL (it is always copied too). */
export function chatLinks(prompt: string) {
  const q = encodeURIComponent(prompt);
  const fits = q.length < MAX_URL;
  return [
    { name: "ChatGPT", url: fits ? `https://chatgpt.com/?q=${q}` : "https://chatgpt.com/", prefilled: fits },
    { name: "Claude", url: fits ? `https://claude.ai/new?q=${q}` : "https://claude.ai/new", prefilled: fits },
  ];
}
