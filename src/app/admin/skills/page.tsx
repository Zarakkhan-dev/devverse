'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, X, GripVertical } from 'lucide-react';
import { Skill } from '@/types';

const categories = ['Frontend', 'Backend', 'Mobile', 'AI/ML', 'Cloud & DevOps', 'Tools & More'];

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Skill | null>(null);
  const [form, setForm] = useState({ category: '', name: '', order: 0 });

  useEffect(() => { fetchSkills(); }, []);

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/skills');
      const data = await res.json();
      setSkills(data.skills || []);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!form.category || !form.name) return;
    try {
      if (editing) {
        await fetch(`/api/skills?id=${editing._id}`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      } else {
        await fetch('/api/skills', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      }
      setEditing(null); setForm({ category: '', name: '', order: 0 });
      await fetchSkills();
    } catch (e) { console.error(e); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this skill?')) return;
    try { await fetch(`/api/skills?id=${id}`, { method: 'DELETE' }); await fetchSkills(); }
    catch (e) { console.error(e); }
  };

  const startEdit = (s: Skill) => {
    setEditing(s); setForm({ category: s.category, name: s.name, order: s.order });
  };

  const grouped = skills.reduce((acc: Record<string, Skill[]>, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Skills</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Manage technology skills displayed on the frontend</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">{editing ? 'Edit Skill' : 'Add Skill'}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]">
                  <option value="">Select category</option>
                  {categories.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Skill Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. React"
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]" />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Order</label>
                <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]" />
              </div>
              <div className="flex gap-2">
                <button onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-all">
                  <Save className="w-4 h-4" /> {editing ? 'Update' : 'Save'}
                </button>
                {editing && (
                  <button onClick={() => { setEditing(null); setForm({ category: '', name: '', order: 0 }); }}
                    className="px-4 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-10 h-10 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat} className="rounded-2xl border border-[var(--border)] p-5">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3">{cat}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <div key={s._id} className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-muted)] text-[var(--accent)] text-xs font-medium hover:bg-[var(--accent)] hover:text-white transition-all">
                        <GripVertical className="w-3 h-3 opacity-30" />
                        {s.name}
                        <button onClick={() => startEdit(s)} className="p-0.5 rounded hover:bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"><Pencil className="w-3 h-3" /></button>
                        <button onClick={() => handleDelete(s._id)} className="p-0.5 rounded hover:bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3 h-3" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {skills.length === 0 && (
                <div className="text-center py-16"><p className="text-[var(--text-muted)]">No skills added yet.</p></div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
