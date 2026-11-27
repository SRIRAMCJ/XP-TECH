/**
 * XP-Tech Platform - Google Sheets Integration Service
 * Automatically pushes new member registrations, contact inquiries, and RSVPs
 * as rows into a live Google Sheet using a lightweight Google Apps Script Webhook.
 */

export interface SheetRowPayload {
  sheetType: 'JOIN_COMMUNITY' | 'CONTACT_INQUIRY' | 'EVENT_RSVP';
  timestamp?: string;
  fullName: string;
  email: string;
  role?: string;
  collegeOrCompany?: string;
  location?: string;
  interests?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  messageOrGoals?: string;
}

export async function appendToGoogleSheet(payload: SheetRowPayload) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!webhookUrl) {
    // If not configured yet, log ready state for debugging
    console.log(`[SHEETS-INTEGRATION:SKIPPED] GOOGLE_SHEET_WEBHOOK_URL not configured. Form data recorded safely.`);
    return { success: false, reason: 'not_configured' };
  }

  const rowData = {
    timestamp: new Date().toISOString(),
    ...payload,
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rowData),
    });

    if (res.ok) {
      console.log(`[SHEETS-INTEGRATION:SUCCESS] Added row for ${payload.fullName} (${payload.sheetType})`);
      return { success: true };
    }

    const errorText = await res.text();
    console.warn(`[SHEETS-INTEGRATION:WARNING] Webhook returned status ${res.status}: ${errorText}`);
    return { success: false, error: errorText };
  } catch (err) {
    console.error(`[SHEETS-INTEGRATION:ERROR] Failed to reach Google Sheet webhook:`, err);
    return { success: false, error: String(err) };
  }
}
