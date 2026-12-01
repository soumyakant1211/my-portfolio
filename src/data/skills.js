// Skills are ranked by tier and backed by evidence rather than percentage bars.
// Evidence must point at something real (a result, a project, years used).
export const SKILL_TIERS = [
  { id: 'main', play: 'Main Weapons', plain: 'Core Strengths', glyph: '★' },
  { id: 'proficient', play: 'Equipped', plain: 'Proficient', glyph: '◆' },
  { id: 'support', play: 'Support Skills', plain: 'Testing & Quality', glyph: '✚' },
];

export const SKILLS = [
  { name: 'Agentic AI & RAG', tier: 'main', evidence: 'DBPulse and TestPilot agents — LangGraph, Amazon Bedrock, pgvector' },
  { name: 'Python', tier: 'main', evidence: 'Agents, document/PDF and Amazon S3 tooling, PyTest frameworks' },
  { name: 'Go', tier: 'main', evidence: 'Custom Telegraf plugins collecting metrics from 8 managed databases' },
  { name: 'AWS', tier: 'main', evidence: 'Bedrock, RDS database metrics and Amazon S3 pipelines' },
  { name: 'FastAPI, Django, Flask & REST APIs', tier: 'proficient', evidence: 'Agent backends; validated APIs to ~95% endpoint coverage' },
  { name: 'React', tier: 'proficient', evidence: 'Agent chat and review UIs, this portfolio' },
  { name: 'PostgreSQL (pgvector) & MongoDB', tier: 'proficient', evidence: 'Vector search for RAG retrieval' },
  { name: 'Helm & Docker', tier: 'proficient', evidence: 'Helm charts deploying Go plugins to global and China dev clusters' },
  { name: 'CI/CD (Jenkins, CircleCI, GitHub Actions)', tier: 'proficient', evidence: 'Build validation time cut by 60%' },
  { name: 'PyTest, Selenium & Robot Framework', tier: 'support', evidence: 'Reusable frameworks — coverage ~90%, regression time cut by 40%' },
  { name: 'Playwright & Cypress', tier: 'support', evidence: 'Hands-on web UI testing; TestPilot generates Playwright suites' },
  { name: 'LLM Evaluation', tier: 'support', evidence: 'Golden-question PyTest suites for agent answers' },
];

// Full toolbox, grouped. "Loadout" in Play Mode and the resume's Technical Skills section.
export const LOADOUT = [
  { slot: 'AI & LLMs', items: ['Agentic AI', 'LangGraph', 'LangChain', 'RAG', 'Amazon Bedrock', 'pgvector', 'Prompt Engineering', 'LLM Evaluation'] },
  { slot: 'Languages', items: ['Python', 'Go', 'JavaScript', 'SQL', 'Rust (foundational)'] },
  { slot: 'Frontend & Backend', items: ['React', 'FastAPI', 'Django', 'Flask', 'REST APIs'] },
  { slot: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
  { slot: 'Cloud & DevOps', items: ['AWS (Bedrock, S3, RDS, IAM)', 'Docker', 'Helm', 'Telegraf', 'Jenkins', 'CircleCI', 'GitHub Actions'] },
  { slot: 'Testing', items: ['PyTest', 'Playwright', 'Cypress', 'Selenium', 'Robot Framework', 'Postman'] },
  { slot: 'Tools & Practices', items: ['Git', 'GitHub', 'Bitbucket', 'Jira', 'SDLC', 'Agile / Scrum'] },
  { slot: 'Operating Systems', items: ['Linux', 'Windows'] },
];
