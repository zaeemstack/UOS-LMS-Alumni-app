import { Alumnus, DepartmentConfig, DepartmentEvent } from '../types/alumni';

export const DEFAULT_CONFIG: DepartmentConfig = {
  universityName: 'University Physics',
  hodName: 'Dr. S. Rahman',
  hodEmail: 'hod.physics@university.edu',
  hodPasscode: 'HOD2026',
};

export const INITIAL_ALUMNI: Alumnus[] = [
  {
    id: 'alum-1',
    fullName: 'Dr. Ayesha Bukhari',
    batchYear: '2018',
    degree: 'PhD',
    field: 'Quantum Computing',
    jobTitle: 'Senior Quantum Physicist',
    company: 'QubitLabs',
    cityCountry: 'Zurich, Switzerland',
    email: 'ayesha.bukhari@qubitlabs.ch',
    linkedInUrl: 'https://linkedin.com/in/ayesha-bukhari-physics',
    githubUrl: 'https://github.com/abukhari-quantum',
    portfolioUrl: 'https://ayeshabukhari.physics.dev/portfolio',
    scholarUrl: 'https://scholar.google.com',
    researchGateUrl: 'https://www.researchgate.net',
    websiteUrl: 'https://ayeshabukhari.physics.dev',
    about:
      'Leading superconducting qubit error-correction research at QubitLabs. My undergraduate quantum mechanics and solid-state lab courses built the foundation for cryogenic hardware design.',
    career: [
      {
        title: 'Senior Quantum Physicist',
        company: 'QubitLabs',
        period: '2022 – Present',
        summary: 'Architecting low-noise microwave control stacks for 64-qubit processors.',
        isCurrent: true,
      },
      {
        title: 'Postdoctoral Research Fellow',
        company: 'ETH Quantum Center',
        period: '2020 – 2022',
      },
    ],
    education: [
      {
        degree: 'BS Physics',
        institution: 'Department of Physics',
        year: 'Batch 2018',
      },
      {
        degree: 'PhD Applied Quantum Physics',
        institution: 'ETH Zurich',
        year: '2022',
      },
    ],
    publications: [
      {
        title: 'Cross-Resonance Gate Fidelity in Fluxonium Arrays (PRL)',
        year: '2024',
      },
      {
        title: 'Cryogenic Multiplexing Patent EP-419023',
        year: '2023',
      },
    ],
    skills: ['Quantum Optics', 'Cryogenics', 'Python / Qiskit', 'RF Engineering'],
    openToMentoring: true,
    featured: true,
  },
  {
    id: 'alum-2',
    fullName: 'Chaudhry Danish',
    batchYear: '2020',
    degree: 'MS',
    field: 'Photonics & Laser',
    jobTitle: 'Optical Systems Engineer',
    company: 'Lumina Photonics',
    cityCountry: 'Munich, Germany',
    email: 'c.danish@luminaphotonics.de',
    linkedInUrl: 'https://linkedin.com/in/chaudhry-danish',
    githubUrl: 'https://github.com/cdanish-optics',
    portfolioUrl: 'https://cdanish-optics.github.io',
    scholarUrl: 'https://scholar.google.com',
    researchGateUrl: 'https://www.researchgate.net',
    websiteUrl: 'https://luminaphotonics.de',
    about:
      'Designing ultrafast fiber lasers for precision semiconductor lithography. University optics labs sparked my passion for interferometry and nonlinear waveguides.',
    career: [
      {
        title: 'Optical Systems Engineer',
        company: 'Lumina Photonics',
        period: '2023 – Present',
        summary: 'Leading beam-shaping and femtosecond pulse characterization.',
        isCurrent: true,
      },
      {
        title: 'Graduate Photonics Researcher',
        company: 'Max Planck Institute',
        period: '2020 – 2023',
      },
    ],
    education: [
      {
        degree: 'BS Physics',
        institution: 'Department of Physics',
        year: 'Batch 2020',
      },
      {
        degree: 'MS Laser & Photonics',
        institution: 'TU Munich',
        year: '2022',
      },
    ],
    publications: [
      {
        title: 'High-Power Chirped Pulse Amplification in Yb-Doped Fibers',
        year: '2023',
      },
      {
        title: 'European Photonics Young Investigator Award',
        year: '2024',
      },
    ],
    skills: ['Zemax', 'Laser Physics', 'COMSOL', 'Interferometry'],
    openToMentoring: true,
    featured: true,
  },
  {
    id: 'alum-3',
    fullName: 'Eman Farooq',
    batchYear: '2021',
    degree: 'MS',
    field: 'Data & AI',
    jobTitle: 'Applied ML Scientist',
    company: 'CERN OpenLab',
    cityCountry: 'Geneva, Switzerland',
    email: 'eman.farooq@cern-alumni.org',
    linkedInUrl: 'https://linkedin.com/in/eman-farooq',
    githubUrl: 'https://github.com/emanfarooq-hep',
    portfolioUrl: 'https://emanfarooq.io/projects',
    scholarUrl: 'https://scholar.google.com',
    websiteUrl: 'https://emanfarooq.io',
    about:
      'Applying graph neural networks to high-energy particle collision reconstruction. Statistical mechanics and computational physics gave me the mathematical rigor for modern ML.',
    career: [
      {
        title: 'Applied ML Scientist',
        company: 'CERN OpenLab',
        period: '2023 – Present',
        summary: 'Real-time trigger anomaly detection on LHC calorimeter streams.',
        isCurrent: true,
      },
      {
        title: 'Data Science Intern',
        company: 'Desy Hamburg',
        period: '2021 – 2022',
      },
    ],
    education: [
      {
        degree: 'BS Physics',
        institution: 'Department of Physics',
        year: 'Batch 2021',
      },
      {
        degree: 'MS Computational Physics',
        institution: 'University of Geneva',
        year: '2023',
      },
    ],
    publications: [
      {
        title: 'Graph Attention Networks for Jet Tagging at HL-LHC',
        year: '2024',
      },
    ],
    skills: ['PyTorch', 'Statistical Mechanics', 'C++ / ROOT', 'Particle Physics'],
    openToMentoring: true,
    featured: true,
  },
  {
    id: 'alum-4',
    fullName: 'Bilal Hassan',
    batchYear: '2019',
    degree: 'PhD',
    field: 'Semiconductors',
    jobTitle: 'Device Physics Lead',
    company: 'Nordic Silicon',
    cityCountry: 'Eindhoven, Netherlands',
    email: 'bilal.hassan@nordicsilicon.nl',
    linkedInUrl: 'https://linkedin.com/in/bilal-hassan-semi',
    scholarUrl: 'https://scholar.google.com',
    researchGateUrl: 'https://www.researchgate.net',
    about:
      'Working on wide-bandgap GaN power electronics and TCAD modeling. Solid-state physics electives helped me bridge condensed matter theory with fab engineering.',
    career: [
      {
        title: 'Device Physics Lead',
        company: 'Nordic Silicon',
        period: '2023 – Present',
        summary: 'Simulating thermal breakdown in 1200V GaN-on-Si transistors.',
        isCurrent: true,
      },
      {
        title: 'Process Integration Engineer',
        company: 'ASML Partners',
        period: '2020 – 2023',
      },
    ],
    education: [
      {
        degree: 'BS Physics',
        institution: 'Department of Physics',
        year: 'Batch 2019',
      },
      {
        degree: 'PhD Nanoelectronics',
        institution: 'TU Eindhoven',
        year: '2023',
      },
    ],
    publications: [
      {
        title: 'Trap-Assisted Tunneling in Vertical GaN HEMTs',
        year: '2023',
      },
    ],
    skills: ['TCAD', 'Condensed Matter', 'GaN Devices', 'Cleanroom Metrology'],
    openToMentoring: true,
    featured: false,
  },
  {
    id: 'alum-5',
    fullName: 'Sana Tariq',
    batchYear: '2022',
    degree: 'MS',
    field: 'Medical Physics',
    jobTitle: 'Clinical Medical Physicist',
    company: 'Aga Khan Hospital',
    cityCountry: 'Karachi, Pakistan',
    email: 'sana.tariq@medicalphysics.pk',
    linkedInUrl: 'https://linkedin.com/in/sana-tariq-medphys',
    researchGateUrl: 'https://www.researchgate.net',
    about:
      'Specializing in radiation dosimetry, MRI quality assurance, and proton therapy treatment planning.',
    career: [
      {
        title: 'Clinical Medical Physicist',
        company: 'Aga Khan Hospital',
        period: '2024 – Present',
        summary: 'Calibrating linear accelerators and IMRT patient QA protocols.',
        isCurrent: true,
      },
      {
        title: 'Medical Physics Resident',
        company: 'Shaukat Khanum',
        period: '2022 – 2024',
      },
    ],
    education: [
      {
        degree: 'BS Physics',
        institution: 'Department of Physics',
        year: 'Batch 2022',
      },
      {
        degree: 'MS Medical Physics',
        institution: 'PIEAS',
        year: '2024',
      },
    ],
    publications: [
      {
        title: 'Monte Carlo Dose Verification for Pediatric Craniospinal Irradiation',
        year: '2024',
      },
    ],
    skills: ['Radiation Dosimetry', 'GEANT4', 'MRI QA', 'DICOM'],
    openToMentoring: false,
    featured: false,
  },
  {
    id: 'alum-6',
    fullName: 'Hamza Qureshi',
    batchYear: '2023',
    degree: 'BS',
    field: 'Renewable Energy',
    jobTitle: 'Solar Cell R&D Engineer',
    company: 'HelioGrid Energy',
    cityCountry: 'Austin, USA',
    email: 'hamza.qureshi@heliogrid.com',
    linkedInUrl: 'https://linkedin.com/in/hamza-qureshi-pv',
    githubUrl: 'https://github.com/hqureshi-solar',
    about:
      'Developing tandem perovskite-silicon photovoltaic cells. My senior-year thin-film spectroscopy project directly led to my current R&D role.',
    career: [
      {
        title: 'Solar Cell R&D Engineer',
        company: 'HelioGrid Energy',
        period: '2024 – Present',
        summary: 'Improving moisture stability in tandem perovskite absorbers.',
        isCurrent: true,
      },
    ],
    education: [
      {
        degree: 'BS Physics',
        institution: 'Department of Physics',
        year: 'Batch 2023',
      },
    ],
    publications: [
      {
        title: 'Passivation Strategies for 29% Efficient Tandem Cells',
        year: '2025',
      },
    ],
    skills: ['Photovoltaics', 'Spectroscopy', 'Thin Films', 'MATLAB'],
    openToMentoring: true,
    featured: false,
  },
];

export const INITIAL_EVENTS: DepartmentEvent[] = [
  {
    id: 'evt-1',
    title: 'Annual Physics Alumni Colloquium 2027',
    date: 'Jan 24, 2027',
    time: '10:30 AM PKT',
    location: 'Main Physics Auditorium & Zoom',
    speaker: 'Dr. Ayesha Bukhari (Batch 2018)',
    batchTag: 'All Batches',
    description:
      'Keynote on building fault-tolerant quantum processors and transitioning from BS Physics to international deep-tech labs.',
    category: 'Colloquium',
  },
  {
    id: 'evt-2',
    title: 'Photonics & Semiconductor Career Panel',
    date: 'Feb 12, 2027',
    time: '04:00 PM PKT',
    location: 'Virtual Alumni Townhall',
    speaker: 'Chaudhry Danish & Bilal Hassan',
    batchTag: 'Batch 2019–2020',
    description:
      'Live Q&A on European MS/PhD scholarships, cleanroom careers, and portfolio prep for physics graduates.',
    category: 'Career Talk',
  },
  {
    id: 'evt-3',
    title: 'Golden Jubilee Batch Homecoming',
    date: 'Mar 18, 2027',
    time: '02:00 PM PKT',
    location: 'Department Lawn & Optics Lab',
    speaker: 'Hosted by HOD Physics',
    batchTag: 'Batch 2015–2025',
    description:
      'Campus reunion, lab walkthroughs with current undergraduate researchers, and mentorship speed-matching.',
    category: 'Reunion',
  },
];
