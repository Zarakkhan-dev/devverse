'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, X, GripVertical } from 'lucide-react';
import { Perk } from '@/types';

const iconOptions = ['Zap', 'Target', 'Users', 'Code2', 'Shield', 'Lightbulb', 'Sparkles', 'BarChart3', 'Layers', 'Eye', 'Network', 'Star'];

export default function PerksPage() {
  const [perks, setPerks] = useState<Perk[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Perk | null>(null);
  const [form, setForm] = useState({ title: '', description: '', icon: 'Zap', order: 0, isActive: true });

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const res = await fetch('/api/perks');
      const data = await res.json();
      setPerks(data.perks || []);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!form.title || !form.description) return;
    try {
      if (editing) {
        await fetch(`/api/perks?id=${editing._id}`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      } else {
        await fetch('/api/perks', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
      }
      setEditing(null); setForm({ title: '', description: '', icon: 'Zap', order: 0, isActive: true });
      await fetchAll();
    } catch (e) { console.error(e); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this perk?')) return;
    try { await fetch(`/api/perks?id=${id}`, { method: 'DELETE' }); await fetchAll(); }
    catch (e) { console.error(e); }
  };

  const startEdit = (p: Perk) => {
    setEditing(p); setForm({ title: p.title, description: p.description, icon: p.icon, order: p.order, isActive: p.isActive });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Perks</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Manage benefits & features shown on the homepage</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">{editing ? 'Edit Perk' : 'Add Perk'}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Title</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Expert Development"
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]" />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3} placeholder="Describe this perk..."
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] resize-none" />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1.5">Icon</label>
                <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]">
                  {iconOptions.map((ico) => (<option key={ico} value={ico}>{ico}</option>))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1.5">Order</label>
                  <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)]" />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1.5">Active</label>
                  <label className="flex items-center gap-2 h-full pt-1">
                    <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                      className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]" />
                    <span className="text-sm text-[var(--text-primary)]">{form.isActive ? 'Yes' : 'No'}</span>
                  </label>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-all">
                  <Save className="w-4 h-4" /> {editing ? 'Update' : 'Save'}
                </button>
                {editing && (
                  <button onClick={() => { setEditing(null); setForm({ title: '', description: '', icon: 'Zap', order: 0, isActive: true }); }}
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
            <div className="space-y-3">
              {perks.map((p) => (
                <div key={p._id} className="flex items-start gap-4 p-5 rounded-2xl border border-[var(--border)] group">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex items-center justify-center shrink-0">
                    <GripVertical className="w-4 h-4 opacity-30" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">{p.title}</h3>
                      {!p.isActive && <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 text-[10px]">Inactive</span>}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-2">{p.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] text-[var(--accent)] bg-[var(--accent-muted)] px-2 py-0.5 rounded">{p.icon}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">Order: {p.order}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => startEdit(p)} className="p-2 rounded-lg hover:bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-all"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(p._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-400 transition-all"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
              {perks.length === 0 && (
                <div className="text-center py-16"><p className="text-[var(--text-muted)]">No perks added yet.</p></div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
