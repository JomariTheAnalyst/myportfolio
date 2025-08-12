// prisma/seed.ts
import { PrismaClient, ProfileType, SkillType, ProjectStatus, RoadmapStatus, ReactionType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create Owner
  const owner = await prisma.owner.upsert({
    where: { email: 'roco.jomari29@gmail.com' },
    update: {},
    create: {
      name: 'Jomari Roco',
      email: 'roco.jomari29@gmail.com',
      bio: 'Multi-disciplinary tech professional with expertise in software engineering, machine learning, and data analysis. Passionate about creating innovative solutions that solve real-world problems.',
      location: 'Philippines',
      website: 'https://deepportfolio.vercel.app',
      githubUrl: 'https://github.com/JomariTheAnalyst',
      linkedinUrl: 'https://linkedin.com/in/jomari-analyst',
      twitterUrl: 'https://twitter.com/jomari_analyst',
      avatar: '/images/avatar.jpg',
    },
  });

  console.log('✅ Owner created');

  // Create Profiles
  const softwareProfile = await prisma.profile.upsert({
    where: { id: 'software-engineer-profile' },
    update: {},
    create: {
      id: 'software-engineer-profile',
      type: ProfileType.SOFTWARE_ENGINEER,
      title: 'Senior Software Engineer',
      description: 'Full-stack development, system architecture, and scalable solutions',
      isActive: true,
      ownerId: owner.id,
    },
  });

  const mlProfile = await prisma.profile.upsert({
    where: { id: 'ml-engineer-profile' },
    update: {},
    create: {
      id: 'ml-engineer-profile',
      type: ProfileType.MACHINE_LEARNING_ENGINEER,
      title: 'Machine Learning Engineer',
      description: 'AI/ML models, deep learning, and intelligent systems',
      isActive: true,
      ownerId: owner.id,
    },
  });

  const dataProfile = await prisma.profile.upsert({
    where: { id: 'data-analyst-profile' },
    update: {},
    create: {
      id: 'data-analyst-profile',
      type: ProfileType.DATA_ANALYST,
      title: 'Data Analyst',
      description: 'Data visualization, business intelligence, and insights',
      isActive: true,
      ownerId: owner.id,
    },
  });

  console.log('✅ Profiles created');

  // Create Skills for Software Engineer
  const softwareSkills = [
    { name: 'React', category: SkillType.TECHNICAL, level: 5, yearsOfExp: 4, description: 'Advanced React development with hooks, context, and performance optimization' },
    { name: 'Node.js', category: SkillType.TECHNICAL, level: 5, yearsOfExp: 4, description: 'Backend development with Express, APIs, and microservices' },
    { name: 'TypeScript', category: SkillType.TECHNICAL, level: 5, yearsOfExp: 3, description: 'Type-safe JavaScript development for large-scale applications' },
    { name: 'Python', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 3, description: 'Backend development, automation, and data processing' },
    { name: 'PostgreSQL', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 3, description: 'Database design, optimization, and complex queries' },
    { name: 'AWS', category: SkillType.TOOLS, level: 4, yearsOfExp: 2, description: 'Cloud infrastructure, deployment, and serverless architecture' },
    { name: 'Docker', category: SkillType.TOOLS, level: 4, yearsOfExp: 2, description: 'Containerization and deployment automation' },
    { name: 'Git', category: SkillType.TOOLS, level: 5, yearsOfExp: 5, description: 'Version control, branching strategies, and collaboration' },
    { name: 'Leadership', category: SkillType.SOFT_SKILLS, level: 4, yearsOfExp: 3, description: 'Team leadership and project management' },
    { name: 'Communication', category: SkillType.SOFT_SKILLS, level: 5, yearsOfExp: 5, description: 'Technical communication and stakeholder management' },
  ];

  for (const skill of softwareSkills) {
    await prisma.skill.create({
      data: {
        ...skill,
        profileId: softwareProfile.id,
      },
    });
  }

  // Create Skills for ML Engineer
  const mlSkills = [
    { name: 'TensorFlow', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 3, description: 'Deep learning model development and deployment' },
    { name: 'PyTorch', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 2, description: 'Neural network research and prototyping' },
    { name: 'Scikit-learn', category: SkillType.TECHNICAL, level: 5, yearsOfExp: 4, description: 'Classical machine learning algorithms and preprocessing' },
    { name: 'Python', category: SkillType.TECHNICAL, level: 5, yearsOfExp: 4, description: 'Data science, ML pipelines, and automation' },
    { name: 'Computer Vision', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 2, description: 'Image processing and object detection' },
    { name: 'MLOps', category: SkillType.TOOLS, level: 3, yearsOfExp: 2, description: 'Model deployment and monitoring pipelines' },
    { name: 'Jupyter', category: SkillType.TOOLS, level: 5, yearsOfExp: 4, description: 'Interactive development and data exploration' },
    { name: 'AWS SageMaker', category: SkillType.TOOLS, level: 3, yearsOfExp: 1, description: 'Cloud-based ML model training and deployment' },
    { name: 'Research', category: SkillType.SOFT_SKILLS, level: 5, yearsOfExp: 4, description: 'Literature review and experimental design' },
    { name: 'Problem Solving', category: SkillType.SOFT_SKILLS, level: 5, yearsOfExp: 5, description: 'Complex problem decomposition and solution design' },
  ];

  for (const skill of mlSkills) {
    await prisma.skill.create({
      data: {
        ...skill,
        profileId: mlProfile.id,
      },
    });
  }

  // Create Skills for Data Analyst
  const dataSkills = [
    { name: 'SQL', category: SkillType.TECHNICAL, level: 5, yearsOfExp: 4, description: 'Complex queries, optimization, and database design' },
    { name: 'Python', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 3, description: 'Data analysis with pandas, numpy, and matplotlib' },
    { name: 'R', category: SkillType.TECHNICAL, level: 3, yearsOfExp: 2, description: 'Statistical analysis and data visualization' },
    { name: 'Statistics', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 4, description: 'Descriptive and inferential statistics' },
    { name: 'Data Modeling', category: SkillType.TECHNICAL, level: 4, yearsOfExp: 3, description: 'Dimensional modeling and data warehouse design' },
    { name: 'Tableau', category: SkillType.TOOLS, level: 4, yearsOfExp: 3, description: 'Interactive dashboards and data visualization' },
    { name: 'Power BI', category: SkillType.TOOLS, level: 4, yearsOfExp: 2, description: 'Business intelligence and reporting' },
    { name: 'Excel', category: SkillType.TOOLS, level: 5, yearsOfExp: 5, description: 'Advanced formulas, pivot tables, and VBA' },
    { name: 'Business Acumen', category: SkillType.SOFT_SKILLS, level: 4, yearsOfExp: 4, description: 'Understanding business requirements and KPIs' },
    { name: 'Storytelling', category: SkillType.SOFT_SKILLS, level: 4, yearsOfExp: 3, description: 'Data storytelling and presentation skills' },
  ];

  for (const skill of dataSkills) {
    await prisma.skill.create({
      data: {
        ...skill,
        profileId: dataProfile.id,
      },
    });
  }

  console.log('✅ Skills created');

  // Create Projects
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, inventory management, and admin dashboard.',
      content: 'A comprehensive e-commerce platform built with modern web technologies...',
      status: ProjectStatus.PUBLISHED,
      featured: true,
      startDate: new Date('2023-01-15'),
      endDate: new Date('2023-06-30'),
      githubUrl: 'https://github.com/JomariTheAnalyst/ecommerce-platform',
      liveUrl: 'https://ecommerce-demo.vercel.app',
      imageUrl: '/images/projects/ecommerce.jpg',
      tags: JSON.stringify(['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS']),
      profileId: softwareProfile.id,
    },
    {
      title: 'AI-Powered Task Manager',
      description: 'Intelligent task management application with ML-powered priority suggestions and natural language processing for task creation.',
      content: 'An innovative task management solution that leverages AI...',
      status: ProjectStatus.PUBLISHED,
      featured: true,
      startDate: new Date('2023-07-01'),
      endDate: new Date('2023-11-15'),
      githubUrl: 'https://github.com/JomariTheAnalyst/ai-task-manager',
      liveUrl: 'https://ai-tasks.vercel.app',
      imageUrl: '/images/projects/ai-tasks.jpg',
      tags: JSON.stringify(['Next.js', 'TensorFlow.js', 'OpenAI', 'MongoDB', 'Socket.io']),
      profileId: mlProfile.id,
    },
    {
      title: 'Sales Analytics Dashboard',
      description: 'Interactive dashboard for sales performance analysis with real-time data visualization and predictive analytics.',
      content: 'A comprehensive analytics dashboard that provides insights...',
      status: ProjectStatus.PUBLISHED,
      featured: true,
      startDate: new Date('2023-03-01'),
      endDate: new Date('2023-08-30'),
      githubUrl: 'https://github.com/JomariTheAnalyst/sales-dashboard',
      liveUrl: 'https://sales-analytics.vercel.app',
      imageUrl: '/images/projects/sales-dashboard.jpg',
      tags: JSON.stringify(['Python', 'Streamlit', 'Plotly', 'PostgreSQL', 'Pandas']),
      profileId: dataProfile.id,
    },
  ];

  const createdProjects = [];
  for (const project of projects) {
    const createdProject = await prisma.project.create({
      data: project,
    });
    createdProjects.push(createdProject);
  }

  console.log('✅ Projects created');

  // Create Achievements
  const achievements = [
    {
      title: 'AWS Certified Solutions Architect',
      description: 'Professional level certification demonstrating expertise in designing distributed systems on AWS.',
      date: new Date('2023-06-15'),
      category: 'Certification',
      issuer: 'Amazon Web Services',
      url: 'https://aws.amazon.com/certification/',
      profileId: softwareProfile.id,
    },
    {
      title: 'TensorFlow Developer Certificate',
      description: 'Certification demonstrating proficiency in building and training neural networks using TensorFlow.',
      date: new Date('2023-04-20'),
      category: 'Certification',
      issuer: 'Google',
      url: 'https://www.tensorflow.org/certificate',
      profileId: mlProfile.id,
    },
    {
      title: 'Microsoft Certified: Data Analyst Associate',
      description: 'Certification validating skills in data analysis and visualization using Microsoft Power BI.',
      date: new Date('2023-02-10'),
      category: 'Certification',
      issuer: 'Microsoft',
      url: 'https://docs.microsoft.com/en-us/learn/certifications/data-analyst-associate/',
      profileId: dataProfile.id,
    },
    {
      title: 'Best Innovation Award',
      description: 'Recognized for developing an AI-powered customer service solution that improved response time by 60%.',
      date: new Date('2023-03-20'),
      category: 'Award',
      issuer: 'Tech Company Inc.',
      profileId: softwareProfile.id,
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.create({
      data: achievement,
    });
  }

  console.log('✅ Achievements created');

  // Create Testimonials
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Corp',
      content: 'Jomari is an exceptional developer who consistently delivers high-quality solutions. His attention to detail and problem-solving skills are outstanding.',
      rating: 5,
      avatar: '/images/testimonials/sarah.jpg',
      profileId: softwareProfile.id,
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Data Science Lead',
      company: 'AI Innovations',
      content: 'Working with Jomari on ML projects has been incredible. His deep understanding of both theory and practical implementation is impressive.',
      rating: 5,
      avatar: '/images/testimonials/michael.jpg',
      profileId: mlProfile.id,
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Business Intelligence Director',
      company: 'Analytics Pro',
      content: 'Jomari transformed our data analysis capabilities. His insights and visualizations have driven significant business improvements.',
      rating: 5,
      avatar: '/images/testimonials/lisa.jpg',
      profileId: dataProfile.id,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial,
    });
  }

  console.log('✅ Testimonials created');

  // Create Roadmap Items
  const roadmapItems = [
    {
      title: 'Advanced React Native App',
      description: 'Cross-platform mobile application with offline capabilities',
      status: RoadmapStatus.UPCOMING,
      priority: 5,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-04-30'),
      progress: 0,
    },
    {
      title: 'MLOps Pipeline Implementation',
      description: 'Automated ML model deployment and monitoring system',
      status: RoadmapStatus.IN_PROGRESS,
      priority: 4,
      startDate: new Date('2023-11-01'),
      endDate: new Date('2024-02-28'),
      progress: 65,
    },
    {
      title: 'Real-time Analytics Platform',
      description: 'Streaming data analytics with live dashboards',
      status: RoadmapStatus.COMPLETED,
      priority: 5,
      startDate: new Date('2023-06-01'),
      endDate: new Date('2023-10-31'),
      progress: 100,
      projectId: createdProjects[2].id,
    },
  ];

  for (const item of roadmapItems) {
    await prisma.roadmapItem.create({
      data: item,
    });
  }

  console.log('✅ Roadmap items created');

  // Create FAQs
  const faqs = [
    {
      question: 'What technologies do you specialize in?',
      answer: 'I specialize in full-stack web development with React/Next.js, Node.js, Python, and cloud technologies like AWS. For ML, I work with TensorFlow, PyTorch, and scikit-learn. For data analysis, I use SQL, Python, Tableau, and Power BI.',
      category: 'Technical',
      order: 1,
    },
    {
      question: 'How many years of experience do you have?',
      answer: 'I have over 5 years of professional experience in software development, with 3+ years specifically in machine learning and data analysis.',
      category: 'Experience',
      order: 2,
    },
    {
      question: 'Do you work on freelance projects?',
      answer: 'Yes, I am available for freelance projects and consulting work. Please reach out through the contact form or email to discuss your requirements.',
      category: 'Availability',
      order: 3,
    },
    {
      question: 'What is your preferred development methodology?',
      answer: 'I prefer Agile methodologies with regular sprints, continuous integration, and test-driven development. I believe in iterative development and close collaboration with stakeholders.',
      category: 'Process',
      order: 4,
    },
  ];

  for (const faq of faqs) {
    await prisma.fAQ.create({
      data: faq,
    });
  }

  console.log('✅ FAQs created');

  // Create AI Knowledge Base
  const aiKnowledge = [
    {
      keyword: 'skills',
      response: 'I have expertise in software engineering (React, Node.js, Python), machine learning (TensorFlow, PyTorch, scikit-learn), and data analysis (SQL, Tableau, Power BI). I also have strong soft skills in leadership and communication.',
      category: 'Skills',
      weight: 1.0,
    },
    {
      keyword: 'experience',
      response: 'I have over 5 years of professional experience in software development, with specialized experience in machine learning and data analysis. I have worked on various projects from e-commerce platforms to AI-powered applications.',
      category: 'Experience',
      weight: 1.0,
    },
    {
      keyword: 'projects',
      response: 'Some of my notable projects include an e-commerce platform built with React and Node.js, an AI-powered task manager using machine learning, and a sales analytics dashboard with real-time visualizations.',
      category: 'Projects',
      weight: 1.0,
    },
    {
      keyword: 'contact',
      response: 'You can reach me at roco.jomari29@gmail.com or connect with me on LinkedIn. I am available for freelance projects and consulting opportunities.',
      category: 'Contact',
      weight: 1.0,
    },
    {
      keyword: 'education',
      response: 'I have a strong educational background in computer science and have earned several professional certifications including AWS Solutions Architect, TensorFlow Developer Certificate, and Microsoft Data Analyst Associate.',
      category: 'Education',
      weight: 1.0,
    },
  ];

  for (const knowledge of aiKnowledge) {
    await prisma.aIKnowledge.create({
      data: knowledge,
    });
  }

  console.log('✅ AI Knowledge base created');

  // Add some sample reactions to projects
  const reactionTypes = [ReactionType.LIKE, ReactionType.LOVE, ReactionType.FIRE, ReactionType.CLAP, ReactionType.MIND_BLOWN];
  
  for (const project of createdProjects) {
    for (let i = 0; i < 20; i++) {
      const randomReaction = reactionTypes[Math.floor(Math.random() * reactionTypes.length)];
      try {
        await prisma.reaction.create({
          data: {
            type: randomReaction,
            projectId: project.id,
            ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
            userAgent: 'Mozilla/5.0 (Sample User Agent)',
          },
        });
      } catch (error) {
        // Skip duplicate reactions (same IP + project + type)
        continue;
      }
    }
  }

  console.log('✅ Sample reactions created');

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

