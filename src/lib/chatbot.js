import { PROFILE } from '../data/profile';
import { EXPERIENCE, EDUCATION, allBullets } from '../data/experience';
import { QUESTS } from '../data/quests';
import { AWARDS, CERTIFICATIONS, isEarned } from '../data/achievements';
import { LOADOUT } from '../data/skills';
import { LEARNING } from '../data/learning';
import { formatExperience } from './career';

export const WELCOME_MESSAGE = `Hi! I'm Soumyakant's AI Portfolio Assistant.

You can ask about:
• Agentic AI & RAG projects
• Experience
• Go & AWS work
• Tech stack
• Testing background
• Certifications & education
• Resume
• Contact details`;

export const SUGGESTED_PROMPTS = [
  'What agentic AI projects has he built?',
  'Tell me about his experience',
  'What has he built with Go?',
  'What is his tech stack?',
  'What is he currently learning?',
  'Download resume',
  'View GitHub',
  'Connect on LinkedIn',
];

export const FALLBACK_REPLY =
  "I am strictly scoped to Soumyakant's portfolio! Please ask me about his experience, tech stack, projects, or for his resume.";

const open = (url) => ({ type: 'open', url });
const scrollTo = (id) => ({ type: 'scroll', id });
const bullets = (items) => items.map((item) => `• ${item}`).join('\n');
const slot = (name) => LOADOUT.find((s) => s.slot === name)?.items ?? [];

// Built from the data files so the bot never disagrees with the page
const job = EXPERIENCE[0];
const [currentRole, ...earlierRoles] = job.roles;
// Look bullets up by a keyword they contain, so reordering the data doesn't break replies
const bulletAbout = (keyword) => allBullets(job).find((bullet) => bullet.includes(keyword)) ?? '';

const experienceReply = `Soumyakant is a ${currentRole.title} at ${job.company} (${job.location}) with ${formatExperience().toLowerCase()} of experience${
  earlierRoles.length ? ` — promoted from ${earlierRoles[0].title} in ${currentRole.period.split(' – ')[0]}` : ''
}.

Highlights:
${bullets([bulletAbout('Telegraf'), bulletAbout('Helm'), bulletAbout('Amazon S3')])}`;

const goReply = `${bulletAbout('Telegraf')}

${bulletAbout('Helm')}`;

const cloudReply = `He works on AWS:
• Collecting AWS RDS database metrics with custom Go plugins
• ${bulletAbout('Amazon S3')}

Cloud & DevOps toolkit: ${slot('Cloud & DevOps').join(', ')}.`;

const stackReply = `His tech stack:\n${bullets(LOADOUT.map(({ slot: name, items }) => `${name}: ${items.join(', ')}`))}`;

const fullStackReply = `Full stack toolkit:
• Frontend & backend: ${slot('Frontend & Backend').join(', ')}
• Languages: ${slot('Languages').join(', ')}
• Databases: ${slot('Databases').join(', ')}`;

const projectsReply = QUESTS.length
  ? `His agentic AI projects:\n${QUESTS.map((q) => `• ${q.title}\n  ${q.summary}`).join('\n')}\n\nStack: ${slot('AI & LLMs').join(', ')}.`
  : 'Project case studies are being written up right now. In the meantime, his GitHub has his public work.';

const certificationsReply = CERTIFICATIONS.length
  ? `Certifications:\n${bullets(CERTIFICATIONS.map((c) => `${c.name} — ${isEarned(c) ? c.date : 'in progress'}`))}`
  : "He's working toward his certifications. They'll appear in the Achievements section once earned.";

const educationReply = bullets(EDUCATION.map((e) => `${e.degree}, ${e.school} (${e.period})`));

// Checked top to bottom and the first match wins, so specific intents must come
// before broad ones (e.g. "CI/CD experience" is a CI/CD question, not an experience one).
const INTENTS = [
  { pattern: /\b(resume|cv)\b/, reply: "I'm opening Soumyakant's resume in a new tab for you!", action: open(PROFILE.resume) },
  { pattern: /\bgithub\b/, reply: 'Taking you to his GitHub profile now!', action: open(PROFILE.github) },
  { pattern: /\blinkedin\b/, reply: 'Opening his LinkedIn profile for you!', action: open(PROFILE.linkedin) },
  {
    pattern: /\b(show|go to|navigate to|take me to)\b.*\b(experience|journey)\b/,
    reply: 'Navigating to the Experience section...',
    action: scrollTo('experience'),
  },
  {
    pattern: /\b(show|go to|navigate to|take me to)\b.*\bskills?\b/,
    reply: 'Navigating to the Skills section...',
    action: scrollTo('skills'),
  },
  {
    pattern: /\b(show|go to|navigate to|take me to)\b.*\b(recognitions?|awards?|achievements?)\b/,
    reply: 'Navigating to the Achievements section...',
    action: scrollTo('achievements'),
  },
  {
    pattern: /\b(show|go to|navigate to|take me to)\b.*\b(projects?|quests?)\b/,
    reply: 'Navigating to the Projects section...',
    action: scrollTo('projects'),
  },
  {
    pattern: /\b(show|go to|navigate to|take me to)\b.*\bcontact\b/,
    reply: 'Navigating to the Contact section...',
    action: scrollTo('contact'),
  },
  { pattern: /\b(go|golang|telegraf|helm|kubernetes|k8s|observability|metrics|plugins?)\b/, reply: goReply },
  { pattern: /\bci\s*\/?\s*cd\b|\bpipelines?\b|\bjenkins\b|\bcircleci\b|\bgithub actions\b/, reply: bulletAbout('CircleCI') },
  { pattern: /\b(clouds?|aws|azure|amazon)\b/, reply: cloudReply },
  {
    pattern: /\b(projects?|quests?|case stud(y|ies)|agents?|agentic|rag|llms?|genai|generative|bedrock|langgraph|langchain|ai)\b/,
    reply: projectsReply,
    action: QUESTS.length ? scrollTo('projects') : null,
  },
  { pattern: /\b(certifications?|certificates?|certified)\b/, reply: certificationsReply },
  {
    pattern: /\b(awards?|recognitions?|achievements?)\b/,
    reply: `He has won ${AWARDS.length} company awards:\n${bullets(AWARDS.map((a) => `${a.title} (${a.date})`))}`,
    action: scrollTo('achievements'),
  },
  { pattern: /\b(education|degree|college|university|graduat\w*|stud(y|ied)|b\.?\s?tech)\b/, reply: educationReply },
  {
    pattern: /\b(testing|tests?|qa|sdet|frameworks?|playwright|selenium|cypress|pytest)\b/,
    reply: `Alongside development, he has a strong quality engineering background:
• ${bulletAbout('PyTest')}
• Hands-on web UI testing with Playwright and Cypress
• ${bulletAbout('Postman')}`,
  },
  { pattern: /\b(learning|exploring|focus)\b/, reply: `Currently learning:\n${bullets(LEARNING.map((node) => node.name))}\n\nCurrent focus: ${PROFILE.focus.join(', ')}.` },
  { pattern: /\b(react|frontend|front-end|full\s?stack|django|flask|fastapi|backend|databases?|postgres\w*|mongo\w*|rust|languages?)\b/, reply: fullStackReply },
  { pattern: /\b(tools?|skills?|stack|tech|technologies|jira|bitbucket|sdlc|agile|scrum|linux|windows)\b/, reply: stackReply },
  { pattern: /\b(experience|work|years|history|career|background|role|promot\w*)\b/, reply: experienceReply },
  {
    pattern: /\b(contact|email|e-mail|phone|call|reach|hire|whatsapp)\b/,
    reply: `You can reach Soumyakant at:
• Email: ${PROFILE.email}
• Phone / WhatsApp: ${PROFILE.phoneDisplay}

I'm scrolling you to the Contact section too.`,
    action: scrollTo('contact'),
  },
  { pattern: /\b(where|location|based|city|relocat\w*)\b/, reply: `He is based in ${PROFILE.location}.` },
  {
    pattern: /^\s*(hi+|hello|hey)\b/,
    reply: "Hello! I am the AI Portfolio Assistant. How can I help you learn more about Soumyakant's engineering background today?",
  },
];

/**
 * Maps a visitor's message to a canned reply and an optional side effect.
 * Pure function: the caller decides when to run the returned action.
 */
export function getBotReply(input) {
  const text = input.toLowerCase();
  const intent = INTENTS.find(({ pattern }) => pattern.test(text));
  if (!intent) return { text: FALLBACK_REPLY, action: null };
  return { text: intent.reply, action: intent.action ?? null };
}
