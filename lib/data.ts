import { EventItem, OpportunityItem, BlogPostItem, ContactMessage, CommunityMember, RsvpItem } from './types';

// ==========================================
// 14 Core XP-Tech Initiatives (From PDF)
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
// Leadership & Founders (From PDF)
// ==========================================
export const FOUNDERS_DATA = [
  {
    name: 'Febin Prince',
    role: 'Co-Founder & Creative Designer',
    initials: 'FP',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Co-founder of XperienceTechCommunity, driving the community’s vision of connecting students, founders, and professionals through meaningful events and collaboration. Passionate about human-centric design, creative storytelling, and building vibrant spaces where ideas thrive.',
    skills: ['Product Design', 'Community Architecture', 'Creative Direction', 'Brand Strategy'],
    linkedin: 'https://www.linkedin.com/in/xperiencetech-community/',
    instagram: 'https://www.instagram.com/xperiencetechcommunity/',
  },
  {
    name: 'Sriram V',
    role: 'Co-Founder & AI/ML Engineer',
    initials: 'SV',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Co-founder of XperienceTechCommunity, an AI/ML engineer focused on building the systems, content, and technology that power the community’s growth. Committed to demystifying applied AI, shipping resilient platforms, and empowering builders to turn research into impact.',
    skills: ['Applied AI & LLMs', 'Full-Stack Architecture', 'System Scalability', 'Developer Ecosystems'],
    linkedin: 'https://www.linkedin.com/in/xperiencetech-community/',
    instagram: 'https://www.instagram.com/xperiencetechcommunity/',
  },
];

// ==========================================
// Realistic Initial Events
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
];

// ==========================================
// Realistic Initial Opportunities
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
];

// ==========================================
// Realistic Initial Blog Posts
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
];

// ==========================================
// In-Memory Repository with Thread-Safe Mutators
// ==========================================
class XPDataStore {
  private events: EventItem[] = [...INITIAL_EVENTS];
  private opportunities: OpportunityItem[] = [...INITIAL_OPPORTUNITIES];
  private blogPosts: BlogPostItem[] = [...INITIAL_BLOG_POSTS];
  private rsvps: RsvpItem[] = [];
  private contactMessages: ContactMessage[] = [];
  private communityMembers: CommunityMember[] = [];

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
