import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { getVisibleSections, getNavLinks } from '../data/sections';
import Quests, { QuestCard } from '../components/Quests';
import { QUESTS, isPublished } from '../data/quests';
import Achievements from '../components/Achievements';
import Experience from '../components/Experience';
import { AWARDS, CERTIFICATIONS } from '../data/achievements';
import { EXPERIENCE, EDUCATION } from '../data/experience';
import { renderWithMode } from './renderWithMode';

const sampleQuest = {
  id: 'sample',
  title: 'Sample Quest',
  summary: 'A test project',
  mission: 'The problem',
  strategy: 'The approach',
  loot: ['Cut latency by 40%'],
  stack: ['Python'],
  links: { repo: 'https://github.com/example/repo' },
};

describe('section visibility', () => {
  it('shows every section in Play Mode, including empty ones', () => {
    expect(getVisibleSections(true).map((s) => s.id)).toContain('projects');
  });

  it('shows projects right after experience in Recruiter Mode once there are projects', () => {
    expect(QUESTS.length).toBeGreaterThan(0);
    expect(getNavLinks(false).map((l) => l.id)).toEqual(['about', 'experience', 'projects', 'skills', 'achievements', 'contact']);
  });
});

describe('Quests', () => {
  it('renders every project, flagging the ones without a live link yet', () => {
    renderWithMode(<Quests index="02" />, { mode: 'recruiter' });
    for (const quest of QUESTS) expect(screen.getByRole('heading', { name: quest.title })).toBeInTheDocument();
    const unpublished = QUESTS.filter((q) => !isPublished(q)).length;
    expect(screen.queryAllByText('Live demo and code link coming soon')).toHaveLength(unpublished);
  });

  it('includes a RAG project with resume bullets for every project', () => {
    expect(QUESTS.some((q) => q.stack.includes('pgvector') && /RAG/.test(q.title))).toBe(true);
    for (const quest of QUESTS) expect(quest.resume.length).toBeGreaterThan(0);
  });

  it('renders a case study with game labels in Play Mode', () => {
    renderWithMode(<QuestCard quest={sampleQuest} />);
    for (const label of ['Mission', 'Strategy', 'Loot']) expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText('Cut latency by 40%')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /code/i })).toHaveAttribute('href', sampleQuest.links.repo);
  });

  it('renders a case study with plain labels in Recruiter Mode', () => {
    renderWithMode(<QuestCard quest={sampleQuest} />, { mode: 'recruiter' });
    for (const label of ['Problem', 'Approach', 'Results']) expect(screen.getByText(label)).toBeInTheDocument();
  });
});

describe('Achievements', () => {
  it('shows every award, with a photo where there is one', () => {
    renderWithMode(<Achievements index="05" />, { mode: 'recruiter' });
    expect(screen.getAllByRole('heading', { level: 3 }).filter((h) => AWARDS.some((a) => a.title === h.textContent))).toHaveLength(AWARDS.length);
    expect(screen.getAllByRole('img')).toHaveLength(AWARDS.filter((a) => a.image).length);
    expect(screen.getByText('Spot Award')).toBeInTheDocument();
    expect(screen.getByText('Rising Star')).toBeInTheDocument();
  });

  it('lists awards newest first', () => {
    expect(AWARDS[0]).toMatchObject({ title: 'Spot Award', date: 'Nov 2026' });
    expect(AWARDS.map((a) => a.date)).toEqual(['Nov 2026', 'Sep 2026', 'Nov 2024', 'May 2024', 'Feb 2023']);
  });

  it('marks awards as unlocked and shows certification progress in Play Mode', () => {
    renderWithMode(<Achievements index="05" />);
    expect(screen.getAllByText(/achievement unlocked/i)).toHaveLength(AWARDS.length);
    expect(screen.getByText(`0 / ${CERTIFICATIONS.length} unlocked`)).toBeInTheDocument();
    expect(screen.getAllByText('In training')).toHaveLength(CERTIFICATIONS.length);
  });

  it('labels unearned certifications as in progress in Recruiter Mode', () => {
    renderWithMode(<Achievements index="05" />, { mode: 'recruiter' });
    for (const cert of CERTIFICATIONS) expect(screen.getByText(cert.name)).toBeInTheDocument();
    expect(screen.getAllByText('In progress')).toHaveLength(CERTIFICATIONS.length);
    expect(screen.queryByText(/unlocked/i)).not.toBeInTheDocument();
  });
});

describe('Experience', () => {
  it('shows the promotion path, clients and education', () => {
    renderWithMode(<Experience index="01" />, { mode: 'recruiter' });
    const [job] = EXPERIENCE;
    expect(screen.getByRole('heading', { name: new RegExp(job.roles[0].title) })).toHaveTextContent('Promoted');
    for (const role of job.roles) expect(screen.getByText(role.period)).toBeInTheDocument();
    expect(screen.getByText(job.clients.join(' · '))).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: EDUCATION[0].degree })).toBeInTheDocument();
  });

  it('frames the promotion as a level up and education as the origin story in Play Mode', () => {
    renderWithMode(<Experience index="01" />);
    expect(screen.getByText(/level up/i)).toBeInTheDocument();
    expect(screen.getByText(/origin story/i)).toBeInTheDocument();
  });
});
