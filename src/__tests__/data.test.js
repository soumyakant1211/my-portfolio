import { describe, it, expect } from 'vitest';
import { PROFILE } from '../data/profile';
import { SKILLS, LOADOUT } from '../data/skills';
import { EXPERIENCE, allBullets } from '../data/experience';
import { LEARNING } from '../data/learning';

// Guards on what the portfolio and resume claim, so edits don't quietly undo positioning decisions
const loadoutItems = LOADOUT.flatMap((slot) => slot.items);
const slot = (name) => LOADOUT.find((s) => s.slot === name)?.items ?? [];

describe('portfolio and resume content', () => {
  it('does not list Kubernetes or Azure as skills', () => {
    const claimed = [...loadoutItems, ...SKILLS.map((s) => s.name), PROFILE.resumeHeadline, ...PROFILE.focus, ...LEARNING.map((n) => n.name)];
    for (const text of claimed) {
      expect(text).not.toMatch(/kubernetes|azure/i);
    }
    expect(EXPERIENCE[0].stack.join(' ')).not.toMatch(/kubernetes|azure/i);
  });

  it('keeps automation out of the headline and class', () => {
    expect(PROFILE.resumeHeadline).not.toMatch(/automation|sdet|qa/i);
    expect(PROFILE.classes.join(' ')).not.toMatch(/automation/i);
  });

  it('lists the requested languages, tools and practices', () => {
    expect(slot('Languages')).toEqual(expect.arrayContaining(['Python', 'Go', 'JavaScript', 'Rust (foundational)']));
    expect(slot('Tools & Practices')).toEqual(expect.arrayContaining(['GitHub', 'Bitbucket', 'Jira', 'SDLC']));
    expect(slot('Operating Systems')).toEqual(['Linux', 'Windows']);
    expect(slot('Cloud & DevOps')).toContain('Docker');
  });

  it('gives every role its own bullets, newest role first', () => {
    const [job] = EXPERIENCE;
    expect(job.roles.map((r) => r.title)).toEqual(['Senior Software Engineer', 'Software Engineer']);
    for (const role of job.roles) expect(role.bullets.length).toBeGreaterThan(0);
    expect(job.roles[0].bullets.some((b) => b.includes('Telegraf'))).toBe(true);
    expect(allBullets(job)).toHaveLength(job.roles.reduce((n, r) => n + r.bullets.length, 0));
  });
});
