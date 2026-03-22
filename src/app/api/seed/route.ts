import { NextResponse } from 'next/server';
import connectDB from '@/db/config';
import Service from '@/db/models/Service';
import Project from '@/db/models/Project';
import Testimonial from '@/db/models/Testimonial';
import Job from '@/db/models/Job';
import Contact from '@/db/models/Contact';
import SiteInfo from '@/db/models/SiteInfo';

export async function POST() {
  try {
    await connectDB();

    const servicesData = [
      {
        title: 'MERN Stack Development',
        description: 'Build powerful, scalable web applications using MongoDB, Express.js, React, and Node.js. Full-stack solutions that drive business growth.',
        icon: 'Code',
        features: ['React', 'Node.js', 'MongoDB', 'Express.js', 'REST APIs', 'TypeScript'],
        order: 1,
        isActive: true,
      },
      {
        title: 'Next.js Development',
        description: 'Create lightning-fast, SEO-friendly web applications with Next.js. Server-side rendering and static site generation for optimal performance.',
        icon: 'Globe',
        features: ['Next.js', 'React', 'Server-Side Rendering', 'SEO', 'TypeScript', 'Tailwind CSS'],
        order: 2,
        isActive: true,
      },
      {
        title: 'React Native Apps',
        description: 'Build cross-platform mobile applications with React Native. Native performance with a single codebase for iOS and Android.',
        icon: 'Smartphone',
        features: ['React Native', 'iOS', 'Android', 'JavaScript', 'TypeScript', 'App Store'],
        order: 3,
        isActive: true,
      },
      {
        title: '.NET Development',
        description: 'Enterprise-grade applications using .NET framework. Scalable backend solutions with C# and ASP.NET.',
        icon: 'Server',
        features: ['C#', '.NET', 'ASP.NET', 'SQL Server', 'Azure', 'Web APIs'],
        order: 4,
        isActive: true,
      },
      {
        title: 'AI & Machine Learning',
        description: 'Implement intelligent solutions using PyTorch and TensorFlow. From predictive analytics to natural language processing.',
        icon: 'Bot',
        features: ['Python', 'PyTorch', 'TensorFlow', 'Machine Learning', 'NLP', 'Computer Vision'],
        order: 5,
        isActive: true,
      },
      {
        title: 'Cloud & DevOps',
        description: 'Deploy and manage applications on AWS with CI/CD pipelines. Infrastructure as code and automated deployments.',
        icon: 'Cloud',
        features: ['AWS', 'CI/CD', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
        order: 6,
        isActive: true,
      },
      {
        title: 'Database Solutions',
        description: 'Design and optimize database architecture. From relational databases to NoSQL solutions for modern applications.',
        icon: 'Database',
        features: ['MongoDB', 'PostgreSQL', 'Redis', 'MySQL', 'Database Design', 'Data Migration'],
        order: 7,
        isActive: true,
      },
      {
        title: 'Web Design & UI/UX',
        description: 'Create stunning, user-centric designs. Responsive interfaces that engage users and drive conversions.',
        icon: 'Layers',
        features: ['UI/UX Design', 'Responsive', 'Figma', 'Tailwind CSS', 'Animation', 'Web Design'],
        order: 8,
        isActive: true,
      },
    ];

    const projectsData = [
      {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with real-time inventory management, secure payment processing, and advanced analytics dashboard.',
        techStack: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
        category: 'MERN',
        liveLink: '',
        image: '',
        isFeatured: true,
      },
      {
        title: 'Healthcare Management System',
        description: 'HIPAA-compliant healthcare platform with patient management, appointment scheduling, and telemedicine features.',
        techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
        category: 'Next.js',
        liveLink: '',
        image: '',
        isFeatured: true,
      },
      {
        title: 'AI-Powered Analytics Dashboard',
        description: 'Machine learning powered analytics platform with predictive insights, real-time data visualization, and automated reporting.',
        techStack: ['Python', 'PyTorch', 'React', 'MongoDB', 'TensorFlow'],
        category: 'AI',
        liveLink: '',
        image: '',
        isFeatured: false,
      },
      {
        title: 'Fintech Mobile App',
        description: 'Cross-platform mobile banking application with biometric authentication, real-time transactions, and investment tracking.',
        techStack: ['React Native', 'Node.js', 'MongoDB', 'AWS', 'CI/CD'],
        category: 'Mobile',
        liveLink: '',
        image: '',
        isFeatured: true,
      },
      {
        title: 'Enterprise CRM System',
        description: 'Custom CRM solution for enterprise clients with lead tracking, sales automation, and comprehensive reporting.',
        techStack: ['.NET', 'C#', 'SQL Server', 'Azure', 'React'],
        category: '.NET',
        liveLink: '',
        image: '',
        isFeatured: false,
      },
      {
        title: 'Social Media Analytics Tool',
        description: 'AI-powered social media analytics platform with sentiment analysis, trend prediction, and influencer identification.',
        techStack: ['Python', 'TensorFlow', 'Next.js', 'MongoDB', 'AWS'],
        category: 'AI',
        liveLink: '',
        image: '',
        isFeatured: false,
      },
    ];

    const testimonialsData = [
      {
        name: 'Sarah Johnson',
        company: 'TechCorp Inc.',
        feedback: 'Devverse transformed our outdated systems into a modern, efficient platform. Their expertise in MERN stack helped us scale our operations by 300%. The team was professional, communicative, and delivered ahead of schedule.',
        rating: 5,
        image: '👩‍💼',
      },
      {
        name: 'Michael Chen',
        company: 'StartupXYZ',
        feedback: 'The AI solution they built for us exceeded all expectations. Their team delivered a sophisticated machine learning platform that has become the core of our product. Highly recommend for any AI projects.',
        rating: 5,
        image: '👨‍💻',
      },
      {
        name: 'Emily Davis',
        company: 'HealthTech Solutions',
        feedback: 'Working with Devverse on our healthcare app was exceptional. They understood our HIPAA compliance needs and delivered a secure, scalable solution. The telemedicine features are outstanding.',
        rating: 5,
        image: '👩‍🔬',
      },
      {
        name: 'Robert Wilson',
        company: 'E-Commerce Global',
        feedback: 'Our new e-commerce platform built by Devverse has increased our conversion rate by 150%. The attention to detail and user experience is exceptional. Their AWS expertise made our deployment seamless.',
        rating: 5,
        image: '👨‍🏫',
      },
      {
        name: 'Lisa Anderson',
        company: 'FinanceFlow',
        feedback: 'Devverse built our fintech application using .NET and Azure. The enterprise-grade solution they delivered handles thousands of concurrent users without any issues. Outstanding work!',
        rating: 5,
        image: '👩‍💼',
      },
      {
        name: 'David Park',
        company: 'MobileFirst',
        feedback: 'The React Native app they developed for us has received outstanding reviews on both App Store and Play Store. The team was communicative and incorporated all our feedback throughout the process.',
        rating: 5,
        image: '👨‍🎨',
      },
    ];

   

    await Service.deleteMany({});
    await Service.insertMany(servicesData);

    await Project.deleteMany({});
    await Project.insertMany(projectsData);

    await Testimonial.deleteMany({});
    await Testimonial.insertMany(testimonialsData);

    const siteInfoData = {
      companyName: 'Devverse IT Solution',
      tagline: 'Innovation Hub',
      description: 'Building exceptional digital experiences with cutting-edge technology. We transform ideas into powerful, scalable solutions that drive business growth.',
      address: '123 Tech Avenue, Innovation District\nSan Francisco, CA 94102',
      emails: ['hello@devverse.tech', 'careers@devverse.tech'],
      phones: ['+1 (555) 123-4567'],
      workingHours: [
        { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', closed: false },
        { day: 'Saturday', hours: '10:00 AM - 4:00 PM', closed: false },
        { day: 'Sunday', hours: '', closed: true },
      ],
      socialLinks: [
        { platform: 'github', url: '', enabled: true },
        { platform: 'twitter', url: '', enabled: true },
        { platform: 'linkedin', url: '', enabled: true },
        { platform: 'email', url: 'hello@devverse.tech', enabled: true },
      ],
    };

    await SiteInfo.deleteMany({});
    await SiteInfo.create(siteInfoData);

    return NextResponse.json({
      message: 'Database seeded successfully',
      data: {
        services: servicesData.length,
        projects: projectsData.length,
        testimonials: testimonialsData.length,
        siteInfo: 1,
      },
    }, { status: 200 });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}
