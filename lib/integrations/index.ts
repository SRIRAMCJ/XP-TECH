/**
 * XP-Tech Platform - Central Integrations Dispatcher
 * Coordinates parallel dispatch to:
 * 1. Email Service (Notification to xperttech.us@gmail.com + Welcome email to user)
 * 2. Google Sheets Service (Instant row append via Webhook)
 *
 * Runs with Promise.allSettled so that failures in one channel never block
 * the user or cause the form submission to fail.
 */

import {
  sendJoinNotificationEmail,
  sendContactNotificationEmail,
  JoinNotificationPayload,
  ContactNotificationPayload,
} from './email';
import { appendToGoogleSheet } from './sheets';

export async function dispatchJoinIntegration(data: JoinNotificationPayload) {
  return Promise.allSettled([
    sendJoinNotificationEmail(data),
    appendToGoogleSheet({
      sheetType: 'JOIN_COMMUNITY',
      fullName: data.fullName,
      email: data.email,
      role: data.roleInTech,
      collegeOrCompany: data.currentRoleOrCollege,
      location: data.location,
      interests: data.interests.join(', '),
      linkedinUrl: data.linkedinUrl || '',
      githubUrl: data.githubUrl || '',
      messageOrGoals: data.whyJoin,
    }),
  ]);
}

export async function dispatchContactIntegration(data: ContactNotificationPayload) {
  return Promise.allSettled([
    sendContactNotificationEmail(data),
    appendToGoogleSheet({
      sheetType: 'CONTACT_INQUIRY',
      fullName: data.name,
      email: data.email,
      messageOrGoals: `[Subject: ${data.subject}] ${data.message}`,
    }),
  ]);
}
