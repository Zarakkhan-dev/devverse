'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, X, Eye, FileText } from 'lucide-react';
import { EmailTemplate } from '@/types';

const templateTypes = [
  { value: 'admin-notification', label: 'Admin Notification (when user sends message)' },
  { value: 'user-confirmation', label: 'User Confirmation (auto-reply to user)' },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EmailTemplate | null>(null);
  const [form, setForm] = useState({ name: '', subject: '', content: '', type: 'admin-notification' as string, isActive: true });
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => { fetchTemplates(); }, []);

  const fetchTemplates = async () => {
    try {
      const res = await fetch('/api/templates');
      const data = await res.json();
      setTemplates(data.templates || []);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!form.name || !form.subject || !form.content) return;
    try {
      if (editing) {
        await fetch(`/api/templates?id=${editing._id}`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      } else {
        await fetch('/api/templates', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      }
      setEditing(null); setForm({ name: '', subject: '', content: '', type: 'admin-notification', isActive: true });
      await fetchTemplates();
    } catch (e) { console.error(e); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this template?')) return;
    try { await fetch(`/api/templates?id=${id}`, { method: 'DELETE' }); await fetchTemplates(); }
    catch (e) { console.error(e); }
  };

  const startEdit = (t: EmailTemplate) => {
    setEditing(t); setForm({ name: t.name, subject: t.subject, content: t.content, type: t.type, isActive: t.isActive });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Email Templates</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Manage EJS email templates for contact form notifications</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">{editing ? 'Edit Template' : 'New Template'}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Template Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Admin Notification"
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]" />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Email Subject</label>
                <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. New Contact Inquiry from {{name}}"
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]" />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]">
                  {templateTypes.map((t) => (<option key={t.value} value={t.value}>{t.label}</option>))}
                </select>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs text-[var(--text-muted)]">EJS Content</label>
                  <span className="text-[10px] text-[var(--text-muted)]">Use {'<%= name %>'}, {'<%= email %>'}, {'<%= message %>'}, {'<%= receivedAt %>'}</span>
                </div>
                <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={14}
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm font-mono focus:outline-none focus:border-[var(--accent)] resize-none" />
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]" />
                  <span className="text-sm text-[var(--text-primary)]">Active</span>
                </label>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-all">
                  <Save className="w-4 h-4" /> {editing ? 'Update' : 'Save'}
                </button>
                {editing && (
                  <button onClick={() => { setEditing(null); setForm({ name: '', subject: '', content: '', type: 'admin-notification', isActive: true }); }}
                    className="px-4 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-10 h-10 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
            </div>
          ) : (
            <div className="space-y-3">
              {templates.map((t) => (
                <div key={t._id} className="p-5 rounded-2xl border border-[var(--border)] group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.name}</h3>
                          {!t.isActive && <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 text-[10px]">Inactive</span>}
                        </div>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.subject}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] text-[var(--accent)] bg-[var(--accent-muted)] px-2 py-0.5 rounded">
                            {t.type === 'admin-notification' ? 'Admin Notification' : 'User Confirmation'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setPreview(preview === t._id ? null : t._id)}
                        className="p-2 rounded-lg hover:bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-all"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => startEdit(t)} className="p-2 rounded-lg hover:bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-all"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(t._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-400 transition-all"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  {preview === t._id && (
                    <div className="mt-4 p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)]">
                      <pre className="text-xs text-[var(--text-secondary)] font-mono whitespace-pre-wrap overflow-x-auto max-h-60">{t.content}</pre>
                    </div>
                  )}
                </div>
              ))}
              {templates.length === 0 && (
                <div className="text-center py-16">
                  <FileText className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-3 opacity-40" />
                  <p className="text-[var(--text-muted)]">No templates yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
