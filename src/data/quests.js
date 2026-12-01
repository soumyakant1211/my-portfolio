// Projects written as case studies ("Quests" in Play Mode) and the resume's Projects section.
//
// These describe projects that must actually be built before the resume is sent:
// interviewers ask detailed questions about every project. Add `links.repo` (and
// `links.demo` once deployed) when each one is live — `npm run resume` warns until then.
//
// Shape:
// {
//   id, title, summary,
//   mission:  the problem being solved
//   strategy: how it is built (architecture, key decisions)
//   loot:     what it delivers (capabilities or measured results)
//   resume:   1–2 ATS bullets for the resume
//   stack, links: { repo, demo }
// }
export const QUESTS = [
  {
    id: 'dbpulse',
    title: 'DBPulse — Agentic RAG Copilot for Database Observability',
    summary: 'Ask about database health in plain English; an agent checks live metrics and the runbooks, then answers with sources.',
    mission:
      'When a database slows down, on-call engineers lose time jumping between metrics dashboards and runbooks to work out what is wrong and what to do.',
    strategy:
      'A LangGraph agent on Amazon Bedrock (Claude) calls read-only tools over Telegraf-collected PostgreSQL and MySQL metrics and retrieves remediation runbooks with RAG (pgvector), citing every source. FastAPI backend, React chat UI that streams the agent’s tool calls, packaged with Docker.',
    loot: [
      'Grounded answers that cite the metrics and runbook sections they used',
      'Guardrails: read-only SQL tools, step limits and answer-grounding checks',
      'PyTest evaluation suite of 25 golden questions to catch regressions',
    ],
    resume: [
      'Built a LangGraph agent on Amazon Bedrock that answers database-health questions by calling read-only tools over Telegraf-collected PostgreSQL/MySQL metrics and retrieving runbooks via RAG (pgvector), citing sources in every answer.',
      'Added guardrails (read-only SQL, step limits, grounding checks) and a 25-question PyTest evaluation suite; shipped a FastAPI + React chat UI that streams tool calls.',
    ],
    stack: ['Python', 'LangGraph', 'Amazon Bedrock', 'pgvector', 'FastAPI', 'React', 'Docker'],
    links: { repo: '', demo: '' },
  },
  {
    id: 'testpilot',
    title: 'TestPilot — Self-Healing Test Generation Agent',
    summary: 'Turns a user story into working Playwright tests, runs them and fixes its own failures.',
    mission:
      'Writing end-to-end tests for every user story is slow, and suites break when the UI changes — work I did by hand for years as an SDET.',
    strategy:
      'A multi-step LangGraph agent on Amazon Bedrock retrieves product docs with RAG, plans test scenarios, writes Playwright tests, runs them in a sandbox and repairs failures in a bounded loop. PDF run reports with screenshots go to Amazon S3, reusing the document pipeline pattern from my client work. FastAPI + React review UI.',
    loot: [
      'User story to passing Playwright suite, with a human review step before merge',
      'Bounded self-repair loop (up to 3 attempts) with failure analysis',
      'PDF run reports with screenshots stored in Amazon S3',
    ],
    resume: [
      'Built a multi-step agent that turns user stories into Playwright tests: retrieves product docs (RAG), plans scenarios, generates and runs tests, and self-repairs failures in a 3-attempt loop.',
      'Generated PDF run reports with screenshots in Amazon S3; exposed the workflow via FastAPI and a React review UI.',
    ],
    stack: ['Python', 'LangGraph', 'Amazon Bedrock', 'Playwright', 'FastAPI', 'React', 'Amazon S3'],
    links: { repo: '', demo: '' },
  },
];

/** True once a project has a public code or demo link. */
export const isPublished = (quest) => Boolean(quest.links?.repo || quest.links?.demo);
