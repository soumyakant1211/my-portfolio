// Awards and milestones, newest first. Also feeds the resume.
// `image` is optional; awards without a photo show an emblem instead.
export const AWARDS = [
  {
    id: 'spot-award-2026',
    title: 'Spot Award',
    date: 'Nov 2026',
    icon: 'medal',
    description:
      'For ownership of the J&J DB Observability project: enabling the metrics collectors for the Global and IC China deployments so dashboards and alerts were completed on schedule.',
    short: 'Ownership of DB Observability collectors for Global and IC China deployments',
  },
  {
    id: 'monthly-i-appreciate-2026',
    title: 'Monthly I Appreciate',
    date: 'Sep 2026',
    icon: 'award',
    description:
      'For implementing database metrics collection across every existing database in all accounts, learning new technologies and collaborating with cross-functional teams.',
    short: 'Database metrics collection across all accounts',
  },
  {
    id: 'monthly-i-appreciate',
    title: 'Monthly I Appreciate',
    date: 'Nov 2024',
    icon: 'award',
    description: 'For rapid adaptation to Robot Framework and delivering an end-to-end automated document generation solution.',
    // One-line version for the resume
    short: 'Rapid Robot Framework adoption and an end-to-end document generation solution',
    image: '/award_photo_1.webp',
  },
  {
    id: 'excellence-in-delivery',
    title: 'Excellence in Delivery – Execution',
    date: 'May 2024',
    icon: 'trophy',
    description: 'Team award recognizing the team’s execution on project delivery.',
    short: 'Team award for project delivery',
    image: '/award_photo_2.webp',
  },
  {
    id: 'rising-star',
    title: 'Rising Star',
    date: 'Feb 2023',
    icon: 'star',
    description: 'For automation impact, rapid upskilling in Rust and JavaScript, and test coverage improvement.',
    short: 'Automation impact, rapid upskilling (Rust, JavaScript) and coverage gains',
    image: '/award_photo_3.webp',
  },
];

// Certifications.
// Shape: { id, name, issuer, status: 'earned' | 'in-progress', date?, credentialUrl? }
// Keep 'in-progress' only while you are actively preparing; switch to 'earned' with a date when you pass.
export const CERTIFICATIONS = [
  {
    id: 'terraform-associate',
    name: 'HashiCorp Certified: Terraform Associate (004)',
    short: 'Terraform Associate (004)',
    issuer: 'HashiCorp',
    status: 'in-progress',
  },
  {
    id: 'aws-developer-associate',
    name: 'AWS Certified Developer – Associate',
    short: 'AWS Developer – Associate',
    issuer: 'Amazon Web Services',
    status: 'in-progress',
  },
  {
    id: 'aws-ml-engineer-associate',
    name: 'AWS Certified Machine Learning Engineer – Associate (MLA-C01)',
    short: 'AWS Machine Learning Engineer – Associate',
    issuer: 'Amazon Web Services',
    status: 'in-progress',
  },
];

export const isEarned = (cert) => cert.status === 'earned';
