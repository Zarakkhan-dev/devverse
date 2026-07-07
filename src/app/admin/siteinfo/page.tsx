'use client';

import { useEffect, useState } from 'react';
import { Loader2, Plus, Trash2, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/Toast';

interface WorkingHours {
  day: string;
  hours: string;
  closed: boolean;
}

interface SocialLink {
  platform: string;
  url: string;
  enabled: boolean;
}

interface SiteInfo {
  _id?: string;
  companyName: string;
  tagline: string;
  description: string;
  address: string;
  siteUrl: string;
  emails: string[];
  phones: string[];
  workingHours: WorkingHours[];
  socialLinks: SocialLink[];
}

const socialPlatforms = [
  { platform: 'github', icon: Github, label: 'GitHub' },
  { platform: 'twitter', icon: Twitter, label: 'Twitter' },
  { platform: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
  { platform: 'email', icon: Mail, label: 'Email' },
];

const defaultWorkingHours: WorkingHours[] = [
  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', closed: false },
  { day: 'Saturday', hours: '10:00 AM - 4:00 PM', closed: false },
  { day: 'Sunday', hours: '', closed: true },
];

export default function SiteInfoAdminPage() {
  const [siteInfo, setSiteInfo] = useState<SiteInfo>({
    companyName: '',
    tagline: '',
    description: '',
    address: '',
    siteUrl: 'https://devverseit.com',
    emails: [''],
    phones: [''],
    workingHours: defaultWorkingHours,
    socialLinks: [
      { platform: 'github', url: '', enabled: true },
      { platform: 'twitter', url: '', enabled: true },
      { platform: 'linkedin', url: '', enabled: true },
      { platform: 'email', url: '', enabled: true },
    ],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    fetchSiteInfo();
  }, []);

  const fetchSiteInfo = async () => {
    try {
      const res = await fetch('/api/siteinfo');
      if (res.ok) {
        const data = await res.json();
        const info = data.siteInfo;
        
        setSiteInfo({
          _id: info._id,
          companyName: info.companyName || '',
          tagline: info.tagline || '',
          description: info.description || '',
          address: info.address || '',
          siteUrl: info.siteUrl || 'https://devverseit.com',
          emails: info.emails?.length ? info.emails : [''],
          phones: info.phones?.length ? info.phones : [''],
          workingHours: info.workingHours?.length ? info.workingHours : defaultWorkingHours,
          socialLinks: info.socialLinks?.length ? info.socialLinks : [
            { platform: 'github', url: '', enabled: true },
            { platform: 'twitter', url: '', enabled: true },
            { platform: 'linkedin', url: '', enabled: true },
            { platform: 'email', url: '', enabled: true },
          ],
        });
      }
    } catch (error) {
      console.error('Failed to fetch site info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/siteinfo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(siteInfo),
      });

      if (!res.ok) throw new Error('Failed to save site info');
      
      showToast('success', 'Site info updated successfully!');
    } catch (error) {
      showToast('error', 'Failed to save site info. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const updateEmail = (index: number, value: string) => {
    const newEmails = [...siteInfo.emails];
    newEmails[index] = value;
    setSiteInfo({ ...siteInfo, emails: newEmails });
  };

  const addEmail = () => {
    setSiteInfo({ ...siteInfo, emails: [...siteInfo.emails, ''] });
  };

  const removeEmail = (index: number) => {
    const newEmails = siteInfo.emails.filter((_, i) => i !== index);
    setSiteInfo({ ...siteInfo, emails: newEmails.length ? newEmails : [''] });
  };

  const updatePhone = (index: number, value: string) => {
    const newPhones = [...siteInfo.phones];
    newPhones[index] = value;
    setSiteInfo({ ...siteInfo, phones: newPhones });
  };

  const addPhone = () => {
    setSiteInfo({ ...siteInfo, phones: [...siteInfo.phones, ''] });
  };

  const removePhone = (index: number) => {
    const newPhones = siteInfo.phones.filter((_, i) => i !== index);
    setSiteInfo({ ...siteInfo, phones: newPhones.length ? newPhones : [''] });
  };

  const updateWorkingHours = (index: number, field: keyof WorkingHours, value: string | boolean) => {
    const newHours = [...siteInfo.workingHours];
    if (field === 'closed') {
      newHours[index] = { ...newHours[index], closed: value as boolean };
    } else {
      newHours[index] = { ...newHours[index], [field]: value };
    }
    setSiteInfo({ ...siteInfo, workingHours: newHours });
  };

  const updateSocialLink = (platform: string, field: keyof SocialLink, value: string | boolean) => {
    const newLinks = siteInfo.socialLinks.map(link => {
      if (link.platform === platform) {
        return { ...link, [field]: value };
      }
      return link;
    });
    setSiteInfo({ ...siteInfo, socialLinks: newLinks });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Site Information</h1>
        <p className="text-gray-400">Manage your site branding, contact info, and social links</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-2xl glass"
        >
          <h2 className="text-xl font-bold text-white mb-6">Company Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
              <input
                type="text"
                value={siteInfo.companyName}
                onChange={(e) => setSiteInfo({ ...siteInfo, companyName: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="Devverse IT Solution"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tagline</label>
              <input
                type="text"
                value={siteInfo.tagline}
                onChange={(e) => setSiteInfo({ ...siteInfo, tagline: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="Innovation Hub"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                rows={3}
                value={siteInfo.description}
                onChange={(e) => setSiteInfo({ ...siteInfo, description: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="Your company description..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Website URL</label>
              <input
                type="url"
                value={siteInfo.siteUrl || ''}
                onChange={(e) => setSiteInfo({ ...siteInfo, siteUrl: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="https://devverseit.com"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8 rounded-2xl glass"
        >
          <h2 className="text-xl font-bold text-white mb-6">Contact Information</h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
            <textarea
              rows={2}
              value={siteInfo.address}
              onChange={(e) => setSiteInfo({ ...siteInfo, address: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              placeholder="123 Tech Avenue, Innovation District&#10;San Francisco, CA 94102"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Email Addresses</label>
            {siteInfo.emails.map((email, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => updateEmail(idx, e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="hello@example.com"
                />
                {siteInfo.emails.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEmail(idx)}
                    className="p-3 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addEmail}
              className="mt-2 flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
            >
              <Plus className="w-4 h-4" /> Add Email
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Phone Numbers</label>
            {siteInfo.phones.map((phone, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => updatePhone(idx, e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
                {siteInfo.phones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePhone(idx)}
                    className="p-3 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addPhone}
              className="mt-2 flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
            >
              <Plus className="w-4 h-4" /> Add Phone
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 rounded-2xl glass"
        >
          <h2 className="text-xl font-bold text-white mb-6">Working Hours</h2>
          <div className="space-y-4">
            {siteInfo.workingHours.map((schedule, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-40">
                  <input
                    type="text"
                    value={schedule.day}
                    onChange={(e) => updateWorkingHours(idx, 'day', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="Monday - Friday"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    disabled={schedule.closed}
                    value={schedule.closed ? 'Closed' : schedule.hours}
                    onChange={(e) => updateWorkingHours(idx, 'hours', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors disabled:opacity-50"
                    placeholder="9:00 AM - 6:00 PM"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => updateWorkingHours(idx, 'closed', !schedule.closed)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    schedule.closed 
                      ? 'bg-red-500/20 text-red-400' 
                      : 'bg-green-500/20 text-green-400'
                  }`}
                >
                  {schedule.closed ? 'Closed' : 'Open'}
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-8 rounded-2xl glass"
        >
          <h2 className="text-xl font-bold text-white mb-6">Social Links</h2>
          <div className="space-y-4">
            {socialPlatforms.map(({ platform, icon: Icon, label }) => {
              const link = siteInfo.socialLinks.find(l => l.platform === platform) || { platform, url: '', enabled: true };
              return (
                <div key={platform} className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium mb-1">{label}</p>
                    <input
                      type="text"
                      value={link.url}
                      onChange={(e) => updateSocialLink(platform, 'url', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors text-sm"
                      placeholder={platform === 'email' ? 'email@example.com' : 'https://...'}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => updateSocialLink(platform, 'enabled', !link.enabled)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      link.enabled 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}
                  >
                    {link.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
