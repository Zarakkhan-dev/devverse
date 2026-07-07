export interface Project {
  _id: string;
  title: string;
  description: string;
  techStack: string[];
  category: string;
  image: string;
  liveLink?: string;
  createdAt: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  feedback: string;
  image: string;
  rating?: number;
  company?: string;
  createdAt: string;
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  isActive: boolean;
  order: number;
  createdAt: string;
}

export interface Job {
  _id: string;
  title: string;
  description: string;
  requirements: string[];
  type: string;
  location: string;
  salary?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Contact {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read';
}

export interface Application {
  _id: string;
  jobId: Job;
  name: string;
  email: string;
  resume: string;
  coverLetter: string;
  createdAt: string;
}

export interface User {
  email: string;
  role: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalTestimonials: number;
  totalMessages: number;
  totalJobs: number;
  totalApplications: number;
}

export interface Skill {
  _id: string;
  category: string;
  name: string;
  order: number;
  createdAt: string;
}

export interface Perk {
  _id: string;
  title: string;
  description: string;
  icon: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

export interface EmailTemplate {
  _id: string;
  name: string;
  subject: string;
  content: string;
  type: 'admin-notification' | 'user-confirmation';
  isActive: boolean;
  updatedAt: string;
  createdAt: string;
}
