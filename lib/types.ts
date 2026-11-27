export type RoleInTech = 'STUDENT' | 'FOUNDER' | 'PROFESSIONAL' | 'STARTUP' | 'ORGANIZER' | 'ADMIN';

export type EventCategory = 'MEETUP' | 'WORKSHOP' | 'HACKATHON' | 'AMA' | 'SHOWCASE' | 'COMMUNITY';

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  category: EventCategory;
  date: string; // ISO string
  time: string; // e.g. "6:00 PM - 8:30 PM IST"
  location: string; // e.g. "IIT Madras Research Park, Chennai" or "Virtual (Zoom + Discord)"
  isVirtual: boolean;
  virtualLink?: string;
  capacity: number;
  rsvpsCount: number;
  coverImage?: string;
  speakers?: Array<{
    name: string;
    role: string;
    company: string;
    avatar?: string;
  }>;
  status: 'UPCOMING' | 'ONGOING' | 'PAST';
  tags: string[];
}

export interface RsvpItem {
  id: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  roleInTech: RoleInTech;
  linkedinOrGithub?: string;
  notes?: string;
  createdAt: string;
}

export type OpportunityType = 'JOB' | 'INTERNSHIP' | 'FREELANCE' | 'CO_FOUNDER';

export interface OpportunityItem {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  type: OpportunityType;
  location: string; // e.g. "Chennai (Hybrid)", "Remote (Global)", "Bengaluru"
  isRemote: boolean;
  compensation: string; // e.g. "₹8 - ₹14 LPA", "₹25,000/month stipend", "Equity 10-20%"
  description: string;
  requirements: string[];
  tags: string[];
  applyUrlOrEmail: string;
  postedDate: string;
  expiresDate?: string;
  status: 'ACTIVE' | 'PENDING' | 'FILLED';
  postedByName: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'AI & ML' | 'Engineering' | 'Founder Stories' | 'Community' | 'Career';
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedDate: string;
  readTime: string;
  coverImage: string;
  isPublished: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'NEW' | 'REVIEWED' | 'ARCHIVED';
}

export interface CommunityMember {
  id: string;
  fullName: string;
  email: string;
  roleInTech: RoleInTech;
  currentRoleOrCollege: string;
  location: string;
  interests: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  whyJoin: string;
  joinedAt: string;
  status: 'ACTIVE' | 'PENDING';
}

export interface SystemHealthStatus {
  status: 'HEALTHY' | 'DEGRADED' | 'CRITICAL';
  timestamp: string;
  uptimeSeconds: number;
  environment: string;
  services: {
    database: 'CONNECTED' | 'DISCONNECTED';
    cache: 'OPERATIONAL' | 'BYPASS';
    rateLimiter: 'ACTIVE';
    emailService: 'READY';
  };
  memoryUsage: {
    rssMb: number;
    heapTotalMb: number;
    heapUsedMb: number;
  };
}
