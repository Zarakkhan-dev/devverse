'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, MapPin, Clock, Briefcase, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Job } from '@/types';

export default function Careers() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ type: 'All', location: 'All' });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      setJobs(data.jobs?.filter((job: Job) => job.isActive) || []);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    if (filter.type !== 'All' && job.type !== filter.type) return false;
    if (filter.location !== 'All' && job.location !== filter.location) return false;
    return true;
  });

  const jobTypes = ['All', ...new Set(jobs.map((j) => j.type))];
  const locations = ['All', ...new Set(jobs.map((j) => j.location))];

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-16">
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-white mb-6">Join Our Team</h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                We&apos;re always looking for talented individuals who are passionate about technology and innovation. 
                Check out our open positions and become part of the Devverse IT Solution family.
              </p>
              <div className="inline-flex items-center gap-4 flex-wrap justify-center">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  <span className="text-white">{jobs.filter(j => j.type === 'Full-time').length} Full-time</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="text-white">{jobs.filter(j => j.location === 'Remote').length} Remote</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span className="text-white">{jobs.length} Open Positions</span>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-400 text-lg mb-8">No open positions at the moment. Check back soon!</p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-4 mb-8 justify-center">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Type</label>
                    <select
                      value={filter.type}
                      onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                      className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                    >
                      {jobTypes.map((type) => (
                        <option key={type} value={type} className="bg-gray-900">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Location</label>
                    <select
                      value={filter.location}
                      onChange={(e) => setFilter({ ...filter, location: e.target.value })}
                      className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                    >
                      {locations.map((loc) => (
                        <option key={loc} value={loc} className="bg-gray-900">
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-6">
                  {filteredJobs.map((job) => (
                    <div
                      key={job._id}
                      className="p-8 rounded-2xl glass hover-glow"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <h3 className="text-2xl font-bold text-white">{job.title}</h3>
                            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium">
                              {job.type}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-sm font-medium">
                              {job.location}
                            </span>
                          </div>
                          
                          <p className="text-gray-300 mb-4">{job.description}</p>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            {job.requirements.map((req, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 rounded bg-white/5 text-xs text-gray-300"
                              >
                                {req}
                              </span>
                            ))}
                          </div>
                          
                          <div className="text-purple-400 font-semibold">{job.salary}</div>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-3 lg:flex-shrink-0">
                          <Link
                            href={`/careers/${job._id}`}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                          >
                            Apply Now
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="mt-16 text-center">
              <div className="p-12 rounded-3xl glass">
                <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t see the perfect role?</h2>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                  We&apos;re always interested in connecting with talented individuals. Send us your resume and tell us how you&apos;d like to contribute.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
