/**
 * XP-Tech Platform - Private Admin Management CLI
 * Use this CLI to view and manage platform data directly from your terminal
 * without needing any links on the public website.
 *
 * Usage:
 *   node scripts/admin-cli.js stats
 *   node scripts/admin-cli.js rsvps
 *   node scripts/admin-cli.js inquiries
 *   node scripts/admin-cli.js members
 *   node scripts/admin-cli.js events
 *   node scripts/admin-cli.js opps
 */

const http = require('http');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const command = process.argv[2] || 'stats';

function fetchJson(path) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      headers: {
        'x-admin-key': process.env.ADMIN_KEY || 'xp-tech-admin-2026',
      },
    };
    http.get(url, options, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log(`\n======================================================`);
  console.log(`  XP-TECH PRIVATE FOUNDER & ADMIN CLI`);
  console.log(`======================================================`);

  try {
    if (command === 'stats') {
      const data = await fetchJson('/api/admin/stats');
      console.log(`\n[PLATFORM KEY PERFORMANCE INDICATORS]`);
      console.table(data.stats);
    } else if (command === 'rsvps') {
      const data = await fetchJson('/api/admin/stats');
      console.log(`\n[EVENT ATTENDEES & RSVPS] (Total: ${data.recentRsvps.length})`);
      console.table(
        data.recentRsvps.map((r) => ({
          Name: r.attendeeName,
          Email: r.attendeeEmail,
          Role: r.roleInTech,
          Event: r.eventTitle,
          Date: r.createdAt,
        }))
      );
    } else if (command === 'inquiries') {
      const data = await fetchJson('/api/contact');
      console.log(`\n[INCOMING INQUIRIES TO xperttech.us@gmail.com] (Total: ${data.total})`);
      console.table(
        data.messages.map((m) => ({
          From: m.name,
          Email: m.email,
          Subject: m.subject,
          Date: m.createdAt,
        }))
      );
    } else if (command === 'members') {
      const data = await fetchJson('/api/join');
      console.log(`\n[COMMUNITY MEMBERS DIRECTORY] (Total: ${data.total})`);
      console.table(
        data.members.map((m) => ({
          Name: m.fullName,
          Email: m.email,
          Role: m.roleInTech,
          Org: m.currentRoleOrCollege,
          Location: m.location,
        }))
      );
    } else if (command === 'events') {
      const data = await fetchJson('/api/events');
      console.log(`\n[OFFICIAL XP-TECH EVENTS] (Total: ${data.total})`);
      console.table(
        data.events.map((e) => ({
          ID: e.id,
          Title: e.title,
          Date: e.date,
          Category: e.category,
          RSVPs: `${e.rsvpsCount}/${e.capacity}`,
          Location: e.location,
        }))
      );
    } else if (command === 'opps') {
      const data = await fetchJson('/api/opportunities');
      console.log(`\n[OPPORTUNITIES BOARD LISTINGS] (Total: ${data.total})`);
      console.table(
        data.opportunities.map((o) => ({
          ID: o.id,
          Title: o.title,
          Company: o.company,
          Type: o.type,
          Location: o.location,
          Comp: o.compensation,
        }))
      );
    } else if (command === 'blog') {
      const data = await fetchJson('/api/blog');
      console.log(`\n[BLOG & TECH ARTICLES] (Total: ${data.total})`);
      console.table(
        data.posts.map((p) => ({
          ID: p.id,
          Title: p.title.slice(0, 45) + '...',
          Category: p.category,
          Author: p.author.name,
          Date: p.publishedDate,
          ReadTime: p.readTime,
        }))
      );
    } else {
      console.log(`\nUnknown command: "${command}"`);
      console.log(`Available commands:`);
      console.log(`  node scripts/admin-cli.js stats      - View platform stats`);
      console.log(`  node scripts/admin-cli.js rsvps      - View event RSVPs`);
      console.log(`  node scripts/admin-cli.js inquiries  - View contact messages`);
      console.log(`  node scripts/admin-cli.js members    - View joined members`);
      console.log(`  node scripts/admin-cli.js events     - View official events`);
      console.log(`  node scripts/admin-cli.js opps       - View opportunities`);
      console.log(`  node scripts/admin-cli.js blog       - View blog posts`);
    }
  } catch (err) {
    console.error(`Error connecting to platform API at ${BASE_URL}:`, err.message);
    console.log(`Ensure the platform server is running with 'npm start' or 'npm run dev'.`);
  }

  console.log(`\n======================================================\n`);
}

run();
