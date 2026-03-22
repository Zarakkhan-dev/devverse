'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, Loader2 } from 'lucide-react';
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

const iconOptions = [
  'Globe', 'Smartphone', 'Bot', 'Cloud', 'Database', 'Shield', 
  'Code', 'Server', 'GitBranch', 'Layers', 'Terminal', 'Cpu'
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
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: string | null }>({ open: false, id: null });
  const { showToast } = useToast();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/services');
      if (res.ok) {
        const data = await res.json();
        setServices(data.services || []);
      }
    } catch (error) {
      console.error('Failed to fetch services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = editingService ? `/api/services?id=${editingService._id}` : '/api/services';
      const method = editingService ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to save service');

      await fetchServices();
      closeModal();
      showToast('success', editingService ? 'Service updated successfully!' : 'Service added successfully!');
    } catch (error) {
      showToast('error', 'Failed to save service. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/services?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete service');
      await fetchServices();
      showToast('success', 'Service deleted successfully!');
    } catch (error) {
      showToast('error', 'Failed to delete service. Please try again.');
    }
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
      title: service.title,
      description: service.description,
      icon: service.icon,
      features: service.features || [],
      isActive: service.isActive,
      order: service.order,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingService(null);
    setFormData({
      title: '',
      description: '',
      icon: 'Code',
      features: [],
      isActive: true,
      order: 0,
    });
    setShowFeaturePicker(false);
  };

  const getIconComponent = (iconName: string) => {
    const icons: Record<string, string> = {
      Globe: '🌐', Smartphone: '📱', Bot: '🤖', Cloud: '☁️', Database: '💾', Shield: '🛡️',
      Code: '💻', Server: '🖥️', GitBranch: '🌿', Layers: '📚', Terminal: '⌨️', Cpu: '🔲'
    };
    return icons[iconName] || '💻';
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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Services</h1>
          <p className="text-gray-400">Manage your services offerings</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      {services.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl">
          <p className="text-gray-400 text-lg mb-4">No services yet. Add your first service!</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
          >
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
              className="p-6 rounded-2xl glass hover-glow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-2xl">
                  {getIconComponent(service.icon)}
                </div>
                <div className="flex items-center gap-2">
                  {!service.isActive && (
                    <span className="px-2 py-1 rounded-full bg-gray-500/20 text-gray-400 text-xs">Inactive</span>
                  )}
                  <button
                    onClick={() => openEditModal(service)}
                    className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm({ open: true, id: service._id })}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">{service.description}</p>

              <div className="flex flex-wrap gap-1">
                {service.features.slice(0, 4).map((feature) => (
                  <span key={feature} className="px-2 py-1 rounded bg-purple-500/10 text-purple-400 text-xs">
                    {feature}
                  </span>
                ))}
                {service.features.length > 4 && (
                  <span className="px-2 py-1 rounded bg-white/5 text-gray-400 text-xs">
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
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl glass p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h2>
              <button onClick={closeModal} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Service Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Web Development"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Describe your service..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setFormData({ ...formData, icon })}
                      className={`p-3 rounded-lg transition-colors ${
                        formData.icon === icon
                          ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {getIconComponent(icon)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-300">Features</label>
                  <button
                    type="button"
                    onClick={() => setShowFeaturePicker(!showFeaturePicker)}
                    className="text-sm text-purple-400 hover:text-purple-300"
                  >
                    {showFeaturePicker ? 'Hide Picker' : 'Pick from List'}
                  </button>
                </div>
                
                {showFeaturePicker && (
                  <div className="mb-3 p-4 rounded-lg bg-white/5 border border-white/10 max-h-48 overflow-y-auto">
                    <div className="flex flex-wrap gap-2">
                      {availableFeatures.map((feature) => (
                        <button
                          key={feature}
                          type="button"
                          onClick={() => toggleFeature(feature)}
                          className={`px-3 py-1 rounded-full text-xs transition-colors ${
                            formData.features.includes(feature)
                              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                              : 'bg-white/5 text-gray-400 hover:bg-white/10'
                          }`}
                        >
                          {feature}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  value={formData.features.join(', ')}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value.split(',').map(f => f.trim()).filter(Boolean) })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="AWS, React, MongoDB, CI/CD"
                />
                <p className="text-xs text-gray-500 mt-1">Comma-separated features</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Display Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      formData.isActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                    }`}
                  >
                    {formData.isActive ? 'Active' : 'Inactive'}
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-6 py-3 rounded-full font-semibold text-gray-300 bg-white/5 hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    editingService ? 'Update Service' : 'Add Service'
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {deleteConfirm.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl glass p-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Delete Service?</h3>
              <p className="text-gray-400 mb-6">This action cannot be undone. Are you sure you want to delete this service?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm({ open: false, id: null })}
                  className="flex-1 px-6 py-3 rounded-full font-semibold text-gray-300 bg-white/5 hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (deleteConfirm.id) {
                      handleDelete(deleteConfirm.id);
                      setDeleteConfirm({ open: false, id: null });
                    }
                  }}
                  className="flex-1 px-6 py-3 rounded-full font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors"
                >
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
