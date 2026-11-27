import { z } from 'zod';

export const JoinCommunitySchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().email('Please enter a valid email address'),
  roleInTech: z.enum(['STUDENT', 'FOUNDER', 'PROFESSIONAL', 'STARTUP']),
  currentRoleOrCollege: z.string().min(2, 'Role, company or university required').max(120),
  location: z.string().min(2, 'City / Region is required').max(80),
  interests: z.array(z.string()).min(1, 'Select at least one area of interest'),
  linkedinUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  githubUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  portfolioUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  whyJoin: z.string().min(10, 'Please share a brief note on what brings you to XP-Tech').max(1000),
  _honeypot: z.string().max(0, 'Spam detected').optional(),
});

export const ContactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().email('Valid email address required'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(150),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000),
  _honeypot: z.string().max(0, 'Spam detected').optional(),
});

export const RsvpSchema = z.object({
  eventId: z.string().min(1, 'Event ID is required'),
  attendeeName: z.string().min(2, 'Name must be at least 2 characters').max(80),
  attendeeEmail: z.string().email('Valid email address required'),
  roleInTech: z.enum(['STUDENT', 'FOUNDER', 'PROFESSIONAL', 'STARTUP', 'ORGANIZER']),
  linkedinOrGithub: z.string().optional(),
  notes: z.string().max(500).optional(),
  _honeypot: z.string().max(0, 'Spam detected').optional(),
});

export const OpportunitySchema = z.object({
  title: z.string().min(3, 'Title is required').max(100),
  company: z.string().min(2, 'Company / Organization is required').max(80),
  type: z.enum(['JOB', 'INTERNSHIP', 'FREELANCE', 'CO_FOUNDER']),
  location: z.string().min(2, 'Location is required').max(80),
  isRemote: z.boolean().default(false),
  compensation: z.string().min(2, 'Compensation / Equity / Stipend info required').max(80),
  description: z.string().min(20, 'Detailed description is required').max(5000),
  requirements: z.array(z.string()).min(1, 'At least one requirement is needed'),
  tags: z.array(z.string()).min(1, 'Provide at least one tag'),
  applyUrlOrEmail: z.string().min(4, 'Valid URL or email address required'),
  postedByName: z.string().min(2, 'Your name is required').max(80),
});

export const BlogPostSchema = z.object({
  title: z.string().min(5).max(200),
  slug: z.string().min(3).max(100),
  excerpt: z.string().min(10).max(400),
  content: z.string().min(50),
  category: z.enum(['AI & ML', 'Engineering', 'Founder Stories', 'Community', 'Career']),
  tags: z.array(z.string()).min(1),
  readTime: z.string().default('5 min read'),
  coverImage: z.string().url().default('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'),
  isPublished: z.boolean().default(true),
});
