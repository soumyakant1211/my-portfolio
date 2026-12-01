// Career timeline ("Journey" in Play Mode) and the resume's Experience section.
// Newest first. Bullets are written for applicant tracking systems: action verb + what + result.
export const EXPERIENCE = [
  {
    id: 'relevance-lab',
    company: 'Relevance Lab',
    location: 'Bengaluru, India',
    clients: ['PolySign (crypto platform)', 'Johnson & Johnson (Medical Systems)'],
    // Newest role first; more than one role means a promotion. Each role lists what was done in it.
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Apr 2025 – Present',
        bullets: [
          'Developed custom Telegraf input plugins in Go to collect database metrics from 8 managed services across AWS RDS (PostgreSQL, MySQL, SQL Server, Oracle) and Azure (PostgreSQL, MySQL, SQL Server, SQL Managed Instance).',
          'Authored Helm charts and deployed the plugins to dev clusters across global and China regions.',
          'Reviewed code and pull requests, mentored new hires, and worked with clients on requirements, defect triage and release sign-off.',
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Aug 2022 – Mar 2025',
        bullets: [
          'Built Python tooling that captures application screenshots, generates structured documents and PDFs, and uploads artifacts to Amazon S3, cutting manual documentation effort by 50%.',
          'Integrated test suites into Jenkins and CircleCI CI/CD pipelines, cutting build validation time by 60%.',
          'Designed reusable test frameworks with PyTest, Selenium and Robot Framework, raising test coverage to ~90% and cutting regression run time by 40%; validated REST APIs to ~95% endpoint coverage.',
        ],
      },
    ],
    stack: ['Go', 'Telegraf', 'Helm', 'Docker', 'Python', 'AWS', 'Jenkins', 'CircleCI', 'PyTest', 'Selenium', 'Postman', 'Jira', 'Bitbucket'],
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    // One-line version for the resume
    short: 'B.Tech in Computer Science and Engineering — Trident Academy of Technology (BPUT), Odisha',
    school: 'Trident Academy of Technology, Biju Patnaik University of Technology',
    location: 'Odisha, India',
    period: 'Aug 2018 – Jul 2022',
  },
];

/** Every bullet across a job's roles, newest first. */
export const allBullets = (job) => job.roles.flatMap((role) => role.bullets);
