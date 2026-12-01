import { Briefcase, GraduationCap, ScrollText } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EXPERIENCE, EDUCATION } from '../data/experience';
import { useMode } from '../context/mode';

const TimelineNode = ({ icon }) => {
  const Icon = icon;
  return (
  <div className="flex items-center justify-center w-10 h-10 mt-6 shrink-0 z-10 rounded-full play:rounded-sm play:rotate-45 border-4 play:border-2 border-canvas play:border-accent bg-accent/15 text-accent shadow-sm play:shadow-[0_0_16px] play:shadow-accent/50 transition-transform group-hover:scale-110">
    <Icon size={16} className="play:-rotate-45" aria-hidden="true" />
  </div>
  );
};

const ChapterLabel = ({ number, suffix }) => (
  <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-accent-2 mb-2">
    Chapter {String(number).padStart(2, '0')}
    {suffix && ` · ${suffix}`}
  </p>
);

const periodChip = 'text-sm font-bold text-accent font-mono bg-accent/10 px-3 py-1 rounded-full play:rounded-sm w-fit shrink-0';

const Job = ({ exp, chapter }) => {
  const { isPlay } = useMode();
  const promoted = exp.roles.length > 1;

  return (
    <article className="panel w-[calc(100%-4rem)] ml-6 p-6 md:p-8 transition-all hover:-translate-y-1 hover:border-accent/40">
      {isPlay && <ChapterLabel number={chapter} />}

      <p className="font-semibold text-ink text-xl md:text-2xl play:font-mono play:tracking-tight">
        {isPlay && <span className="font-mono text-sm text-muted font-medium">Guild · </span>}
        {exp.company} <span className="text-muted font-medium text-base">· {exp.location}</span>
      </p>
      {exp.clients?.length > 0 && (
        <p className="mt-1 text-sm text-muted">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase">{isPlay ? 'Quest givers' : 'Clients'}:</span>{' '}
          {exp.clients.join(' · ')}
        </p>
      )}

      {/* Newest role first, each with what was done in it — shows the promotion path */}
      <div className="mt-6 space-y-7">
        {exp.roles.map((role, i) => (
          <div key={role.title}>
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2 mb-3">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg md:text-xl font-bold text-ink play:font-mono play:tracking-tight">
                {role.title}
                {promoted && i === 0 && (
                  <span className="px-2 py-0.5 rounded-full play:rounded-sm text-[11px] font-bold font-mono uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                    {isPlay ? '▲ Level up' : 'Promoted'}
                  </span>
                )}
              </h3>
              <span className={periodChip}>{role.period}</span>
            </div>
            <ul className="space-y-3">
              {role.bullets.map((bullet) => (
                <li key={bullet} className="text-body text-sm md:text-base leading-relaxed flex items-start gap-3">
                  <span className="text-accent mt-1 shrink-0" aria-hidden="true">▹</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-line">
        <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-muted mb-3">
          {isPlay ? 'Gear used' : 'Technologies'}
        </p>
        <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
          {exp.stack.map((skill) => (
            <li key={skill} className="px-3 py-1 rounded-full play:rounded-sm text-xs font-semibold font-mono bg-accent/10 text-accent border border-accent/20">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

const Education = ({ edu, chapter }) => {
  const { isPlay } = useMode();
  return (
    <article className="panel w-[calc(100%-4rem)] ml-6 p-6 md:p-8">
      {isPlay && <ChapterLabel number={chapter} suffix="Origin story" />}
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-2 mb-2">
        <h3 className="text-lg md:text-xl font-bold text-ink play:font-mono play:tracking-tight">{edu.degree}</h3>
        <span className={periodChip}>{edu.period}</span>
      </div>
      <p className="text-body">
        {edu.school} <span className="text-muted">· {edu.location}</span>
      </p>
    </article>
  );
};

const Experience = ({ index }) => {
  // Oldest entry is chapter 01, so chapters count down from the newest job
  const total = EXPERIENCE.length + EDUCATION.length;

  return (
    <section id="experience" className="py-10 md:py-12 scroll-mt-20 animate-fade-up">
      <SectionHeading index={index} play="Journey" plain="Experience" tagline="career timeline" icon={ScrollText} />

      <ol className="space-y-8 relative before:absolute before:inset-y-0 before:left-5 before:-translate-x-px before:w-0.5 before:bg-gradient-to-b before:from-accent/50 before:via-accent-2/30 before:to-transparent">
        {EXPERIENCE.map((exp, i) => (
          <li key={exp.id} className="relative flex items-start group">
            <TimelineNode icon={Briefcase} />
            <Job exp={exp} chapter={total - i} />
          </li>
        ))}
        {EDUCATION.map((edu, i) => (
          <li key={edu.id} className="relative flex items-start group">
            <TimelineNode icon={GraduationCap} />
            <Education edu={edu} chapter={EDUCATION.length - i} />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
