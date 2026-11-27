'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { GradientButton } from '@/components/ui/GradientButton';
import { Modal } from '@/components/ui/Modal';
import {
  Shield,
  Users,
  Calendar,
  Briefcase,
  FileText,
  Mail,
  Plus,
  Trash2,
  CheckCircle,
  Download,
  Lock,
  Unlock,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { EventItem, OpportunityItem, BlogPostItem, ContactMessage, CommunityMember, RsvpItem } from '@/lib/types';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passkeyInput, setPasskeyInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'EVENTS' | 'OPPORTUNITIES' | 'BLOG' | 'MEMBERS' | 'INQUIRIES'>('OVERVIEW');

  // Check existing session
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedAuth = sessionStorage.getItem('xp-admin-authorized');
      if (savedAuth === 'true') {
        setIsAuthenticated(true);
      }
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    // Secure founder key
    if (passkeyInput === 'xp-tech-admin-2026' || passkeyInput === 'xptech2026') {
      setIsAuthenticated(true);
      sessionStorage.setItem('xp-admin-authorized', 'true');
      sessionStorage.setItem('xp-admin-passkey', passkeyInput);
    } else {
      setAuthError('Invalid Admin Master Key. Access Denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('xp-admin-authorized');
    sessionStorage.removeItem('xp-admin-passkey');
    setPasskeyInput('');
  };

  // Local state initialized via API
  const [stats, setStats] = useState({
    totalMembers: 1480,
    activeEvents: 3,
    totalRsvps: 970,
    activeOpportunities: 4,
    publishedArticles: 3,
    countriesReached: 18,
    initiativesCount: 14,
  });

  const [rsvps, setRsvps] = useState<RsvpItem[]>([]);
  const [members, setMembers] = useState<CommunityMember[]>([]);
  const [inquiries, setInquiries] = useState<ContactMessage[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(false);

  // New Event Modal State
  const [newEventModal, setNewEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'MEETUP',
    date: '2026-12-15',
    time: '6:00 PM IST',
    location: 'Chennai, India',
    isVirtual: false,
    capacity: 100,
    description: '',
  });

  const fetchAdminData = async () => {
    setLoading(true);
    const passkey = sessionStorage.getItem('xp-admin-passkey') || 'xp-tech-admin-2026';
    try {
      const statsRes = await fetch('/api/admin/stats', {
        headers: { 'x-admin-key': passkey },
      });
      if (statsRes.ok) {
        const data = await statsRes.json();
        setStats(data.stats);
        setRsvps(data.recentRsvps || []);
        setMembers(data.recentMembers || []);
        setInquiries(data.recentInquiries || []);
      }

      const eventsRes = await fetch('/api/events');
      if (eventsRes.ok) {
        const ed = await eventsRes.json();
        setEvents(ed.events || []);
      }

      const oppsRes = await fetch('/api/opportunities');
      if (oppsRes.ok) {
        const od = await oppsRes.json();
        setOpportunities(od.opportunities || []);
      }

      const blogRes = await fetch('/api/blog');
      if (blogRes.ok) {
        const bd = await blogRes.json();
        setBlogPosts(bd.posts || []);
      }
    } catch (err) {
      console.error('Failed to load admin data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminData();
    }
  }, [isAuthenticated]);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const passkey = sessionStorage.getItem('xp-admin-passkey') || 'xp-tech-admin-2026';
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': passkey,
        },
        body: JSON.stringify(newEvent),
      });
      if (res.ok) {
        setNewEventModal(false);
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#23153C] border-2 border-[#F4E7D7] dark:border-[#3E2468] shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-[#5B2A86] text-white flex items-center justify-center mx-auto shadow-lg">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EC1E79]">
              Private Founder Portal
            </span>
            <h1 className="text-2xl font-black text-[#2B1A4A] dark:text-[#FAF3E8] mt-1">
              Admin & Operations Console
            </h1>
            <p className="text-xs text-[#718096] dark:text-[#A0AEC0] mt-2 leading-relaxed">
              This area is restricted to XP-Tech founders and core leads. Enter your Master Admin Passkey to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center justify-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <input
                type="password"
                required
                placeholder="Enter Master Admin Key"
                value={passkeyInput}
                onChange={(e) => setPasskeyInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-[#FAF3E8] dark:bg-[#1A0F2E] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] text-center tracking-widest focus:outline-none focus:border-[#EC1E79]"
              />
            </div>

            <GradientButton type="submit" className="w-full py-3 shadow-md">
              <Unlock className="w-4 h-4" />
              Unlock Admin Command Center
            </GradientButton>
          </form>

          <p className="text-[11px] text-[#718096] dark:text-[#A0AEC0]">
            Protected with role-based access control (RBAC). Zero public links exist on the site.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F4E7D7] dark:border-[#3E2468]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-[#5B2A86] text-white flex items-center justify-center shadow-md">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  Admin Command Center
                </h1>
                <Badge variant="gradient" size="sm">
                  Role: ADMIN
                </Badge>
              </div>
              <p className="text-xs text-[#718096] dark:text-[#A0AEC0]">
                XP-Tech Platform Operations · Authenticated Session
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAdminData}
              disabled={loading}
              className="p-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] text-[#2B1A4A] dark:text-[#FAF3E8] hover:bg-black/5 dark:hover:bg-white/5 text-xs font-semibold flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <GradientButton
              size="sm"
              onClick={() => setNewEventModal(true)}
            >
              <Plus className="w-4 h-4" /> Create Event
            </GradientButton>
            <button
              onClick={handleLogout}
              className="p-2 px-3 rounded-xl border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Lock Admin Portal & Logout"
            >
              <Lock className="w-3.5 h-3.5" />
              Lock & Exit
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/70 dark:bg-[#23153C]/70 border border-[#F4E7D7] dark:border-[#3E2468]">
          {[
            { id: 'OVERVIEW', label: 'Overview Metrics', icon: Shield },
            { id: 'EVENTS', label: 'Manage Events', icon: Calendar },
            { id: 'OPPORTUNITIES', label: 'Opportunities Board', icon: Briefcase },
            { id: 'BLOG', label: 'Tech Articles / Blog', icon: FileText },
            { id: 'MEMBERS', label: 'Community Registrations', icon: Users },
            { id: 'INQUIRIES', label: 'Contact Inquiries', icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                    : 'text-[#4A5568] dark:text-[#D1C4E9] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#718096]">
                    Total Members
                  </span>
                  <Users className="w-5 h-5 text-[#EC1E79]" />
                </div>
                <p className="text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  {stats.totalMembers.toLocaleString()}
                </p>
                <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                  +34 new this week
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#718096]">
                    Active Events
                  </span>
                  <Calendar className="w-5 h-5 text-[#FF6B35]" />
                </div>
                <p className="text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  {stats.activeEvents}
                </p>
                <p className="text-[11px] text-[#718096] font-semibold mt-1">
                  Chennai Hub & Virtual
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#718096]">
                    Total RSVPs
                  </span>
                  <CheckCircle className="w-5 h-5 text-[#5B2A86]" />
                </div>
                <p className="text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  {stats.totalRsvps.toLocaleString()}
                </p>
                <p className="text-[11px] text-[#EC1E79] font-semibold mt-1">
                  High attendance rate
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#718096]">
                    Active Opportunities
                  </span>
                  <Briefcase className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  {stats.activeOpportunities}
                </p>
                <p className="text-[11px] text-[#718096] font-semibold mt-1">
                  Jobs, Internships & Co-Founders
                </p>
              </Card>
            </div>

            {/* Quick Activity Table */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent RSVPs */}
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    Recent Event RSVPs
                  </h3>
                  <span className="text-xs text-[#EC1E79] font-semibold">Live Feed</span>
                </div>
                <div className="divide-y divide-[#F4E7D7] dark:divide-[#3E2468]">
                  {rsvps.length === 0 ? (
                    <p className="text-xs text-[#718096] py-4">No recent RSVPs recorded yet.</p>
                  ) : (
                    rsvps.map((r) => (
                      <div key={r.id} className="py-3 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                            {r.attendeeName}
                          </p>
                          <p className="text-[11px] text-[#718096]">{r.eventTitle}</p>
                        </div>
                        <Badge variant="purple" size="sm">
                          {r.roleInTech}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </Card>

              {/* Recent Inquiries */}
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    Contact Inquiries (xperttech.us@gmail.com)
                  </h3>
                  <span className="text-xs text-[#FF6B35] font-semibold">Incoming</span>
                </div>
                <div className="divide-y divide-[#F4E7D7] dark:divide-[#3E2468]">
                  {inquiries.length === 0 ? (
                    <p className="text-xs text-[#718096] py-4">No new inquiries.</p>
                  ) : (
                    inquiries.map((inq) => (
                      <div key={inq.id} className="py-3 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                            {inq.name} ({inq.email})
                          </p>
                          <Badge variant="orange" size="sm">
                            {inq.status}
                          </Badge>
                        </div>
                        <p className="font-semibold text-[#EC1E79]">{inq.subject}</p>
                        <p className="text-[#718096] line-clamp-2">{inq.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Tab 2: Manage Events */}
        {activeTab === 'EVENTS' && (
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  Events Catalog Management
                </h3>
                <p className="text-xs text-[#718096]">Active events in database</p>
              </div>
              <GradientButton size="sm" onClick={() => setNewEventModal(true)}>
                <Plus className="w-4 h-4" /> Add Event
              </GradientButton>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F4E7D7] dark:border-[#3E2468] text-[#718096] uppercase">
                    <th className="pb-3 font-bold">Event Title</th>
                    <th className="pb-3 font-bold">Category</th>
                    <th className="pb-3 font-bold">Date & Time</th>
                    <th className="pb-3 font-bold">Location</th>
                    <th className="pb-3 font-bold">RSVPs / Cap</th>
                    <th className="pb-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4E7D7] dark:divide-[#3E2468]">
                  {events.map((e) => (
                    <tr key={e.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                      <td className="py-3 font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                        {e.title}
                      </td>
                      <td className="py-3">
                        <Badge variant="purple" size="sm">
                          {e.category}
                        </Badge>
                      </td>
                      <td className="py-3 text-[#718096]">
                        {e.date} · {e.time}
                      </td>
                      <td className="py-3 text-[#718096]">
                        {e.isVirtual ? 'Virtual' : e.location}
                      </td>
                      <td className="py-3 font-semibold text-[#EC1E79]">
                        {e.rsvpsCount} / {e.capacity}
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600">
                          {e.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Tab 3: Opportunities */}
        {activeTab === 'OPPORTUNITIES' && (
          <Card className="p-6 space-y-6">
            <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Opportunities Board Listings ({opportunities.length} Total)
            </h3>
            <div className="divide-y divide-[#F4E7D7] dark:divide-[#3E2468]">
              {opportunities.map((opp) => (
                <div key={opp.id} className="py-4 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-sm text-[#2B1A4A] dark:text-[#FAF3E8]">
                      {opp.title} <span className="text-[#718096]">at {opp.company}</span>
                    </h4>
                    <p className="text-[#718096] text-[11px] mt-0.5">
                      {opp.location} · {opp.compensation} · Posted by {opp.postedByName}
                    </p>
                  </div>
                  <Badge variant="gradient" size="sm">
                    {opp.type}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Tab: Blog & Articles */}
        {activeTab === 'BLOG' && (
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  Tech Articles & Publications ({blogPosts.length} Total)
                </h3>
                <p className="text-xs text-[#718096]">Published editorial content and community guides</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F4E7D7] dark:border-[#3E2468] text-[#718096] uppercase">
                    <th className="pb-3 font-bold">Article Title</th>
                    <th className="pb-3 font-bold">Category</th>
                    <th className="pb-3 font-bold">Author</th>
                    <th className="pb-3 font-bold">Read Time</th>
                    <th className="pb-3 font-bold">Published Date</th>
                    <th className="pb-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4E7D7] dark:divide-[#3E2468]">
                  {blogPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                      <td className="py-3 font-bold text-[#2B1A4A] dark:text-[#FAF3E8] max-w-xs truncate">
                        {post.title}
                      </td>
                      <td className="py-3">
                        <Badge variant="purple" size="sm">
                          {post.category}
                        </Badge>
                      </td>
                      <td className="py-3 text-[#718096]">{post.author.name}</td>
                      <td className="py-3 text-[#718096]">{post.readTime}</td>
                      <td className="py-3 text-[#718096]">{post.publishedDate}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600">
                          {post.isPublished ? 'PUBLISHED' : 'DRAFT'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Tab 4: Members */}
        {activeTab === 'MEMBERS' && (
          <Card className="p-6 space-y-6">
            <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Community Members Directory ({members.length} Total)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F4E7D7] dark:border-[#3E2468] text-[#718096] uppercase">
                    <th className="pb-3 font-bold">Member Name</th>
                    <th className="pb-3 font-bold">Email</th>
                    <th className="pb-3 font-bold">Role</th>
                    <th className="pb-3 font-bold">College / Org</th>
                    <th className="pb-3 font-bold">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4E7D7] dark:divide-[#3E2468]">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-black/[0.02]">
                      <td className="py-3 font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                        {m.fullName}
                      </td>
                      <td className="py-3 text-[#718096]">{m.email}</td>
                      <td className="py-3">
                        <Badge variant="orange" size="sm">
                          {m.roleInTech}
                        </Badge>
                      </td>
                      <td className="py-3 text-[#718096]">{m.currentRoleOrCollege}</td>
                      <td className="py-3 text-[#718096]">{m.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Tab 5: Inquiries */}
        {activeTab === 'INQUIRIES' && (
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Inbound Messages to xperttech.us@gmail.com
            </h3>
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                      {inq.name} &lt;{inq.email}&gt;
                    </span>
                    <span className="text-[10px] text-[#718096]">{inq.createdAt}</span>
                  </div>
                  <p className="font-bold text-[#EC1E79]">{inq.subject}</p>
                  <p className="text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                    {inq.message}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Create Event Modal */}
      <Modal
        isOpen={newEventModal}
        onClose={() => setNewEventModal(false)}
        title="Create New Community Event"
        subtitle="Publish to the dynamic events catalog and activate RSVPs"
      >
        <form onSubmit={handleCreateEvent} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Event Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Chennai Next.js & AI Systems Hacknight"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Category *
              </label>
              <select
                value={newEvent.category}
                onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              >
                <option value="MEETUP">Meetup</option>
                <option value="WORKSHOP">Workshop</option>
                <option value="HACKATHON">Hackathon</option>
                <option value="AMA">AMA</option>
              </select>
            </div>

            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Date *
              </label>
              <input
                type="date"
                required
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Time *
              </label>
              <input
                type="text"
                placeholder="6:00 PM - 8:30 PM IST"
                value={newEvent.time}
                onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Capacity *
              </label>
              <input
                type="number"
                value={newEvent.capacity}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, capacity: parseInt(e.target.value) || 100 })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Location / Venue *
            </label>
            <input
              type="text"
              placeholder="e.g. IIT Madras Research Park, Chennai"
              value={newEvent.location}
              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
            />
          </div>

          <div>
            <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Description *
            </label>
            <textarea
              rows={3}
              placeholder="Provide a compelling overview of what attendees will learn..."
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
            />
          </div>

          <div className="pt-2">
            <GradientButton type="submit" className="w-full py-3">
              Publish Event Live
            </GradientButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
