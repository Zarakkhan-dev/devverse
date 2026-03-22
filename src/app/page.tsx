'use client';

import { useState, useEffect } from 'react';
import { animate, motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Code2, ArrowRight, Rocket, Sparkles, Users, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Project, Service } from '@/types';

const staggerContainer = {
  initial:{},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const getIconEmoji = (iconName: string) => {
  const icons: Record<string, string> = {
    Globe: '🌐', Smartphone: '📱', Bot: '🤖', Cloud: '☁️', Database: '💾', Shield: '🛡️',
    Code: '💻', Server: '🖥️', GitBranch: '🌿', Layers: '🎨', Terminal: '⌨️', Cpu: '🔲'
  };
  return icons[iconName] || '💻';
};

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projectsRes, servicesRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/services'),
      ]);

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        const allProjects = projectsData.projects || [];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const featured = allProjects.filter((p: any) => p.isFeatured);
        setProjects(featured.length > 0 ? featured.slice(0, 3) : allProjects.slice(0, 3));
      }

      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        setServices(servicesData.services?.slice(0, 4) || []);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const categoryEmoji: Record<string, string> = {
    'MERN': '💻',
    'Django': '🐍',
    'AI': '🤖',
    'Mobile': '📱',
    'Next.js': '⚡',
    '.NET': '🔷'
  };

  const WhyChoice = [
                {
                  icon: <Code2 className="w-8 h-8" />,
                  title: "Expert Development",
                  description: "Our team of skilled developers brings years of experience in building scalable, high-performance applications.",
                },
                {
                  icon: <Rocket className="w-8 h-8" />,
                  title: "Fast Delivery",
                  description: "We follow agile methodologies to ensure rapid delivery without compromising on quality or performance.",
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: "Client Focused",
                  description: "Your success is our priority. We work closely with you to understand and achieve your business goals.",
                },
              ]

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-16">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20" />
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
            animate={{ y: [0, 30, 0], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-gray-300">Devverse IT Solution - Building the Future</span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Transform Your Ideas
              </span>
              <br />
              <motion.span 
                className="text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Into Digital Reality
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              We build exceptional digital experiences using cutting-edge technology. 
              From web applications to AI solutions, we bring your vision to life.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link 
                href="/contact"
                className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/portfolio"
                className="px-8 py-4 glass rounded-full font-semibold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                View Our Work
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-3 bg-purple-400 rounded-full animate-pulse" />
            </div>
          </motion.div>
        </section>

        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center mb-16"
              {...fadeInUp}
            >
              <h2 className="text-4xl font-bold text-white mb-4">Why Choose Devverse?</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                We combine innovation, expertise, and dedication to deliver solutions that drive business growth.
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8 text-white!"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
            
              {WhyChoice .map((feature, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="group p-8 rounded-2xl glass hover-glow"
                  whileHover={{ y: -10 }}
                >
                  <motion.div 
                    className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-400 mb-6 group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: 5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
          </div>
        ) : services.length > 0 && (
          <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div 
                className="text-center mb-16"
                {...fadeInUp}
              >
                <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Comprehensive technology solutions tailored to your unique needs.
                </p>
              </motion.div>

              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {services.map((service) => (
                  <motion.div
                    key={service._id}
                    variants={fadeInUp}
                    className="p-6 rounded-2xl glass hover-glow group"
                    whileHover={{ y: -10 }}
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                      {getIconEmoji(service.icon)}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{service.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {service.features.slice(0, 3).map((feature) => (
                        <span key={feature} className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 text-xs">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="text-center mt-12"
                {...fadeInUp}
              >
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-semibold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
                >
                  View All Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </section>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
          </div>
        ) : projects.length > 0 && (
          <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div 
                className="text-center mb-16"
                {...fadeInUp}
              >
                <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Explore our portfolio of successful projects across various industries.
                </p>
              </motion.div>

              <motion.div 
                className="grid md:grid-cols-3 gap-8"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {projects.map((project) => (
                  <motion.div
                    key={project._id}
                    variants={scaleIn}
                    className="p-6 rounded-2xl glass hover-glow group"
                    whileHover={{ y: -10 }}
                  >
                    <div className="h-40 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 mb-4 flex items-center justify-center overflow-hidden">
                      {project.image ? (
                        <Image src={project.image} alt={project.title} width={200} height={160} className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <span className="text-5xl opacity-50">{categoryEmoji[project.category] || '💻'}</span>
                      )}
                    </div>
                    <div className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-medium mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-2 py-1 rounded bg-white/5 text-xs text-gray-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="text-center mt-12"
                {...fadeInUp}
              >
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-semibold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
                >
                  View All Projects
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </section>
        )}

        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="rounded-3xl glass p-12 text-center relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10"
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="relative z-10">
                <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                  Let&apos;s discuss how we can help transform your business with innovative technology solutions.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
                >
                  Contact Us Today
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
