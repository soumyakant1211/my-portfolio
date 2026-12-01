// Builds the one-page, ATS-friendly resume PDF from the same data files as the portfolio.
//
//   npm run resume
//
// Output: public/Soumyakant_Tripathy_Resume.pdf (the path in PROFILE.resume).
// Single column, real text, standard section headings and no tables or images,
// so applicant tracking systems can parse it.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { PROFILE } from '../src/data/profile.js';
import { EXPERIENCE, EDUCATION } from '../src/data/experience.js';
import { LOADOUT } from '../src/data/skills.js';
import { AWARDS, CERTIFICATIONS } from '../src/data/achievements.js';
import { QUESTS, isPublished } from '../src/data/quests.js';
import { formatExperience } from '../src/lib/career.js';

const outputPath = fileURLToPath(new URL(`../public${PROFILE.resume}`, import.meta.url));

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;

// Two deliberate lines: reach details, then profile links
const contactLines = [
  [esc(PROFILE.location), esc(PROFILE.phoneDisplay), `<a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>`],
  [
    `<a href="${esc(PROFILE.linkedin)}">${esc(stripProtocol(PROFILE.linkedin))}</a>`,
    `<a href="${esc(PROFILE.github)}">${esc(stripProtocol(PROFILE.github))}</a>`,
    ...(PROFILE.portfolioUrl ? [`<a href="${esc(PROFILE.portfolioUrl)}">${esc(stripProtocol(PROFILE.portfolioUrl))}</a>`] : []),
  ],
].map((parts) => `<p class="contact">${parts.join(' | ')}</p>`);

const summary = PROFILE.resumeSummary.replace('{experience}', formatExperience().toLowerCase());

// Short groups are folded into a neighbour so the skills block stays compact
const RESUME_MERGE = { 'Operating Systems': 'Tools & Practices' };
const skillLines = new Map();
for (const { slot, items } of LOADOUT) {
  const target = RESUME_MERGE[slot] ?? slot;
  skillLines.set(target, [...(skillLines.get(target) ?? []), ...items]);
}
const skills = [...skillLines]
  .map(([label, items]) => `<p class="skill"><strong>${esc(label === 'Tools & Practices' ? 'Tools, Practices & OS' : label)}:</strong> ${esc(items.join(', '))}</p>`)
  .join('');

const experience = EXPERIENCE.map(
  (job) => `
    <div class="job">
      <div class="row"><strong>${esc(job.company)}</strong><span>${esc(job.location)}</span></div>
      ${job.clients?.length ? `<p class="clients"><em>Clients:</em> ${esc(job.clients.join(', '))}</p>` : ''}
      ${job.roles
        .map(
          (role) => `
        <div class="row role"><span>${esc(role.title)}</span><span>${esc(role.period)}</span></div>
        <ul>${role.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join('')}</ul>`,
        )
        .join('')}
    </div>`,
).join('');

const projectLinks = (quest) =>
  [
    quest.links?.demo && `<a href="${esc(quest.links.demo)}">Live</a>`,
    quest.links?.repo && `<a href="${esc(quest.links.repo)}">Code</a>`,
  ]
    .filter(Boolean)
    .join(' | ');

const projects = QUESTS.map(
  (quest) => `
    <div class="project">
      <div class="row"><strong>${esc(quest.title)}</strong><span class="nowrap">${projectLinks(quest)}</span></div>
      <ul>${quest.resume.map((bullet) => `<li>${esc(bullet)}</li>`).join('')}</ul>
    </div>`,
).join('');

const education = EDUCATION.map(
  (edu) => `
    <div class="row"><strong>${esc(edu.short ?? `${edu.degree} — ${edu.school}`)}</strong><span class="nowrap">${esc(edu.period)}</span></div>`,
).join('');

// One line to save space; unearned certifications are clearly marked
const earnedCerts = CERTIFICATIONS.filter((cert) => cert.status === 'earned');
const pendingCerts = CERTIFICATIONS.filter((cert) => cert.status !== 'earned');
const certifications = [
  earnedCerts.length && `<p>${earnedCerts.map((cert) => `${esc(cert.short ?? cert.name)} (${esc(cert.date)})`).join(' · ')}</p>`,
  pendingCerts.length && `<p><em>In progress:</em> ${pendingCerts.map((cert) => esc(cert.short ?? cert.name)).join(' · ')}</p>`,
]
  .filter(Boolean)
  .join('');

// One line: the reasons are already covered by the experience bullets.
// Repeat wins are grouped, e.g. "Monthly I Appreciate (Sep 2026, Nov 2024)".
const awardDates = new Map();
for (const award of AWARDS) awardDates.set(award.title, [...(awardDates.get(award.title) ?? []), award.date]);
const awards = `<p>${[...awardDates]
  .map(([title, dates]) => `<strong>${esc(title)}</strong> (${esc(dates.join(', '))})`)
  .join(' · ')}</p>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(PROFILE.name)} — Resume</title>
<style>
  @page { size: A4; margin: 9mm 13mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Calibri, Carlito, 'Segoe UI', Arial, sans-serif; font-size: 10.1pt; line-height: 1.28; color: #111; }
  a { color: inherit; text-decoration: none; }
  header { text-align: center; margin-bottom: 8pt; }
  h1 { font-size: 20pt; letter-spacing: 1pt; }
  .headline { font-size: 11pt; font-weight: 700; margin-top: 2pt; }
  .contact { font-size: 9.6pt; margin-top: 1pt; }
  h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: 0.6pt; border-bottom: 1px solid #333; padding-bottom: 1pt; margin: 9pt 0 4pt; }
  p { margin: 1pt 0; }
  .skill { margin: 0.5pt 0; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .role { margin-top: 4pt; }
  .role span:first-child { font-weight: 700; font-style: italic; }
  .clients, .stack { margin-top: 2pt; }
  .project { margin-top: 4pt; }
  ul { margin: 3pt 0 0 14pt; }
  li { margin: 1.5pt 0; padding-left: 2pt; }
  .muted { color: #444; }
  .nowrap { white-space: nowrap; }
</style>
</head>
<body>
  <header>
    <h1>${esc(PROFILE.name.toUpperCase())}</h1>
    <p class="headline">${esc(PROFILE.resumeHeadline)}</p>
    ${contactLines.join('')}
  </header>
  ${section('Professional Summary', `<p>${esc(summary)}</p>`)}
  ${section('Technical Skills', skills)}
  ${section('Professional Experience', experience)}
  ${projects && section('Projects', projects)}
  ${certifications && section('Certifications', certifications)}
  ${section('Awards & Recognition', awards)}
  ${section('Education', education)}
</body>
</html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
  await writeFile(outputPath, pdf);

  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  console.log(`Resume written to ${outputPath} (${pages} page${pages === 1 ? '' : 's'})`);
  if (pages > 1) {
    console.warn('Warning: the resume spills onto a second page. Trim bullets or skills to keep it to one page.');
    process.exitCode = 1;
  }
  // Interviewers dig into every project, so they must exist before this resume goes out
  for (const quest of QUESTS.filter((q) => !isPublished(q))) {
    console.warn(`Warning: project "${quest.title}" has no repo or live link yet. Build and publish it before sending this resume.`);
  }
} finally {
  await browser.close();
}
