'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Code2, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

const staggerContainer = {
  initial:{},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
 animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const getIconEmoji = (iconName: string) => {
  const icons: Record<string, string> = {
    Globe: '🌐', Smartphone: '📱', Bot: '🤖', Cloud: '☁️', Database: '💾', Shield: '🛡️',
    Code: '💻', Server: '🖥️', GitBranch: '🌿', Layers: '🎨', Terminal: '⌨️', Cpu: '🔲'
  };
  return icons[iconName] || '💻';
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-20" style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
        <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#0a0a0a' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#ffffff' }}>
                Our <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Services</span>
              </h1>
              <p className="text-xl max-w-3xl mx-auto" style={{ color: '#d1d5db' }}>
                Comprehensive technology solutions designed to accelerate your business growth and digital transformation.
              </p>
            </motion.div>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              </div>
            ) : services.length === 0 ? (
              <motion.div 
                className="text-center py-16 glass rounded-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-gray-400 text-lg">Services coming soon...</p>
              </motion.div>
            ) : (

              
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 "
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                
                {services.map((service) => (
                    <motion.div
                    key={service._id}
                    variants={fadeInUp}
                    className="group flex flex-col h-full p-6 rounded-2xl glass hover:bg-white/20 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
                    style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                    whileHover={{ y: -10, scale: 1.02 }}
                  >
                    <motion.div 
                      className="text-5xl mb-6 group-hover:scale-110 transition-transform"
                      whileHover={{ rotate: 5 }}
                    >
                      {getIconEmoji(service.icon)}
                    </motion.div>
                    <h3 className="text-xl font-bold text-white min-h-[2.5rem] flex items-start">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400 flex-1">{service.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4 mb-4">
                      {service.features.slice(0, 4).map((feature) => (
                        <span key={feature} className="px-2 py-1 rounded text-xs bg-white/5 text-gray-300">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="mt-auto inline-flex items-center gap-1 text-sm font-medium transition-colors text-purple-400 hover:text-purple-300"
                    >
                      Get Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}

            <motion.div 
              className="mt-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass rounded-3xl p-12 text-center">
                <h2 className="text-3xl font-bold text-white mb-6">Technologies We Master</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  {['AWS', 'GitHub', 'CI/CD', 'MERN', 'Next.js', 'PyTorch', 'React Native', '.NET', 'MongoDB', 'Docker', 'Kubernetes', 'TypeScript', 'Python', 'Azure', 'TensorFlow'].map((tech) => (
                    <span 
                      key={tech}
                      className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 text-gray-300 text-sm font-medium hover:border-purple-500/50 hover:text-white transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                <Code2 className="w-5 h-5" />
                Discuss Your Project
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
