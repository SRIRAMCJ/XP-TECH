import { EventItem, OpportunityItem, BlogPostItem, ContactMessage, CommunityMember, RsvpItem } from './types';

// ==========================================
// 14 Core XP-Tech Initiatives (From Official PDF)
// ==========================================
export interface Initiative {
  id: string;
  title: string;
  category: 'Core Community' | 'Technical Growth' | 'Career & Ventures' | 'Ecosystem';
  description: string;
  iconName: string;
  highlight: string;
  features: string[];
}

export const XP_INITIATIVES: Initiative[] = [
  {
    id: 'networking',
    title: 'Networking',
    category: 'Core Community',
    description: 'Professional and casual, fun-mixed meetups and events connecting students, founders, professionals, and startups — building genuine relationships, not just contacts.',
    iconName: 'Users',
    highlight: 'Real Relationships, Zero Posturing',
    features: ['Curated Mixer Sessions', 'Cross-Domain Speed Networking', 'Founders & Builders Lounges', 'Casual Coffee & Code Hangouts'],
  },
  {
    id: 'events-meetups',
    title: 'Events & Meetups',
    category: 'Core Community',
    description: 'Online and in-person gatherings, starting in Chennai and scaling globally — from small casual get-togethers to large community meetups.',
    iconName: 'Calendar',
    highlight: 'Chennai to Global Footprint',
    features: ['Monthly In-Person Meetups in Chennai', 'Global Virtual Townhalls', 'Hands-on Tech Demos', 'Interactive Q&A Sessions'],
  },
  {
    id: 'technology-updates',
    title: 'Technology Updates',
    category: 'Technical Growth',
    description: 'Curated updates on the latest in AI, software, tools, and industry trends — keeping the community ahead of the curve.',
    iconName: 'TrendingUp',
    highlight: 'Signal Over Noise',
    features: ['Weekly Tech Briefs & Digests', 'AI & ML Breakthrough Breakdowns', 'Emerging Framework Analysis', 'Open-Source Tool Spotlights'],
  },
  {
    id: 'building-innovation',
    title: 'Building & Innovation',
    category: 'Technical Growth',
    description: 'A space to turn raw ideas into real projects and products, with peer support and shared problem-solving along the way.',
    iconName: 'Wrench',
    highlight: 'From Ideation to Execution',
    features: ['Weekend Project Sprints', 'Architecture Review Tables', 'Product Feedback Sessions', 'Early Adopter User Testing'],
  },
  {
    id: 'learn-knowledge-sharing',
    title: 'Learn & Knowledge Sharing',
    category: 'Technical Growth',
    description: 'Workshops, talks, and resource drops covering technical skills, career growth, and startup fundamentals.',
    iconName: 'BookOpen',
    highlight: 'Practical, Hands-on Learning',
    features: ['Deep-dive Tech Masterclasses', 'Live Coding Workshops', 'Startup Fundamentals Clinics', 'Curated Learning Roadmaps'],
  },
  {
    id: 'competitions-challenges',
    title: 'Competitions & Challenges',
    category: 'Technical Growth',
    description: 'Hackathons, coding challenges, and pitch contests that reward creativity, speed, and execution.',
    iconName: 'Trophy',
    highlight: 'Reward for Relentless Execution',
    features: ['48-Hour Rapid Hackathons', 'Algorithmic Problem-Solving Contests', 'Seed Pitch Challenges', 'Recognition & Industry Prizes'],
  },
  {
    id: 'mentorship-connects',
    title: 'Mentorship & 1:1 Connects',
    category: 'Career & Ventures',
    description: 'Linking students and early-stage founders with experienced professionals for direct guidance and support.',
    iconName: 'Compass',
    highlight: 'Actionable Career & Venture Guidance',
    features: ['Matched 1:1 Advisory Calls', 'Resume & Portfolio Roasts', 'Founder Pitch Deck Teardowns', 'Career Transition Guidance'],
  },
  {
    id: 'opportunities-board',
    title: 'Opportunities Board',
    category: 'Career & Ventures',
    description: 'Jobs, internships, freelance gigs, and co-founder matching — turning community connections into real careers.',
    iconName: 'Briefcase',
    highlight: 'Exclusive Community Hiring Pool',
    features: ['Vetted Tech Job Postings', 'Paid High-Growth Internships', 'Direct Founder-to-Engineer Matching', 'Freelance Contract Gigs'],
  },
  {
    id: 'showcases-demo-days',
    title: 'Showcases & Demo Days',
    category: 'Career & Ventures',
    description: 'A stage for members to present their projects and startups, and receive honest, constructive feedback.',
    iconName: 'Presentation',
    highlight: 'Launchpad for Builder Products',
    features: ['Quarterly Virtual Demo Days', 'Investor & Angel Showcase Panels', 'Constructive Peer Review', 'Live Product Feedback'],
  },
  {
    id: 'podcasts-amas',
    title: 'Podcasts & AMAs',
    category: 'Ecosystem',
    description: 'Real conversations with founders, engineers, and innovators — sharing lessons from the field.',
    iconName: 'Mic',
    highlight: 'Unfiltered Engineering & Startup Realities',
    features: ['Live Twitter Spaces / Discord AMAs', 'Founder War Stories & Postmortems', 'Engineering Leadership Interviews', 'Open Audience Q&A'],
  },
  {
    id: 'collaborations',
    title: 'Collaborations',
    category: 'Ecosystem',
    description: 'Partnering with colleges, startups, and other communities to run joint events and expand our reach.',
    iconName: 'Globe',
    highlight: 'Collective Tech Ecosystem Growth',
    features: ['University Tech Club Partnerships', 'Startup Incubator Co-events', 'Cross-Community Hackathons', 'Sponsorship Bridges'],
  },
  {
    id: 'peer-support-circle',
    title: 'Peer Support Circle',
    category: 'Core Community',
    description: 'Code reviews, pitch feedback, and accountability groups — a support system for the journey, not just the finish line.',
    iconName: 'HeartHandshake',
    highlight: 'Never Build in Solitude',
    features: ['Weekly Accountability Check-ins', 'Async GitHub Code Reviews', 'Pitch Polish Circles', 'Mental Wellbeing for Builders'],
  },
  {
    id: 'resource-sharing',
    title: 'Resource Sharing',
    category: 'Ecosystem',
    description: 'Free courses, tools, templates, and funding/grant information curated for students, builders, and early startups.',
    iconName: 'FolderArchive',
    highlight: 'Curated Open Knowledge Base',
    features: ['Startup Legal & Pitch Templates', 'Student Cloud Credits & Perks', 'Curated Open Source Stacks', 'Grant & Accelerator Directories'],
  },
  {
    id: 'open-source-drives',
    title: 'Open-Source Contribution Drives',
    category: 'Technical Growth',
    description: 'Guided sprints and hackathons to get members contributing to real open-source projects.',
    iconName: 'GitPullRequest',
    highlight: 'First Pull Request to Maintainer Track',
    features: ['Beginner-friendly First PR Sprints', 'Repo Maintainer Mentorship', 'Community OSS Project Bounties', 'Hacktoberfest Acceleration'],
  },
];

// ==========================================
// Leadership & Founders (From Official PDF)
// ==========================================
export const FOUNDERS_DATA = [
  {
    name: 'Febin Prince',
    role: 'Co-Founder & Creative Designer',
    initials: 'FP',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Co-founder of XperienceTechCommunity, driving the community’s vision of connecting students, founders, and professionals through meaningful events and collaboration. Passionate about human-centric design, creative storytelling, and building vibrant spaces where ideas thrive.',
    skills: ['Product Design', 'Community Architecture', 'Creative Direction', 'Brand Strategy'],
    linkedin: 'https://www.linkedin.com/in/febin-prince-005742316/',
    instagram: 'https://www.instagram.com/febzdoesstuff/',
  },
  {
    name: 'Sriram V',
    role: 'Co-Founder & AI/ML Engineer',
    initials: 'SV',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Co-founder of XperienceTechCommunity, an AI/ML engineer focused on building the systems, content, and technology that power the community’s growth. Committed to demystifying applied AI, shipping resilient platforms, and empowering builders to turn research into impact.',
    skills: ['Applied AI & LLMs', 'Full-Stack Architecture', 'System Scalability', 'Developer Ecosystems'],
    linkedin: 'https://www.linkedin.com/in/sri-ram-v15/',
    instagram: 'https://www.instagram.com/sri_rxm/',
  },
];

// ==========================================
// 10 Verified Sample Events
// ==========================================
export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'ev-01',
    slug: 'xp-tech-chennai-ai-meetup',
    title: 'XP-Tech Chennai Meetup #01: AI & Systems Builders',
    description: 'An exclusive in-person XP-Tech community gathering in Chennai exploring multi-agent architectures and local LLM deployments with our core team.',
    longDescription: 'Join the XP-Tech founding team at the heart of Chennai’s tech corridor for an action-packed evening! Featuring live architecture teardowns, lightning talks on production agentic workflows, and high-energy networking over filter coffee and snacks.',
    category: 'MEETUP',
    date: '2026-12-12',
    time: '5:30 PM - 8:30 PM IST',
    location: 'IIT Madras Research Park, Taramani, Chennai',
    isVirtual: false,
    capacity: 120,
    rsvpsCount: 94,
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Sriram V', role: 'AI/ML Engineer & Co-Founder', company: 'XP-Tech' },
      { name: 'Febin Prince', role: 'Creative Designer & Co-Founder', company: 'XP-Tech' },
    ],
    status: 'UPCOMING',
    tags: ['XP-Tech Official', 'AI & Systems', 'Chennai Chapter', 'In-Person'],
  },
  {
    id: 'ev-02',
    slug: 'xp-tech-global-agentic-hackathon',
    title: 'XP-Tech Flagship 48h Autonomous Hackathon',
    description: 'Official XP-Tech global virtual hackathon challenging our community builders to engineer real-world solutions using autonomous coding and agentic reasoning.',
    longDescription: 'Organized exclusively by XP-Tech for our global members across 18+ countries. Direct mentorship by our founding team, ₹2,50,000+ in prize pools & API credits, plus showcase slots at our community demo day.',
    category: 'HACKATHON',
    date: '2026-12-20',
    time: '48 Hours (Starts 6:00 PM IST)',
    location: 'XP-Tech Discord & GitHub Hub',
    isVirtual: true,
    virtualLink: 'https://discord.gg/xp-tech',
    capacity: 500,
    rsvpsCount: 382,
    coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Febin Prince', role: 'Creative Director & Co-Founder', company: 'XP-Tech' },
      { name: 'Sriram V', role: 'AI/ML Engineer & Co-Founder', company: 'XP-Tech' },
    ],
    status: 'UPCOMING',
    tags: ['XP-Tech Official', 'Global Hackathon', 'Autonomous Agents', 'Prizes'],
  },
  {
    id: 'ev-03',
    slug: 'xp-tech-crafting-human-first-interfaces',
    title: 'XP-Tech Masterclass: Crafting Human-First Tech Products',
    description: 'An exclusive XP-Tech workshop hosted by Febin Prince diving into product design psychology, motion aesthetics, and Figma-to-code execution.',
    longDescription: 'Learn directly from XP-Tech co-founder Febin Prince how to transform complex software products into delightful, intuitive experiences with real-time component refactoring.',
    category: 'WORKSHOP',
    date: '2026-12-28',
    time: '7:00 PM - 9:00 PM IST',
    location: 'XP-Tech Virtual Live Room',
    isVirtual: true,
    virtualLink: 'https://meet.google.com/xp-tech-live',
    capacity: 250,
    rsvpsCount: 189,
    coverImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Febin Prince', role: 'Creative Designer & Co-Founder', company: 'XP-Tech' },
    ],
    status: 'UPCOMING',
    tags: ['XP-Tech Official', 'UI/UX Design', 'Masterclass', 'Figma to Code'],
  },
  {
    id: 'ev-04',
    slug: 'xp-tech-founder-war-stories-ama',
    title: 'XP-Tech Founder War Stories AMA: Zero to First 10k Users',
    description: 'Unfiltered, behind-the-scenes community discussion hosted by XP-Tech on early product-market fit, boot-strapping in Chennai, and lessons learned.',
    longDescription: 'An official XP-Tech community podcast & AMA session with founders who scaled from Chennai to global profitability. Full recording available for XP-Tech members.',
    category: 'AMA',
    date: '2026-11-15',
    time: '7:00 PM - 8:30 PM IST',
    location: 'XP-Tech Archive & Recording',
    isVirtual: true,
    capacity: 300,
    rsvpsCount: 295,
    coverImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Febin Prince', role: 'Co-Founder', company: 'XP-Tech' },
      { name: 'Sriram V', role: 'Co-Founder', company: 'XP-Tech' },
    ],
    status: 'PAST',
    tags: ['XP-Tech Official', 'Startups', 'AMA Recording', 'Community'],
  },
  {
    id: 'ev-05',
    slug: 'xp-tech-chennai-demo-day-01',
    title: 'XP-Tech Chennai Demo Day #01: Student & Startup Showcase',
    description: 'Ten selected builder teams pitch live prototypes to angel investors, startup founders, and technical leads from across South India.',
    longDescription: 'Join us live in Guindy for an exhilarating afternoon of product launches! Each team gets 5 minutes of pitch time followed by 3 minutes of rigorous, constructive feedback from our guest investor panel.',
    category: 'SHOWCASE',
    date: '2027-01-09',
    time: '2:00 PM - 6:00 PM IST',
    location: 'Workafella Guindy, Chennai',
    isVirtual: false,
    capacity: 150,
    rsvpsCount: 112,
    coverImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Febin Prince', role: 'Co-Founder & Host', company: 'XP-Tech' },
      { name: 'Karthik Subramanian', role: 'Angel Investor & Founder', company: 'PayFlow API' },
    ],
    status: 'UPCOMING',
    tags: ['Demo Day', 'Pitching', 'Investors', 'Chennai'],
  },
  {
    id: 'ev-06',
    slug: 'xp-tech-open-source-sprint-ceg',
    title: 'XP-Tech Open Source Sprint: First PR to Maintainer',
    description: 'Hands-on guided hack day helping 100+ students submit their first merged pull requests to prominent open-source repositories.',
    longDescription: 'In partnership with Anna University CEG, XP-Tech mentors guide attendees through Git fundamentals, branch hygiene, setting up local test harnesses, and navigating GitHub issues.',
    category: 'WORKSHOP',
    date: '2027-01-16',
    time: '10:00 AM - 4:00 PM IST',
    location: 'Anna University CEG Campus, Guindy, Chennai',
    isVirtual: false,
    capacity: 120,
    rsvpsCount: 88,
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Sriram V', role: 'Co-Founder & AI/ML Engineer', company: 'XP-Tech' },
      { name: 'Rohit Varma', role: 'Senior Backend Engineer', company: 'Zoho' },
    ],
    status: 'UPCOMING',
    tags: ['Open Source', 'GitHub', 'College Sprint', 'Mentorship'],
  },
  {
    id: 'ev-07',
    slug: 'xp-tech-design-and-code-clinic',
    title: 'XP-Tech Design & Code Clinic: Live UI/UX Teardowns',
    description: 'Bring your live SaaS or portfolio website. Febin Prince and guest designers roast and refactor UI components live on stream.',
    longDescription: 'An interactive 2-hour teardown session dissecting hierarchy, typography contrast, responsive flex layouts, and accessibility improvements for community submitted links.',
    category: 'WORKSHOP',
    date: '2027-01-23',
    time: '6:00 PM - 8:00 PM IST',
    location: 'XP-Tech YouTube Live & Discord Stage',
    isVirtual: true,
    virtualLink: 'https://youtube.com/live/xptech-clinic',
    capacity: 350,
    rsvpsCount: 215,
    coverImage: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Febin Prince', role: 'Creative Designer & Co-Founder', company: 'XP-Tech' },
      { name: 'Pooja Venkat', role: 'Lead Product Designer', company: 'Freshworks' },
    ],
    status: 'UPCOMING',
    tags: ['UI/UX', 'Design Teardown', 'Live Stream', 'Figma'],
  },
  {
    id: 'ev-08',
    slug: 'xp-tech-chennai-ai-breakfast',
    title: 'XP-Tech Chennai AI Breakfast: Local LLMs & Small Models',
    description: 'Casual morning coffee & croissants discussing quantized SLMs (Small Language Models), edge inference, and Ollama setups.',
    longDescription: 'Intimate Saturday morning roundtable for engineers actively benchmarking Llama 3, Mistral, and Gemma on Apple Silicon and Linux edge hardware.',
    category: 'MEETUP',
    date: '2027-01-30',
    time: '8:30 AM - 11:00 AM IST',
    location: 'Ciclo Cafe, Kotturpuram, Chennai',
    isVirtual: false,
    capacity: 40,
    rsvpsCount: 38,
    coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Sriram V', role: 'Co-Founder & AI/ML Engineer', company: 'XP-Tech' },
    ],
    status: 'UPCOMING',
    tags: ['Local LLMs', 'Edge AI', 'Breakfast Meetup', 'Chennai'],
  },
  {
    id: 'ev-09',
    slug: 'xp-tech-distributed-systems-summit',
    title: 'XP-Tech Systems Architecture Summit: High Throughput Services',
    description: 'Deep-dive technical sessions covering event streams, Kafka partitions, PostgreSQL tuning, and resilient microservices.',
    longDescription: 'For developers who love low latency, high concurrency, and zero downtime. Featuring real-world production postmortems from senior platform architects.',
    category: 'COMMUNITY',
    date: '2027-02-06',
    time: '3:00 PM - 7:00 PM IST',
    location: 'XP-Tech Virtual Auditorium',
    isVirtual: true,
    virtualLink: 'https://discord.gg/xp-tech',
    capacity: 400,
    rsvpsCount: 260,
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Rohit Varma', role: 'Senior Backend Engineer', company: 'Zoho' },
      { name: 'Sriram V', role: 'AI/ML Systems Lead', company: 'XP-Tech' },
    ],
    status: 'UPCOMING',
    tags: ['Distributed Systems', 'Backend', 'PostgreSQL', 'Architecture'],
  },
  {
    id: 'ev-10',
    slug: 'xp-tech-nextgen-freshman-hackathon',
    title: 'XP-Tech NextGen Builders: Inter-College Freshman Hack Challenge',
    description: 'A 24-hour beginner-friendly hackathon designed specifically for 1st and 2nd-year engineering students to ship their very first deployed web app.',
    longDescription: 'Co-hosted at SSN College of Engineering. Includes beginner tracks in Next.js, Python scripting, and generative UI tools with dedicated senior student mentors per team.',
    category: 'HACKATHON',
    date: '2027-02-20',
    time: '24 Hours (Starts 9:00 AM IST)',
    location: 'SSN College of Engineering, OMR, Chennai',
    isVirtual: false,
    capacity: 200,
    rsvpsCount: 145,
    coverImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    speakers: [
      { name: 'Febin Prince', role: 'Co-Founder', company: 'XP-Tech' },
      { name: 'Sneha Balachander', role: 'Student Campus Lead', company: 'SSN' },
    ],
    status: 'UPCOMING',
    tags: ['Beginners Track', 'Freshman Hack', 'College Campus', 'Prizes'],
  },
];

// ==========================================
// 10 Verified Sample Opportunities
// ==========================================
export const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-01',
    title: 'Applied AI / ML Systems Engineer',
    company: 'NeuralPulse Technologies',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80',
    type: 'JOB',
    location: 'Chennai / Hybrid',
    isRemote: false,
    compensation: '₹14 - ₹22 LPA + Equity',
    description: 'We are seeking an engineer passionate about deploying multi-model inference pipelines, optimizing latency, and fine-tuning open-weights models on domain datasets.',
    requirements: [
      'Proficiency in Python, PyTorch, and LangChain/LlamaIndex',
      'Hands-on experience with vector databases and RAG pipelines',
      'Solid foundations in RESTful APIs (FastAPI) and Docker',
      'Active participation in open-source or tech communities is a strong plus',
    ],
    tags: ['AI/ML', 'Python', 'PyTorch', 'Chennai', 'Full-time'],
    applyUrlOrEmail: 'careers@neuralpulse.ai',
    postedDate: '2026-11-20',
    status: 'ACTIVE',
    postedByName: 'Arun Karthik (Head of Eng)',
  },
  {
    id: 'opp-02',
    title: 'Full-Stack Developer Intern',
    company: 'Veloce Labs',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80',
    type: 'INTERNSHIP',
    location: 'Remote (India)',
    isRemote: true,
    compensation: '₹25,000 - ₹35,000 / month',
    description: '6-month paid internship with pre-placement offer (PPO) potential. You will work directly with our founding team to build real-time collaborative workspace features in Next.js 14 and Node.js.',
    requirements: [
      'Strong grasp of TypeScript, React, and modern CSS/Tailwind',
      'Familiarity with PostgreSQL and ORMs (Prisma / Drizzle)',
      'Hunger to learn fast and ship clean, tested code',
    ],
    tags: ['Internship', 'Next.js', 'TypeScript', 'Remote'],
    applyUrlOrEmail: 'internships@velocelabs.dev',
    postedDate: '2026-11-24',
    status: 'ACTIVE',
    postedByName: 'Deepa Natarajan (Founder)',
  },
  {
    id: 'opp-03',
    title: 'Technical Co-Founder (SaaS / FinTech)',
    company: 'Stealth FinTech Venture',
    type: 'CO_FOUNDER',
    location: 'Chennai / Bengaluru',
    isRemote: false,
    compensation: '20% - 35% Founding Equity',
    description: 'Ex-McKinsey product lead with committed angel backing is seeking a high-velocity Technical Co-Founder to architect and own the engineering stack for an automated cross-border treasury management platform.',
    requirements: [
      'Track record of building and shipping end-to-end web applications',
      'Strong architecture intuition around financial security, idempotency, and audit trails',
      'Excitement for zero-to-one problem solving and founder autonomy',
    ],
    tags: ['Co-Founder', 'Equity', 'FinTech', 'Zero-to-One'],
    applyUrlOrEmail: 'founders@stealthtreasury.in',
    postedDate: '2026-11-22',
    status: 'ACTIVE',
    postedByName: 'Vikram Sundaram (Founder)',
  },
  {
    id: 'opp-04',
    title: 'Design Systems & UI/UX Consultant',
    company: 'AeroCloud Software',
    type: 'FREELANCE',
    location: 'Remote',
    isRemote: true,
    compensation: '₹80,000 - ₹1,20,000 project budget',
    description: 'Short-term contract to audit, unify, and formalize our component design system in Figma and handoff production-ready Tailwind token specs.',
    requirements: [
      'Strong portfolio showcasing modern SaaS design systems',
      'Deep understanding of accessibility (WCAG AA) and responsive micro-interactions',
    ],
    tags: ['Freelance', 'Figma', 'UI/UX', 'Design System'],
    applyUrlOrEmail: 'design@aerocloud.io',
    postedDate: '2026-11-25',
    status: 'ACTIVE',
    postedByName: 'Preethi Raman',
  },
  {
    id: 'opp-05',
    title: 'Junior Backend Engineer (Go & Distributed Systems)',
    company: 'KubeStream Systems',
    type: 'JOB',
    location: 'OMR, Chennai',
    isRemote: false,
    compensation: '₹10 - ₹16 LPA',
    description: 'Build high-throughput telemetry data pipelines handling 50k events/sec. Mentored by senior architects with deep experience in cloud-native infrastructure.',
    requirements: [
      'Proficiency with Golang or modern C++',
      'Understanding of concurrency, mutexes, and goroutine patterns',
      'Basic knowledge of gRPC, protobufs, and Redis queues',
    ],
    tags: ['Golang', 'Backend', 'Chennai', 'Distributed Systems'],
    applyUrlOrEmail: 'jobs@kubestream.io',
    postedDate: '2026-11-26',
    status: 'ACTIVE',
    postedByName: 'Manoj Prabhakar',
  },
  {
    id: 'opp-06',
    title: 'Product Design Intern (Figma & UI Prototyping)',
    company: 'Aura Studio',
    type: 'INTERNSHIP',
    location: 'Chennai / Hybrid',
    isRemote: false,
    compensation: '₹20,000 / month',
    description: 'Collaborate directly with our design leads to create polished mobile and web interfaces for high-growth tech startups. Great learning environment with 1:1 design critiques.',
    requirements: [
      'Solid command of Figma auto-layout, components, and variables',
      'Good eye for typography hierarchy, whitespace, and color psychology',
      'Curiosity for interaction design and micro-animations',
    ],
    tags: ['Design Intern', 'Figma', 'UI/UX', 'Chennai'],
    applyUrlOrEmail: 'careers@aurastudio.design',
    postedDate: '2026-11-26',
    status: 'ACTIVE',
    postedByName: 'Febin Prince (Mentor)',
  },
  {
    id: 'opp-07',
    title: 'Full-Stack Next.js Contract Engineer',
    company: 'HyperScale Media',
    type: 'FREELANCE',
    location: 'Remote (Global)',
    isRemote: true,
    compensation: '₹1,50,000 fixed milestone',
    description: 'Deliver a high-speed customer portal for an analytics platform using Next.js 14 App Router, Server Actions, Tailwind CSS, and Stripe billing webhooks.',
    requirements: [
      'Proven portfolio of delivered Next.js projects',
      'Clean TypeScript code with zero lint errors',
      'Ability to complete milestone within 3 weeks',
    ],
    tags: ['Freelance', 'Next.js', 'Stripe', 'TypeScript'],
    applyUrlOrEmail: 'contracts@hyperscale.io',
    postedDate: '2026-11-27',
    status: 'ACTIVE',
    postedByName: 'Sarah Jenkins',
  },
  {
    id: 'opp-08',
    title: 'Founding AI Growth & Community Lead',
    company: 'CogniSphere AI',
    type: 'JOB',
    location: 'Bengaluru / Hybrid',
    isRemote: false,
    compensation: '₹12 - ₹18 LPA + 1% ESOPs',
    description: 'Bridge developer relations, technical writing, and grassroots community hackathons to grow our open-source agent evaluation framework.',
    requirements: [
      'Deep curiosity for AI developments and open-weights models',
      'Experience running developer workshops or technical blogging',
      'Exceptional written and oral communication skills',
    ],
    tags: ['DevRel', 'Growth', 'Community', 'AI'],
    applyUrlOrEmail: 'team@cognisphere.ai',
    postedDate: '2026-11-27',
    status: 'ACTIVE',
    postedByName: 'Harish Chander',
  },
  {
    id: 'opp-09',
    title: 'Technical Co-Founder (EdTech / Micro-Learning)',
    company: 'SkillLoop Interactive',
    type: 'CO_FOUNDER',
    location: 'Chennai, India',
    isRemote: false,
    compensation: '25% - 30% Equity + Pre-Seed Grant',
    description: 'We are reinventing developer upskilling through 5-minute interactive code puzzles with automated compiler evaluation. Looking for a builder to co-lead the platform vision.',
    requirements: [
      'Passionate about education and developer tooling',
      'Full-stack expertise across React, Dockerized sandboxes, and cloud VMs',
      'Willingness to commit full-time with founding energy',
    ],
    tags: ['Co-Founder', 'EdTech', 'Chennai', 'Equity'],
    applyUrlOrEmail: 'founders@skillloop.dev',
    postedDate: '2026-11-27',
    status: 'ACTIVE',
    postedByName: 'Nithya Soundararajan',
  },
  {
    id: 'opp-10',
    title: 'Mobile App Developer (React Native / Expo)',
    company: 'ZenFit Global',
    type: 'JOB',
    location: 'Chennai / Remote',
    isRemote: true,
    compensation: '₹9 - ₹15 LPA',
    description: 'Develop iOS and Android health-tracking companion apps using React Native, Expo, and BLE sensor synchronization.',
    requirements: [
      '2+ years of production experience in React Native and Expo',
      'Strong state management with Zustand or Redux Toolkit',
      'Experience releasing apps to Apple App Store and Google Play Console',
    ],
    tags: ['React Native', 'Mobile', 'iOS', 'Android'],
    applyUrlOrEmail: 'hiring@zenfitglobal.com',
    postedDate: '2026-11-28',
    status: 'ACTIVE',
    postedByName: 'Gautam Sethi',
  },
];

// ==========================================
// 10 Verified Sample Blog Posts
// ==========================================
export const INITIAL_BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'post-01',
    slug: 'chennai-rooted-globally-growing-vision',
    title: 'From Chennai to the World: Building an Authentic Tech Community',
    excerpt: 'Why we founded XP-Tech, the gap between traditional student clubs and ruthless corporate conferences, and our roadmap for 2026 and beyond.',
    content: `Technology moves at breakneck velocity, but the places where humans actually connect, collaborate, and support each other have grown increasingly transactional.

For years in Chennai—one of India's richest talent hubs—students were siloed into theoretical coursework, early-stage founders struggled to find trusted technical partners, and experienced engineers lacked a casual, ego-free space to mentor and build side-projects.

**XperienceTechCommunity (XP-Tech)** was born from a straightforward belief: *Where Tech Meets People*.

### The Four Pillars of Our Culture
1. **People First**: Networking isn't collecting LinkedIn connections; it's finding the person who helps you debug at 2 AM or joins you as co-founder.
2. **Relentless Building**: Talks are great, but shipping software transforms careers.
3. **Radical Knowledge Sharing**: Breaking open the "black boxes" of applied AI, distributed systems, and modern design.
4. **Unlocking Real Opportunities**: Bridging the leap from student projects to real-world employment and startup funding.

Whether you are in Chennai attending our in-person meetups or joining our hackathons from halfway across the world, you belong here.`,
    category: 'Community',
    tags: ['Community', 'Vision', 'Chennai', 'Founders'],
    author: {
      name: 'Febin Prince & Sriram V',
      role: 'Co-Founders, XP-Tech',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-20',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-02',
    slug: 'agentic-ai-engineering-guide',
    title: 'The AI Engineer Roadmap in 2026: Beyond Simple Prompting',
    excerpt: 'A practical breakdown of how engineering teams are moving from single LLM API calls to deterministic agent loops, tool validation, and test harness execution.',
    content: `The term 'AI Engineer' has undergone a massive evolution over the past 24 months. If 2023 was the era of wrapper apps, 2026 is the era of robust, self-healing agentic systems.

### Core Competencies for Modern AI Engineers:
- **Deterministic State Machines**: Using graphs and state machines instead of endless unstructured text loops.
- **Tool Protocol Architecture**: Building standardized MCP (Model Context Protocol) and OpenAPI interfaces for agents.
- **Evaluation Harnesses (Evals)**: If you can't quantitatively measure regression across model versions, you cannot ship to enterprise customers.
- **Latency & Cost Tiers**: Orchestrating fast SLMs for routing and judgment, while reserving heavy frontier models for complex multi-step planning.

At XP-Tech, our AI working groups run weekly code teardowns dissecting production repositories. Join our next workshop to get hands-on!`,
    category: 'AI & ML',
    tags: ['AI', 'Engineering', 'Agents', 'Software Architecture'],
    author: {
      name: 'Sriram V',
      role: 'Co-Founder & AI/ML Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-22',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-03',
    slug: 'designing-for-developers-and-builders',
    title: 'Why Great Tech Products Win on Design: A Creative Director’s Lens',
    excerpt: 'How aesthetics, micro-interactions, and visual storytelling turn developer utilities into viral community movements.',
    content: `Engineers often pride themselves on raw performance, but human beings adopt software based on clarity, emotion, and trust.

When Febin and Sriram designed the visual identity for XP-Tech, we consciously avoided the cold, grey, sterile palette typical of enterprise tech corporations. The interlocking **X** and **P** arrows, the electric gradient from warm sunset orange into vibrant magenta and deep royal purple, reflect human energy and forward momentum.

### Three Rules Every Technical Product Must Follow:
1. **Reduce Visual Friction**: Every form field, navigation link, and modal must feel instantaneous and purposeful.
2. **Warmth Over Monoliths**: Warm cream tones, soft ambient shadows, and legible typography invite participation rather than intimidation.
3. **Consistency Is Your Brand**: From your favicon to your social slides, cohesive visual language signals craftsmanship.`,
    category: 'Founder Stories',
    tags: ['Design', 'Brand Identity', 'Product', 'UI/UX'],
    author: {
      name: 'Febin Prince',
      role: 'Co-Founder & Creative Designer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-24',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-04',
    slug: 'building-resilient-nextjs-architectures',
    title: 'Building Resilient Next.js 14 Apps with Zero Downtime Failovers',
    excerpt: 'How to structure dual-channel persistence, graceful memory degradation, and robust server actions on Vercel serverless edge.',
    content: `Deploying on modern edge platforms like Vercel brings unmatched global delivery speed, but serverless environments mandate a disciplined mental model around ephemeral memory and external integrations.

In this guide, we dive deep into how XP-Tech implements:
1. **Dual Integration Fallbacks**: Combining Resend REST APIs with direct SMTP failovers so no user submission is ever dropped.
2. **Deterministic Rate Limiting**: In-memory sliding token buckets protecting endpoints without heavy external Redis overhead for low-to-medium scale applications.
3. **Zod Validation at Edge Boundaries**: Catching malformed payloads before they touch business logic or crash downstream webhooks.`,
    category: 'Engineering',
    tags: ['Next.js', 'Architecture', 'TypeScript', 'Vercel'],
    author: {
      name: 'Sriram V',
      role: 'Co-Founder & AI/ML Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-25',
    readTime: '7 min read',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-05',
    slug: 'mastering-modern-micro-interactions',
    title: 'Mastering Micro-Interactions in Tailwind CSS and Framer Motion',
    excerpt: 'Elevating user interfaces from functional to magnetic using subtle spring physics, hover scale factors, and tactile feedback.',
    content: `The difference between an amateur prototype and a world-class production app often lives in a span of 150 milliseconds.

Micro-interactions provide cognitive reassurance. When a user clicks "Apply Now" or "RSVP", subtle transitions affirm that the platform registered their intent:
- **Button Springs**: scale: 0.98 on tap mimics physical resistance.
- **Floating Ambient Glows**: Radial gradient blurs placed strategically behind cards create depth without cluttering layout boundaries.
- **Smooth Content Mounting**: Staggered fades give users time to parse dense tables and metric widgets naturally.`,
    category: 'Engineering',
    tags: ['CSS', 'Tailwind', 'Micro-interactions', 'Frontend'],
    author: {
      name: 'Febin Prince',
      role: 'Co-Founder & Creative Designer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-26',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-06',
    slug: 'how-students-land-high-impact-internships',
    title: 'How College Students Can Land High-Impact Tech Internships in 2026',
    excerpt: 'Stop sending 500 blind LinkedIn easy-applies. Here is the exact proof-of-work strategy our community members use.',
    content: `Hiring managers and founders receive hundreds of identical resumes filled with generic classroom assignments (to-do lists, weather apps, basic clones).

To stand out instantly:
1. **Ship Real Software**: Deploy apps with active users, real feedback loops, and GitHub commit histories that show iterative debugging.
2. **Contribute to Open Source**: Submitting a bug fix to an active library signals that you can read other people's code—the number one skill needed in engineering teams.
3. **Engage with Community Founders**: Attend local meetups, ask sharp technical questions, and demo your weekend prototypes in person.`,
    category: 'Career',
    tags: ['Career', 'Students', 'Internships', 'Advice'],
    author: {
      name: 'Sriram V',
      role: 'Co-Founder & AI/ML Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-26',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-07',
    slug: 'open-source-career-supercharger',
    title: 'Open Source as a Career Supercharger: A Builder’s Playbook',
    excerpt: 'How one merged pull request can open doors to global remote roles and respected engineering circles.',
    content: `When you write code in the open, your work acts as a permanent, verifiable proof of competence.

Our XP-Tech Open-Source Contribution Drives have helped dozens of students overcome the fear of submitting their first PR:
- Start with documentation fixes and test suite coverage.
- Learn to communicate with maintainers respectfully in issue threads.
- Solve small, neglected bugs marked with 'good first issue'.

By the time you graduate, your GitHub profile tells a far richer story than any traditional single-page resume ever could.`,
    category: 'Community',
    tags: ['Open Source', 'GitHub', 'Career Growth', 'Community'],
    author: {
      name: 'Sriram V',
      role: 'Co-Founder & AI/ML Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-27',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-08',
    slug: 'designing-dark-mode-that-doesnt-hurt',
    title: 'Designing Dark Mode That Doesn’t Hurt Your Eyes: Contrast & Hues',
    excerpt: 'Why pure `#000000` pitch black causes eye strain and how deep purple/navy tints create luxurious, readable interfaces.',
    content: `A common pitfall in developer tooling is inverting colors to pure pitch black (#000000) and pure white text (#FFFFFF). The resulting extreme contrast causes halos and rapid optical fatigue.

In XP-Tech’s dark theme:
- We anchor our base canvas in deep, royal purple-tinted obsidian (#1A0F2E and #23153C).
- Text is rendered in soft warm cream (#FAF3E8) and subdued lavender (#D1C4E9).
- Accents use our signature vibrant gradient (#FF6B35 to #EC1E79) which pops with warmth without glare.`,
    category: 'Founder Stories',
    tags: ['Dark Mode', 'Design Tokens', 'Accessibility', 'Color Theory'],
    author: {
      name: 'Febin Prince',
      role: 'Co-Founder & Creative Designer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-27',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-09',
    slug: 'evaluating-multi-agent-llm-systems',
    title: 'Evaluating Multi-Agent LLM Systems: The Missing Manual',
    excerpt: 'Rigorous benchmarks, hallucination guards, and deterministic regression testing for autonomous workflows.',
    content: `When individual LLMs are chained into multi-agent systems, failure modes compound exponentially. If Agent A hallucinated a tool argument, Agent B might execute on corrupt state.

Key architecture guards we recommend:
1. **Schema Constrained Outputs**: Enforcing Pydantic or Zod validation at every sub-agent boundary.
2. **Reversibility Checks**: Allowing agents to perform side-effect-free dry runs before executing persistent database mutations.
3. **Traceability Dashboards**: Recording full transcript logs and step durations to pinpoint bottlenecks.`,
    category: 'AI & ML',
    tags: ['AI Evals', 'Agents', 'Benchmarking', 'Systems'],
    author: {
      name: 'Sriram V',
      role: 'Co-Founder & AI/ML Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-28',
    readTime: '8 min read',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
  {
    id: 'post-10',
    slug: 'anatomy-of-a-high-conversion-landing-page',
    title: 'The Anatomy of a High-Conversion Developer Community Landing Page',
    excerpt: 'Balancing clarity, technical rigor, social proof, and lightning-fast web performance.',
    content: `Developers are notoriously allergic to generic marketing buzzwords. If a developer visits your homepage and cannot understand what you do or what they will learn within 5 seconds, they bounce.

Our design blueprint for XP-Tech:
- **Instant Clarity in the Hero**: Clear tagline, transparent mission, zero vanity corporate jargon.
- **Concrete Initiatives Grid**: Showcasing all 14 active programs from networking to open source.
- **Accessible Founder Presence**: Direct links to Febin and Sriram’s genuine social profiles.
- **Frictionless Onboarding**: Single-step registration with immediate visual confirmation.`,
    category: 'Engineering',
    tags: ['Landing Page', 'Conversion', 'UX', 'Design'],
    author: {
      name: 'Febin Prince',
      role: 'Co-Founder & Creative Designer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedDate: '2026-11-28',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    isPublished: true,
  },
];

// ==========================================
// 10 Verified Sample Community Members
// ==========================================
export const INITIAL_MEMBERS: CommunityMember[] = [
  {
    id: 'member-01',
    fullName: 'Kavitha Sundaram',
    email: 'kavitha.sundaram@gmail.com',
    roleInTech: 'STUDENT',
    currentRoleOrCollege: 'B.Tech CSE, Anna University CEG',
    location: 'Chennai, India',
    interests: ['AI/ML', 'Full-Stack Development', 'Open Source'],
    linkedinUrl: 'https://linkedin.com/in/kavitha-sundaram',
    githubUrl: 'https://github.com/kavithasundaram',
    portfolioUrl: 'https://kavitha.dev',
    whyJoin: 'Eager to collaborate on open-source AI projects and meet like-minded builders at Chennai meetups.',
    joinedAt: '2026-11-20T10:15:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-02',
    fullName: 'Aditya Nair',
    email: 'aditya.nair@iitm.ac.in',
    roleInTech: 'STUDENT',
    currentRoleOrCollege: 'Dual Degree Electrical & CS, IIT Madras',
    location: 'Chennai, India',
    interests: ['Deep Learning', 'Autonomous Agents', 'System Architecture'],
    linkedinUrl: 'https://linkedin.com/in/aditya-nair-iitm',
    githubUrl: 'https://github.com/adityanair-dev',
    portfolioUrl: 'https://adityanair.me',
    whyJoin: 'Looking for teammates for the XP-Tech Flagship Hackathon and excited for local LLM workshops.',
    joinedAt: '2026-11-21T14:30:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-03',
    fullName: 'Pooja Venkat',
    email: 'pooja.venkat@designcraft.in',
    roleInTech: 'PROFESSIONAL',
    currentRoleOrCollege: 'Lead Product Designer at Freshworks',
    location: 'Chennai, India',
    interests: ['UI/UX Design', 'Design Systems', 'Mentorship'],
    linkedinUrl: 'https://linkedin.com/in/pooja-venkat-design',
    portfolioUrl: 'https://poojavenkat.design',
    whyJoin: 'Passionate about mentoring aspiring product designers in Tamil Nadu and sharing practical portfolio feedback.',
    joinedAt: '2026-11-22T09:45:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-04',
    fullName: 'Karthik Subramanian',
    email: 'karthik.subramanian@payflow.in',
    roleInTech: 'FOUNDER',
    currentRoleOrCollege: 'Founder & CEO at PayFlow API',
    location: 'Chennai, India',
    interests: ['Startups', 'FinTech', 'Founders Circle', 'Hiring'],
    linkedinUrl: 'https://linkedin.com/in/karthik-subramanian-fintech',
    whyJoin: 'Looking to hire passionate early-career full-stack builders and connect with angel investors in the XP-Tech ecosystem.',
    joinedAt: '2026-11-23T11:20:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-05',
    fullName: 'Sneha Balachander',
    email: 'sneha.bala@ssn.edu.in',
    roleInTech: 'STUDENT',
    currentRoleOrCollege: 'Final Year IT, SSN College of Engineering',
    location: 'Chennai, India',
    interests: ['Frontend Engineering', 'Next.js', 'UI/UX Design'],
    linkedinUrl: 'https://linkedin.com/in/sneha-balachander',
    githubUrl: 'https://github.com/snehabala-ssn',
    whyJoin: 'Want to transition from academic projects to production-grade Next.js apps and lead campus hack nights.',
    joinedAt: '2026-11-24T16:05:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-06',
    fullName: 'Rohit Varma',
    email: 'rohit.varma@devscale.co',
    roleInTech: 'PROFESSIONAL',
    currentRoleOrCollege: 'Senior Backend Engineer at Zoho',
    location: 'Chennai, India',
    interests: ['Go', 'Distributed Systems', 'Cloud Architecture', 'Mentorship'],
    linkedinUrl: 'https://linkedin.com/in/rohit-varma-systems',
    githubUrl: 'https://github.com/rohitvarma',
    whyJoin: 'Excited by the raw builder spirit of XP-Tech. Want to mentor junior engineers on high-scale backend architectures.',
    joinedAt: '2026-11-25T13:40:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-07',
    fullName: 'Ananya Murali',
    email: 'ananya.murali@vitstudent.ac.in',
    roleInTech: 'STUDENT',
    currentRoleOrCollege: '3rd Year CSE, VIT Chennai',
    location: 'Chennai, India',
    interests: ['Applied AI', 'Data Science', 'Hackathons'],
    linkedinUrl: 'https://linkedin.com/in/ananya-murali-vit',
    githubUrl: 'https://github.com/ananyamurali',
    whyJoin: 'Loved Febin and Sriram’s live sessions. Want to establish an XP-Tech student chapter on campus.',
    joinedAt: '2026-11-26T17:15:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-08',
    fullName: 'Vignesh Rajendran',
    email: 'vignesh.rajendran@stealthai.dev',
    roleInTech: 'STARTUP',
    currentRoleOrCollege: 'CTO at Stealth AI Agent Platform',
    location: 'Coimbatore, India',
    interests: ['Generative AI', 'Agentic Workflows', 'Startup Scaling'],
    linkedinUrl: 'https://linkedin.com/in/vignesh-rajendran-ai',
    githubUrl: 'https://github.com/vignesh-agentic',
    whyJoin: 'Expanding our technical team and eager to share lessons from deploying real-time multi-agent workflows.',
    joinedAt: '2026-11-27T10:00:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-09',
    fullName: 'Meera Krishnan',
    email: 'meera.krishnan@freelance.studio',
    roleInTech: 'PROFESSIONAL',
    currentRoleOrCollege: 'Independent Brand Strategist & UI Consultant',
    location: 'Bengaluru, India',
    interests: ['Creative Direction', 'Brand Strategy', 'Product Design'],
    linkedinUrl: 'https://linkedin.com/in/meera-krishnan-design',
    portfolioUrl: 'https://meerakrishnan.design',
    whyJoin: 'Admire Febin’s design philosophy and the vibrant XP-Tech brand identity. Want to collaborate on creative workshops.',
    joinedAt: '2026-11-27T15:50:00.000Z',
    status: 'ACTIVE',
  },
  {
    id: 'member-10',
    fullName: 'Dinesh Kumar',
    email: 'dinesh.k@buildfaster.io',
    roleInTech: 'FOUNDER',
    currentRoleOrCollege: 'Solo Founder at BuildFaster CLI',
    location: 'Chennai, India',
    interests: ['DevTools', 'Open Source', 'Micro-SaaS', 'TypeScript'],
    linkedinUrl: 'https://linkedin.com/in/dinesh-kumar-devtools',
    githubUrl: 'https://github.com/dineshkumar-dev',
    whyJoin: 'Building developer productivity tools and looking for honest beta testers and peers who ship every weekend.',
    joinedAt: '2026-11-28T08:30:00.000Z',
    status: 'ACTIVE',
  },
];

// ==========================================
// 10 Verified Sample Inbound Inquiries
// ==========================================
export const INITIAL_INQUIRIES: ContactMessage[] = [
  {
    id: 'contact-01',
    name: 'Dr. Radhika Raman',
    email: 'radhika.raman@annauniv.edu',
    subject: 'Partnership: Hosting XP-Tech Open Source Hackathon at CEG',
    message: 'Greetings XP-Tech team, We would love to host your next Open-Source Drive and technical workshop at Anna University CEG campus. We can provide auditorium and lab facilities for 250+ students.',
    createdAt: '2026-11-21T09:30:00.000Z',
    status: 'NEW',
  },
  {
    id: 'contact-02',
    name: 'Arvind Swaminathan',
    email: 'arvind@bluerockvc.com',
    subject: 'Sponsorship & Investment Interest in XP-Tech Demo Days',
    message: 'Hi Febin & Sriram, Our angel syndicate has been closely watching the tech talent emerging from XP-Tech Chennai meetups. We would love to discuss formal sponsorship for your upcoming flagship Demo Day.',
    createdAt: '2026-11-22T11:45:00.000Z',
    status: 'REVIEWED',
  },
  {
    id: 'contact-03',
    name: 'Harish Chander',
    email: 'harish@devrelsummit.asia',
    subject: 'Speaker Invitation for Founders: DevRel Asia 2027',
    message: 'Dear Febin and Sriram, We are curating keynotes for DevRel Asia and would love to feature XP-Tech’s journey in scaling a developer community from Chennai to 18+ countries.',
    createdAt: '2026-11-23T14:15:00.000Z',
    status: 'NEW',
  },
  {
    id: 'contact-04',
    name: 'Divya Bharathi',
    email: 'divya.b@vit.ac.in',
    subject: 'Starting XP-Tech Student Chapter at VIT Chennai',
    message: 'Hello Team XP-Tech! A group of 60+ enthusiastic developers at VIT Chennai are keen to officially launch an XP-Tech Student Chapter. How do we formalize this and get onboarding guidance?',
    createdAt: '2026-11-24T10:00:00.000Z',
    status: 'REVIEWED',
  },
  {
    id: 'contact-05',
    name: 'Siddharth Menon',
    email: 'siddharth@cloudforge.io',
    subject: 'Community Partnership & Cloud Credits Sponsorship for Hackathon',
    message: 'Hey Sriram, CloudForge would love to sponsor $10,000 in API and cloud compute credits for all participants of your Flagship 48h Autonomous Hackathon. Let’s schedule a brief call.',
    createdAt: '2026-11-25T16:20:00.000Z',
    status: 'NEW',
  },
  {
    id: 'contact-06',
    name: 'Praveen Kumar',
    email: 'praveen.k@fintechcorp.com',
    subject: 'Hiring Partnership: Exclusive Job Board Listings',
    message: 'Hi, Our talent acquisition team wants to post multiple senior and junior software engineering roles directly on your Opportunities Board. Please share your corporate partnership package.',
    createdAt: '2026-11-26T12:10:00.000Z',
    status: 'NEW',
  },
  {
    id: 'contact-07',
    name: 'Nithya Soundararajan',
    email: 'nithya.s@uxchennai.org',
    subject: 'Collaborative Design Masterclass with UX Chennai',
    message: 'Hi Febin, We love the design aesthetics of XP-Tech! UX Chennai would love to co-host a joint session on "Human-First Product Design for AI Apps". Let us know your availability.',
    createdAt: '2026-11-26T17:40:00.000Z',
    status: 'REVIEWED',
  },
  {
    id: 'contact-08',
    name: 'Gautam Sethi',
    email: 'gautam.sethi@iitbombay.org',
    subject: 'Mentorship Program: Volunteer Mentor Application',
    message: 'Dear XP-Tech Leads, I am a Principal Engineer at a global SaaS firm with 12 years of experience. I would love to dedicate 2 hours every weekend to mentor XP-Tech students 1:1.',
    createdAt: '2026-11-27T08:50:00.000Z',
    status: 'NEW',
  },
  {
    id: 'contact-09',
    name: 'Aparna Iyer',
    email: 'aparna.iyer@techmedia.in',
    subject: 'Feature Story / Interview on XP-Tech for TechSouth Magazine',
    message: 'Hello Sriram & Febin, We are doing a cover feature on grassroots developer ecosystems across Southern India and want to feature XP-Tech as a pioneer. Can we do a 30-min interview next Tuesday?',
    createdAt: '2026-11-27T13:25:00.000Z',
    status: 'NEW',
  },
  {
    id: 'contact-10',
    name: 'Manoj Prabhakar',
    email: 'manoj@cyberguard.net',
    subject: 'Community Security & Infrastructure Sponsorship',
    message: 'Hi Team, We would like to sponsor API rate-limiting infrastructure and DDOS protection for XP-Tech’s community tools and platform services.',
    createdAt: '2026-11-28T09:10:00.000Z',
    status: 'NEW',
  },
];

// ==========================================
// 10 Verified Sample RSVPs
// ==========================================
export const INITIAL_RSVPS: RsvpItem[] = [
  {
    id: 'rsvp-01',
    eventId: 'ev-01',
    eventTitle: 'XP-Tech Chennai Meetup #01: AI & Systems Builders',
    attendeeName: 'Kavitha Sundaram',
    attendeeEmail: 'kavitha.sundaram@gmail.com',
    roleInTech: 'STUDENT',
    linkedinOrGithub: 'https://github.com/kavithasundaram',
    notes: 'Looking forward to meeting the founders and learning about local LLMs!',
    createdAt: '2026-11-21T10:20:00.000Z',
  },
  {
    id: 'rsvp-02',
    eventId: 'ev-01',
    eventTitle: 'XP-Tech Chennai Meetup #01: AI & Systems Builders',
    attendeeName: 'Aditya Nair',
    attendeeEmail: 'aditya.nair@iitm.ac.in',
    roleInTech: 'STUDENT',
    linkedinOrGithub: 'https://linkedin.com/in/aditya-nair-iitm',
    notes: 'Excited for the architecture teardown session and live demonstrations.',
    createdAt: '2026-11-21T14:45:00.000Z',
  },
  {
    id: 'rsvp-03',
    eventId: 'ev-01',
    eventTitle: 'XP-Tech Chennai Meetup #01: AI & Systems Builders',
    attendeeName: 'Pooja Venkat',
    attendeeEmail: 'pooja.venkat@designcraft.in',
    roleInTech: 'PROFESSIONAL',
    linkedinOrGithub: 'https://poojavenkat.design',
    notes: 'Attending to connect with product designers and full-stack builders in Chennai.',
    createdAt: '2026-11-22T10:00:00.000Z',
  },
  {
    id: 'rsvp-04',
    eventId: 'ev-01',
    eventTitle: 'XP-Tech Chennai Meetup #01: AI & Systems Builders',
    attendeeName: 'Karthik Subramanian',
    attendeeEmail: 'karthik.subramanian@payflow.in',
    roleInTech: 'FOUNDER',
    linkedinOrGithub: 'https://linkedin.com/in/karthik-subramanian-fintech',
    notes: 'Looking to meet talented AI engineers for our fintech infrastructure.',
    createdAt: '2026-11-23T11:40:00.000Z',
  },
  {
    id: 'rsvp-05',
    eventId: 'ev-02',
    eventTitle: 'XP-Tech Flagship 48h Autonomous Hackathon',
    attendeeName: 'Sneha Balachander',
    attendeeEmail: 'sneha.bala@ssn.edu.in',
    roleInTech: 'STUDENT',
    linkedinOrGithub: 'https://github.com/snehabala-ssn',
    notes: 'Registered with a 4-person team from SSN. Ready to build autonomous developer tools!',
    createdAt: '2026-11-24T16:30:00.000Z',
  },
  {
    id: 'rsvp-06',
    eventId: 'ev-02',
    eventTitle: 'XP-Tech Flagship 48h Autonomous Hackathon',
    attendeeName: 'Vignesh Rajendran',
    attendeeEmail: 'vignesh.rajendran@stealthai.dev',
    roleInTech: 'STARTUP',
    linkedinOrGithub: 'https://github.com/vignesh-agentic',
    notes: 'Excited to test our agent workflows in the hackathon sandbox.',
    createdAt: '2026-11-27T10:30:00.000Z',
  },
  {
    id: 'rsvp-07',
    eventId: 'ev-03',
    eventTitle: 'XP-Tech Masterclass: Crafting Human-First Tech Products',
    attendeeName: 'Meera Krishnan',
    attendeeEmail: 'meera.krishnan@freelance.studio',
    roleInTech: 'PROFESSIONAL',
    linkedinOrGithub: 'https://meerakrishnan.design',
    notes: 'Looking forward to Febin’s breakdown of design tokens and typography hierarchy.',
    createdAt: '2026-11-27T16:10:00.000Z',
  },
  {
    id: 'rsvp-08',
    eventId: 'ev-03',
    eventTitle: 'XP-Tech Masterclass: Crafting Human-First Tech Products',
    attendeeName: 'Ananya Murali',
    attendeeEmail: 'ananya.murali@vitstudent.ac.in',
    roleInTech: 'STUDENT',
    linkedinOrGithub: 'https://github.com/ananyamurali',
    notes: 'Want to learn how to bridge Figma designs into clean React code.',
    createdAt: '2026-11-26T17:30:00.000Z',
  },
  {
    id: 'rsvp-09',
    eventId: 'ev-05',
    eventTitle: 'XP-Tech Chennai Demo Day #01: Student & Startup Showcase',
    attendeeName: 'Dinesh Kumar',
    attendeeEmail: 'dinesh.k@buildfaster.io',
    roleInTech: 'FOUNDER',
    linkedinOrGithub: 'https://github.com/dineshkumar-dev',
    notes: 'Applied for a 5-minute showcase demo slot for BuildFaster CLI.',
    createdAt: '2026-11-28T08:50:00.000Z',
  },
  {
    id: 'rsvp-10',
    eventId: 'ev-06',
    eventTitle: 'XP-Tech Open Source Sprint: First PR to Maintainer',
    attendeeName: 'Rohit Varma',
    attendeeEmail: 'rohit.varma@devscale.co',
    roleInTech: 'PROFESSIONAL',
    linkedinOrGithub: 'https://github.com/rohitvarma',
    notes: 'Volunteering as a table mentor to review student PRs on Go and Next.js repositories.',
    createdAt: '2026-11-25T14:00:00.000Z',
  },
];

// ==========================================
// In-Memory Repository with Thread-Safe Mutators
// ==========================================
class XPDataStore {
  private events: EventItem[] = [...INITIAL_EVENTS];
  private opportunities: OpportunityItem[] = [...INITIAL_OPPORTUNITIES];
  private blogPosts: BlogPostItem[] = [...INITIAL_BLOG_POSTS];
  private rsvps: RsvpItem[] = [...INITIAL_RSVPS];
  private contactMessages: ContactMessage[] = [...INITIAL_INQUIRIES];
  private communityMembers: CommunityMember[] = [...INITIAL_MEMBERS];

  // Events
  getEvents() {
    return this.events;
  }

  getEventBySlug(slug: string) {
    return this.events.find((e) => e.slug === slug || e.id === slug);
  }

  addEvent(event: Omit<EventItem, 'id' | 'rsvpsCount'>) {
    const newEvent: EventItem = {
      ...event,
      id: `ev-${Date.now()}`,
      rsvpsCount: 0,
    };
    this.events.unshift(newEvent);
    return newEvent;
  }

  // RSVPs
  addRsvp(rsvp: Omit<RsvpItem, 'id' | 'createdAt'>) {
    const newRsvp: RsvpItem = {
      ...rsvp,
      id: `rsvp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.rsvps.unshift(newRsvp);

    // Increment count on event
    const event = this.events.find((e) => e.id === rsvp.eventId);
    if (event) {
      event.rsvpsCount += 1;
    }

    return newRsvp;
  }

  getRsvps() {
    return this.rsvps;
  }

  getRsvpsByEvent(eventId: string) {
    return this.rsvps.filter((r) => r.eventId === eventId);
  }

  // Opportunities
  getOpportunities() {
    return this.opportunities;
  }

  addOpportunity(opp: Omit<OpportunityItem, 'id' | 'postedDate' | 'status'>) {
    const newOpp: OpportunityItem = {
      ...opp,
      id: `opp-${Date.now()}`,
      postedDate: new Date().toISOString().split('T')[0],
      status: 'ACTIVE',
    };
    this.opportunities.unshift(newOpp);
    return newOpp;
  }

  // Blog
  getBlogPosts() {
    return this.blogPosts.filter((p) => p.isPublished);
  }

  getAllBlogPosts() {
    return this.blogPosts;
  }

  getBlogPostBySlug(slug: string) {
    return this.blogPosts.find((p) => p.slug === slug);
  }

  addBlogPost(post: Omit<BlogPostItem, 'id' | 'publishedDate'>) {
    const newPost: BlogPostItem = {
      ...post,
      id: `post-${Date.now()}`,
      publishedDate: new Date().toISOString().split('T')[0],
    };
    this.blogPosts.unshift(newPost);
    return newPost;
  }

  // Contact
  addContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>) {
    const newMsg: ContactMessage = {
      ...msg,
      id: `contact-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'NEW',
    };
    this.contactMessages.unshift(newMsg);
    return newMsg;
  }

  getContactMessages() {
    return this.contactMessages;
  }

  // Members
  addCommunityMember(member: Omit<CommunityMember, 'id' | 'joinedAt' | 'status'>) {
    const newMember: CommunityMember = {
      ...member,
      id: `member-${Date.now()}`,
      joinedAt: new Date().toISOString(),
      status: 'ACTIVE',
    };
    this.communityMembers.unshift(newMember);
    return newMember;
  }

  getCommunityMembers() {
    return this.communityMembers;
  }

  getStats() {
    return {
      totalMembers: 1480 + this.communityMembers.length,
      activeEvents: this.events.filter((e) => e.status === 'UPCOMING').length,
      totalRsvps: 970 + this.rsvps.length,
      activeOpportunities: this.opportunities.filter((o) => o.status === 'ACTIVE').length,
      publishedArticles: this.blogPosts.filter((b) => b.isPublished).length,
      countriesReached: 18,
      initiativesCount: XP_INITIATIVES.length,
    };
  }
}

// Global singleton for Next.js hot reload safety
const globalForData = global as unknown as { xpDataStore?: XPDataStore };
export const xpDataStore = globalForData.xpDataStore || new XPDataStore();
if (process.env.NODE_ENV !== 'production') globalForData.xpDataStore = xpDataStore;
