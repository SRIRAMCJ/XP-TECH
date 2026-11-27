/**
 * XP-Tech Platform - Email Integration Service
 * Dispatches notifications to xperttech.us@gmail.com and sends automated
 * branded welcome emails to applicants.
 *
 * Supported Providers:
 * 1. Resend API (via RESEND_API_KEY)
 * 2. Gmail / Custom SMTP (via GMAIL_USER + GMAIL_APP_PASSWORD / SMTP_*)
 * 3. Graceful fallback console logger if no credentials are configured yet.
 */

import nodemailer from 'nodemailer';

const FOUNDER_NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || 'xperttech.us@gmail.com';
const FROM_EMAIL = process.env.EMAIL_FROM || 'XP-Tech Community <xperttech.us@gmail.com>';

export interface JoinNotificationPayload {
  fullName: string;
  email: string;
  roleInTech: string;
  currentRoleOrCollege: string;
  location: string;
  interests: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  whyJoin: string;
}

export interface ContactNotificationPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface RsvpNotificationPayload {
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  roleInTech: string;
  collegeOrCompany?: string;
  expectations?: string;
}

// -------------------------------------------------------------
// Transporter Initialization
// -------------------------------------------------------------
function getMailTransporter() {
  const user = process.env.GMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || process.env.SMTP_PASSWORD;
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);

  if (user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }
  return null;
}

async function sendEmail(opts: { to: string; subject: string; html: string; text?: string }) {
  // 1. Try Resend API if API Key is set
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'XP-Tech Community <onboarding@resend.dev>',
          to: [opts.to],
          subject: opts.subject,
          html: opts.html,
        }),
      });
      if (res.ok) {
        console.log(`[EMAIL-DISPATCH:RESEND] Successfully sent to ${opts.to}`);
        return { success: true, provider: 'resend' };
      }
      const errText = await res.text();
      console.warn(`[EMAIL-DISPATCH:RESEND:ERROR] ${errText}`);
    } catch (err) {
      console.error(`[EMAIL-DISPATCH:RESEND:FAILED]`, err);
    }
  }

  // 2. Try Nodemailer SMTP
  const transporter = getMailTransporter();
  if (transporter) {
    try {
      const info = await transporter.sendMail({
        from: FROM_EMAIL,
        to: opts.to,
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
      });
      console.log(`[EMAIL-DISPATCH:SMTP] Message sent: ${info.messageId} to ${opts.to}`);
      return { success: true, provider: 'smtp', messageId: info.messageId };
    } catch (err) {
      console.error(`[EMAIL-DISPATCH:SMTP:FAILED]`, err);
    }
  }

  // 3. Fallback Log
  console.log(`\n======================================================================`);
  console.log(`[EMAIL-DISPATCH:SIMULATED] (Configure RESEND_API_KEY or GMAIL_APP_PASSWORD)`);
  console.log(`To: ${opts.to}`);
  console.log(`Subject: ${opts.subject}`);
  console.log(`======================================================================\n`);
  return { success: true, provider: 'simulated' };
}

// -------------------------------------------------------------
// Dispatch Methods
// -------------------------------------------------------------

export async function sendJoinNotificationEmail(data: JoinNotificationPayload) {
  // Email to Founders
  const adminHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FDF6EC; border-radius: 16px; border: 1px solid #F4E7D7;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #2B1A4A; margin: 0;">🚀 New Member Joined XP-Tech!</h2>
        <p style="color: #EC1E79; font-weight: bold; font-size: 13px; text-transform: uppercase; margin-top: 4px;">XperienceTechCommunity Onboarding</p>
      </div>

      <div style="background: #ffffff; padding: 20px; border-radius: 12px; margin-bottom: 16px;">
        <h3 style="color: #2B1A4A; margin-top: 0; border-bottom: 2px solid #F4E7D7; padding-bottom: 8px;">Applicant Profile</h3>
        <p><strong>Full Name:</strong> ${data.fullName}</p>
        <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
        <p><strong>Role in Tech:</strong> <span style="background: #5B2A86; color: #fff; padding: 3px 8px; border-radius: 6px; font-size: 12px;">${data.roleInTech}</span></p>
        <p><strong>College / Company:</strong> ${data.currentRoleOrCollege || 'N/A'}</p>
        <p><strong>City / Region:</strong> ${data.location || 'Chennai, India'}</p>
        <p><strong>Areas of Interest:</strong> ${data.interests.join(', ')}</p>
        ${data.linkedinUrl ? `<p><strong>LinkedIn:</strong> <a href="${data.linkedinUrl}">${data.linkedinUrl}</a></p>` : ''}
        ${data.githubUrl ? `<p><strong>GitHub:</strong> <a href="${data.githubUrl}">${data.githubUrl}</a></p>` : ''}
      </div>

      <div style="background: #ffffff; padding: 20px; border-radius: 12px;">
        <h3 style="color: #2B1A4A; margin-top: 0;">Why they want to join XP-Tech:</h3>
        <blockquote style="font-style: italic; color: #4A5568; border-left: 4px solid #FF6B35; padding-left: 12px; margin: 0;">
          ${data.whyJoin}
        </blockquote>
      </div>

      <div style="text-align: center; margin-top: 24px; font-size: 12px; color: #718096;">
        <p>Sent automatically from XP-Tech Web Platform &bull; Chennai-rooted. Globally growing.</p>
      </div>
    </div>
  `;

  // Welcome Email to Applicant
  const welcomeHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FDF6EC; border-radius: 16px; border: 1px solid #F4E7D7;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="color: #2B1A4A; margin: 0;">Welcome to XP-Tech! 🎉</h1>
        <p style="color: #EC1E79; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-top: 6px;">Where Tech Meets People &bull; Connect. Build. Grow.</p>
      </div>

      <div style="background: #ffffff; padding: 24px; border-radius: 12px; margin-bottom: 20px; line-height: 1.6; color: #2B1A4A;">
        <p>Hey <strong>${data.fullName}</strong>,</p>
        <p>We are thrilled to welcome you to <strong>XperienceTechCommunity (XP-Tech)</strong>!</p>
        <p>XP-Tech was built for students, founders, engineers, and startups who believe that technology without authentic human connection is incomplete. Whether you're here to build cutting-edge projects, find mentors, join hackathons, or meet like-minded collaborators across Chennai and the globe, you've found your home.</p>

        <h3 style="color: #5B2A86; margin-top: 20px;">What to do next:</h3>
        <ol style="padding-left: 20px; color: #4A5568;">
          <li><strong>Check our Official Events:</strong> Monthly meetups, hackathons, and virtual townhalls are hosted on the platform.</li>
          <li><strong>Follow our Founders on LinkedIn:</strong> Connect with <a href="https://www.linkedin.com/in/febin-prince-005742316/">Febin Prince</a> and <a href="https://www.linkedin.com/in/sri-ram-v15/">Sriram V</a>.</li>
          <li><strong>Follow our Instagram:</strong> <a href="https://www.instagram.com/xperiencetechcommunity/">@xperiencetechcommunity</a> for live updates, meetup photos, and community drops.</li>
        </ol>
      </div>

      <div style="text-align: center; padding: 12px; font-size: 12px; color: #718096;">
        <p>XP-Tech Community &bull; Chennai-rooted. Globally growing.</p>
        <p>Have questions? Reply directly to this email or reach us at <a href="mailto:xperttech.us@gmail.com">xperttech.us@gmail.com</a>.</p>
      </div>
    </div>
  `;

  // Send to Founders and to Applicant in parallel
  await Promise.allSettled([
    sendEmail({
      to: FOUNDER_NOTIFICATION_EMAIL,
      subject: `🚀 New XP-Tech Member: ${data.fullName} (${data.roleInTech})`,
      html: adminHtml,
    }),
    sendEmail({
      to: data.email,
      subject: `Welcome to XP-Tech (XperienceTechCommunity), ${data.fullName}! 🎉`,
      html: welcomeHtml,
    }),
  ]);
}

export async function sendContactNotificationEmail(data: ContactNotificationPayload) {
  const adminHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FDF6EC; border-radius: 16px; border: 1px solid #F4E7D7;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #2B1A4A; margin: 0;">📬 New Inquiry on XP-Tech</h2>
        <p style="color: #EC1E79; font-weight: bold; font-size: 13px; text-transform: uppercase; margin-top: 4px;">Sent to xperttech.us@gmail.com</p>
      </div>

      <div style="background: #ffffff; padding: 20px; border-radius: 12px; margin-bottom: 16px;">
        <p><strong>From:</strong> ${data.name}</p>
        <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
        <p><strong>Subject:</strong> ${data.subject}</p>
      </div>

      <div style="background: #ffffff; padding: 20px; border-radius: 12px;">
        <h4 style="color: #2B1A4A; margin-top: 0;">Message:</h4>
        <p style="color: #4A5568; line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
      </div>

      <div style="text-align: center; margin-top: 20px;">
        <a href="mailto:${data.email}?subject=Re: ${encodeURIComponent(data.subject)}" style="background: linear-gradient(135deg, #FF6B35, #EC1E79); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">Reply to ${data.name}</a>
      </div>
    </div>
  `;

  await sendEmail({
    to: FOUNDER_NOTIFICATION_EMAIL,
    subject: `📬 [XP-Tech Inquiry] ${data.subject} - from ${data.name}`,
    html: adminHtml,
  });
}
