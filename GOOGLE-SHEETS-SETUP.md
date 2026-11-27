# Google Sheets Integration Guide for XP-Tech

Automatically record every new **Community Member Application** and **Contact Inquiry** as a new row in a live Google Sheet.

---

## 1. Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.new) and create a new blank spreadsheet.
2. Name it: **`XP-Tech Community Master Directory`**
3. Create two tabs (sheets) at the bottom:
   - **`Members`**
   - **`Inquiries`**

### Set the Header Row (Row 1) on "Members":
| A | B | C | D | E | F | G | H | I | J |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Timestamp** | **Full Name** | **Email** | **Role** | **College / Company** | **City / Region** | **Interests** | **LinkedIn** | **GitHub** | **Why Join** |

### Set the Header Row (Row 1) on "Inquiries":
| A | B | C | D |
| :--- | :--- | :--- | :--- |
| **Timestamp** | **Name** | **Email** | **Message / Subject** |

---

## 2. Paste the Google Apps Script

1. In your Google Sheet, click **Extensions** &rarr; **Apps Script**.
2. Replace all code in `Code.gs` with the following:

```javascript
function doPost(e) {
  try {
    var sheetApp = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    var timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });

    if (data.sheetType === 'JOIN_COMMUNITY') {
      var sheet = sheetApp.getSheetByName('Members') || sheetApp.getSheets()[0];
      sheet.appendRow([
        timestamp,
        data.fullName || '',
        data.email || '',
        data.role || '',
        data.collegeOrCompany || '',
        data.location || '',
        data.interests || '',
        data.linkedinUrl || '',
        data.githubUrl || '',
        data.messageOrGoals || ''
      ]);
    } else {
      var sheet = sheetApp.getSheetByName('Inquiries') || sheetApp.getSheets()[1] || sheetApp.getSheets()[0];
      sheet.appendRow([
        timestamp,
        data.fullName || '',
        data.email || '',
        data.messageOrGoals || ''
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click the **Save** icon (diskette).
4. Click **Deploy** (top right) &rarr; **New deployment**.
5. Click the gear icon next to "Select type" &rarr; select **Web app**.
6. Set:
   - **Description**: `XP-Tech Form Webhook`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` *(Crucial so Vercel can post without OAuth login)*
7. Click **Deploy**, authorize permissions when prompted, and copy the **Web app URL** (starts with `https://script.google.com/macros/s/...`).

---

## 3. Connect to Vercel / Environment Variables

Add this single environment variable in your Vercel project settings:

```
GOOGLE_SHEET_WEBHOOK_URL = https://script.google.com/macros/s/.../exec
```

And for direct email delivery to `xperttech.us@gmail.com`:
```
RESEND_API_KEY = re_... (or Gmail App Password GMAIL_USER + GMAIL_APP_PASSWORD)
```

Now every registration instantly sends an email to **xperttech.us@gmail.com** and appends a row in your **Google Sheet**!
