// Single source of truth for who you are, contact details and external links.
// Also feeds the resume PDF (npm run resume).
export const PROFILE = {
  name: 'Soumyakant Tripathy',
  firstName: 'Soumyakant',
  lastName: 'Tripathy',
  title: 'Senior Software Engineer',
  classes: ['Agentic AI', 'Full Stack', 'Cloud'],
  company: 'Relevance Lab',
  location: 'Bengaluru, India',
  // First day of professional experience; XP and uptime are calculated from this
  careerStart: '2022-08-01',
  currentQuest: 'Building agentic AI systems with RAG',
  focus: ['Agentic AI & RAG', 'Full Stack Development', 'Go & Observability', 'Cloud (AWS)'],
  openToWork: true,
  summary:
    'Senior Software Engineer building agentic AI systems — LLM agents with tool calling and RAG on Amazon Bedrock — on a foundation of Python, Go and React on AWS.',

  // Resume-only copy, written for applicant tracking systems: keywords first, metrics where real.
  // {experience} is replaced with the calculated years of experience.
  resumeHeadline: 'Senior Software Engineer | Agentic AI & Full Stack | Python · Go · LLMs · RAG · AWS',
  resumeSummary:
    'Senior Software Engineer with {experience} of experience shipping Python and Go software on AWS, now building agentic AI systems: LLM agents with tool calling and RAG on Amazon Bedrock using LangGraph and pgvector. Full stack across React, FastAPI, Django and PostgreSQL, with a testing background that brings rigor to LLM evaluation.',

  email: 'soumyakant.tripathy422@gmail.com',
  phoneDisplay: '+91-7978898543',
  phoneHref: 'tel:+917978898543',
  whatsapp: 'https://wa.me/917978898543',
  github: 'https://github.com/soumyakant1211',
  linkedin: 'https://www.linkedin.com/in/soumyakant-tripathy/',
  // Live portfolio address — fill in once deployed; it then appears on the resume
  portfolioUrl: '',
  resume: '/Soumyakant_Tripathy_Resume.pdf',
};
