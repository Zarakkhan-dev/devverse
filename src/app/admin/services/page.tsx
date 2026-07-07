'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, Loader2, Globe, Smartphone, Bot, Cloud, Database, Shield, Code, Server, GitBranch, Layers, Terminal, Cpu, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/Toast';

interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  isActive: boolean;
  order: number;
}

const iconOptions: { name: string; icon: LucideIcon }[] = [
  { name: 'Globe', icon: Globe }, { name: 'Smartphone', icon: Smartphone }, { name: 'Bot', icon: Bot },
  { name: 'Cloud', icon: Cloud }, { name: 'Database', icon: Database }, { name: 'Shield', icon: Shield },
  { name: 'Code', icon: Code }, { name: 'Server', icon: Server }, { name: 'GitBranch', icon: GitBranch },
  { name: 'Layers', icon: Layers }, { name: 'Terminal', icon: Terminal }, { name: 'Cpu', icon: Cpu },
];

const availableFeatures = [
  'AWS', 'Azure', 'Google Cloud', 'CI/CD', 'Docker', 'Kubernetes',
  'MongoDB', 'PostgreSQL', 'Redis', 'REST APIs', 'GraphQL', 'WebSocket',
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Python', '.NET',
  'React Native', 'Flutter', 'TensorFlow', 'PyTorch', 'Machine Learning',
  'Web Design', 'UI/UX', 'Responsive', 'SEO', 'Analytics'
];

export default function ServicesAdminPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'Code',
    features: [] as string[],
    isActive: true,
    order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [showFeaturePicker, setShowFeaturePicker] = useState(false);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: string | null }>({ open: false, id: null });
  const { showToast } = useToast();

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/services');
      if (res.ok) { const data = await res.json(); setServices(data.services || []); }
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingService ? `/api/services?id=${editingService._id}` : '/api/services';
      const method = editingService ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      if (!res.ok) throw new Error('Failed to save');
      await fetchServices();
      closeModal();
      showToast('success', editingService ? 'Service updated!' : 'Service added!');
    } catch { showToast('error', 'Failed to save service.'); } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/services?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      await fetchServices();
      showToast('success', 'Service deleted!');
    } catch { showToast('error', 'Failed to delete service.'); }
  };

  const toggleFeature = (feature: string) => {
    if (formData.features.includes(feature)) {
      setFormData({ ...formData, features: formData.features.filter(f => f !== feature) });
    } else {
      setFormData({ ...formData, features: [...formData.features, feature] });
    }
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title, description: service.description, icon: service.icon,
      features: service.features || [], isActive: service.isActive, order: service.order,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingService(null);
    setFormData({ title: '', description: '', icon: 'Code', features: [], isActive: true, order: 0 });
    setShowFeaturePicker(false);
    setShowIconPicker(false);
  };

  const getIconComponent = (iconName: string, size = 'w-5 h-5') => {
    const icon = iconOptions.find(i => i.name === iconName);
    const Icon = icon?.icon || Code;
    return <Icon className={size} />;
  };

  const activeIcon = iconOptions.find(i => i.name === formData.icon);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Services</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Manage your services offerings</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-semibold hover:bg-[var(--accent-hover)] transition-all hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      {services.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-[var(--border)] p-12">
          <p className="text-[var(--text-muted)] text-lg mb-4">No services yet. Add your first service!</p>
          <button onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-semibold hover:bg-[var(--accent-hover)] transition-all">
            Add First Service
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--accent)]/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-[var(--accent-muted)] flex items-center justify-center text-[var(--accent)]">
                  {getIconComponent(service.icon, 'w-7 h-7')}
                </div>
                <div className="flex items-center gap-2">
                  {!service.isActive && (
                    <span className="px-2 py-1 rounded-lg bg-red-500/10 text-red-400 text-xs">Inactive</span>
                  )}
                  <button onClick={() => openEditModal(service)}
                    className="p-2 rounded-lg bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-[var(--accent-muted)] transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteConfirm({ open: true, id: service._id })}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{service.title}</h3>
              <p className="text-sm text-[var(--text-muted)] mb-4 line-clamp-2">{service.description}</p>

              <div className="flex flex-wrap gap-1">
                {service.features.slice(0, 4).map((feature) => (
                  <span key={feature} className="px-2 py-1 rounded-lg bg-[var(--accent-muted)] text-[var(--accent)] text-xs">
                    {feature}
                  </span>
                ))}
                {service.features.length > 4 && (
                  <span className="px-2 py-1 rounded-lg bg-[var(--bg-glass)] text-[var(--text-muted)] text-xs">
                    +{service.features.length - 4}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h2>
              <button onClick={closeModal} className="p-2 rounded-lg hover:bg-[var(--bg-glass)] transition-all">
                <X className="w-5 h-5 text-[var(--text-muted)]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Service Title</label>
                <input type="text" required value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all"
                  placeholder="Web Development" />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Description</label>
                <textarea required rows={3} value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all resize-none"
                  placeholder="Describe your service..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Icon</label>
                <div className="relative">
                  <button type="button" onClick={() => setShowIconPicker(!showIconPicker)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] transition-all w-full">
                    <div className="w-10 h-10 rounded-lg bg-[var(--accent-muted)] flex items-center justify-center text-[var(--accent)]">
                      {activeIcon ? <activeIcon.icon className="w-5 h-5" /> : <Code className="w-5 h-5" />}
                    </div>
                    <span className="text-sm text-[var(--text-primary)]">{formData.icon}</span>
                  </button>
                  {showIconPicker && (
                    <div className="absolute top-full left-0 right-0 mt-2 p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] shadow-xl z-10">
                      <div className="grid grid-cols-6 gap-2">
                        {iconOptions.map((opt) => {
                          const Icon = opt.icon;
                          const selected = formData.icon === opt.name;
                          return (
                            <button key={opt.name} type="button" onClick={() => { setFormData({ ...formData, icon: opt.name }); setShowIconPicker(false); }}
                              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${selected ? 'bg-[var(--accent-muted)] border border-[var(--accent)]/30' : 'hover:bg-[var(--bg-glass)] border border-transparent'}`}
                              title={opt.name}>
                              <Icon className={`w-5 h-5 ${selected ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'}`} />
                              <span className={`text-[9px] ${selected ? 'text-[var(--accent)] font-medium' : 'text-[var(--text-muted)]'}`}>{opt.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Features</label>
                  <button type="button" onClick={() => setShowFeaturePicker(!showFeaturePicker)}
                    className="text-xs text-[var(--accent)] hover:underline">
                    {showFeaturePicker ? 'Hide Picker' : 'Pick from List'}
                  </button>
                </div>

                {showFeaturePicker && (
                  <div className="mb-3 p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] max-h-48 overflow-y-auto">
                    <div className="flex flex-wrap gap-2">
                      {availableFeatures.map((feature) => (
                        <button key={feature} type="button" onClick={() => toggleFeature(feature)}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-all ${formData.features.includes(feature) ? 'bg-[var(--accent-muted)] text-[var(--accent)] border border-[var(--accent)]/30' : 'bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-[var(--border)]'}`}>
                          {feature}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <input type="text" value={formData.features.join(', ')}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value.split(',').map(f => f.trim()).filter(Boolean) })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all"
                  placeholder="AWS, React, MongoDB, CI/CD" />
                <p className="text-xs text-[var(--text-muted)] mt-1">Comma-separated features</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Display Order</label>
                  <input type="number" value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-all" />
                </div>
                <div className="col-span-2 flex items-center gap-3 pt-7">
                  <button type="button" onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.isActive ? 'bg-green-500/10 text-green-400 border border-green-500/30' : 'bg-[var(--bg-glass)] text-[var(--text-muted)] border border-[var(--border)]'}`}>
                    {formData.isActive ? 'Active' : 'Inactive'}
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={closeModal}
                  className="flex-1 px-6 py-3 rounded-xl font-medium text-[var(--text-secondary)] bg-[var(--bg-glass)] border border-[var(--border)] hover:bg-[var(--bg-glass)] transition-all">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-semibold hover:bg-[var(--accent-hover)] transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                  {saving ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</>
                  ) : (editingService ? 'Update Service' : 'Add Service')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {deleteConfirm.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] p-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">Delete Service?</h3>
              <p className="text-sm text-[var(--text-muted)] mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm({ open: false, id: null })}
                  className="flex-1 px-6 py-3 rounded-xl font-medium text-[var(--text-secondary)] bg-[var(--bg-glass)] border border-[var(--border)] hover:bg-[var(--bg-glass)] transition-all">
                  Cancel
                </button>
                <button onClick={() => { if (deleteConfirm.id) { handleDelete(deleteConfirm.id); setDeleteConfirm({ open: false, id: null }); } }}
                  className="flex-1 px-6 py-3 rounded-xl font-semibold text-white bg-red-600 hover:bg-red-500 transition-all">
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}