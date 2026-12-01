import { Award, Star, Trophy, Medal, Lock, BadgeCheck, Hourglass, ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AWARDS, CERTIFICATIONS, isEarned } from '../data/achievements';
import { useMode } from '../context/mode';

const AWARD_ICONS = {
  award: { Icon: Award, color: 'text-amber-400' },
  trophy: { Icon: Trophy, color: 'text-emerald-400' },
  star: { Icon: Star, color: 'text-accent' },
  medal: { Icon: Medal, color: 'text-sky-400' },
};

const AwardIcon = ({ name, size }) => {
  const { Icon, color } = AWARD_ICONS[name] ?? AWARD_ICONS.award;
  return <Icon className={color} size={size} aria-hidden="true" />;
};

/** Stand-in for awards that have no photo: a large emblem on a soft accent gradient. */
const AwardEmblem = ({ award }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent/15 via-canvas to-accent-2/15" aria-hidden="true">
    <div className="p-5 rounded-full play:rounded-md bg-canvas/80 border border-line shadow-lg transition-transform duration-500 group-hover:scale-110">
      <AwardIcon name={award.icon} size={44} />
    </div>
    <p className="font-mono text-xs font-bold tracking-[0.3em] uppercase text-muted">{award.date}</p>
  </div>
);

const Certifications = () => {
  const { isPlay } = useMode();
  const earned = CERTIFICATIONS.filter(isEarned).length;

  if (CERTIFICATIONS.length === 0) {
    // Nothing to show recruiters yet; Play Mode hints that the slots exist
    if (!isPlay) return null;
    return (
      <div className="panel mt-8 flex flex-col sm:flex-row sm:items-center gap-3 px-6 py-5 border-dashed">
        <Lock size={20} className="text-muted shrink-0" aria-hidden="true" />
        <p className="font-mono text-sm text-body">
          <span className="font-bold tracking-[0.2em] uppercase text-muted">Certifications · 0 unlocked</span>
          <span className="block sm:inline sm:ml-3 text-muted">Slots reserved — currently in training.</span>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <h3 className="mb-5 flex flex-wrap items-baseline gap-x-3 text-xl font-bold text-ink play:font-mono play:uppercase play:tracking-widest play:text-base">
        Certifications
        {isPlay && (
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent-2">
            {earned} / {CERTIFICATIONS.length} unlocked
          </span>
        )}
      </h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CERTIFICATIONS.map((cert) => {
          const done = isEarned(cert);
          const Icon = done ? BadgeCheck : Hourglass;
          return (
            <li key={cert.id} className={`panel p-6 flex gap-4 ${done ? '' : 'border-dashed'}`}>
              <Icon size={24} className={`shrink-0 ${done ? 'text-accent' : 'text-muted'}`} aria-hidden="true" />
              <div>
                <p className="font-bold text-ink leading-snug">{cert.name}</p>
                <p className="mt-1 text-sm text-body">
                  {cert.issuer} ·{' '}
                  {done ? (
                    cert.date
                  ) : (
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent-2">
                      {isPlay ? 'In training' : 'In progress'}
                    </span>
                  )}
                </p>
                {done && cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4">
                    Verify credential <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const Achievements = ({ index }) => {
  const { isPlay } = useMode();

  return (
    <section id="achievements" className="py-10 md:py-12 scroll-mt-20 animate-fade-up">
      <SectionHeading index={index} play="Achievements" plain="Achievements" tagline="awards & milestones" icon={Trophy} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {AWARDS.map((award) => (
          <article
            key={award.id}
            className="panel flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 group"
          >
            <div className="relative h-56 w-full bg-line shrink-0 overflow-hidden">
              {award.image ? (
                <img
                  src={award.image}
                  alt={`${award.title} award ceremony`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <AwardEmblem award={award} />
              )}
              {isPlay && (
                <span className="absolute top-3 left-3 px-2 py-1 rounded-sm bg-canvas/85 backdrop-blur font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-accent border border-accent/40">
                  Achievement unlocked
                </span>
              )}
            </div>

            <div className="flex flex-col p-6 flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-2xl play:rounded-sm bg-canvas/70 border border-line" aria-hidden="true">
                  <AwardIcon name={award.icon} size={22} />
                </div>
                <span className="text-xs font-bold font-mono px-3 py-1 rounded-full play:rounded-sm bg-accent/10 text-accent">
                  {award.date}
                </span>
              </div>
              <h3 className="text-xl font-bold text-ink mb-3 play:font-mono play:uppercase play:text-lg play:tracking-wide">{award.title}</h3>
              <p className="text-body leading-relaxed text-sm">{award.description}</p>
            </div>
          </article>
        ))}
      </div>

      <Certifications />
    </section>
  );
};

export default Achievements;
