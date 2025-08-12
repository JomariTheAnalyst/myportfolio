// pages/index.tsx
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { User, Brain, BarChart3, ArrowRight, Sparkles } from 'lucide-react';

const profiles = [
  {
    title: 'Software Engineer',
    href: '/software-engineer',
    icon: User,
    description: 'Full-stack development, system architecture, and scalable solutions',
    color: 'from-blue-500 to-purple-600',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker'],
  },
  {
    title: 'Machine Learning Engineer',
    href: '/machine-learning-engineer',
    icon: Brain,
    description: 'AI/ML models, deep learning, and intelligent systems',
    color: 'from-green-500 to-teal-600',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'MLOps', 'Computer Vision'],
  },
  {
    title: 'Data Analyst',
    href: '/data-analyst',
    icon: BarChart3,
    description: 'Data visualization, business intelligence, and insights',
    color: 'from-orange-500 to-red-600',
    skills: ['SQL', 'Python', 'Tableau', 'Power BI', 'Statistics'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function HomePage() {
  return (
    <Layout
      title="DeepPortfolio - Multi-Disciplinary Tech Professional"
      description="Explore my expertise across software engineering, machine learning, and data analysis through interactive portfolio experiences."
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white dark:from-black dark:via-gray-900 dark:to-black">
        <div className="container section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 inline-flex items-center space-x-2 rounded-full bg-black/5 px-4 py-2 text-sm font-medium dark:bg-white/5"
            >
              <Sparkles className="h-4 w-4" />
              <span>Welcome to DeepPortfolio</span>
            </motion.div>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="gradient-text">Multi-Disciplinary</span>
              <br />
              <span className="text-black dark:text-white">Tech Professional</span>
            </h1>
            
            <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-400 sm:text-xl">
              Explore my expertise across software engineering, machine learning, and data analysis 
              through interactive portfolio experiences powered by cutting-edge technology.
            </p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
            >
              <Button size="lg" asChild>
                <Link href="/software-engineer">
                  Start Exploring
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/resume">View Resume</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-600/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-gradient-to-br from-green-400/20 to-teal-600/20 blur-3xl" />
        </div>
      </section>

      {/* Profiles Section */}
      <section className="container section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
          >
            Choose Your Journey
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Dive deep into specialized portfolios tailored for each domain of expertise
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-3"
        >
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <motion.div key={profile.href} variants={itemVariants}>
                <Card className="group h-full cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <Link href={profile.href}>
                    <CardHeader className="text-center">
                      <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${profile.color}`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{profile.title}</CardTitle>
                      <CardDescription className="text-base">
                        {profile.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {profile.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex items-center justify-center text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        Explore Profile
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Interactive Portfolio Features
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Experience a new level of portfolio interaction with cutting-edge technology
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: '3D Interactive Elements',
                description: 'Immersive 3D visualizations and interactive components',
                icon: '🎯',
              },
              {
                title: 'AI Assistant',
                description: 'Local AI-powered assistant to answer questions about my work',
                icon: '🤖',
              },
              {
                title: 'GitHub Integration',
                description: 'Real-time repository data and contribution visualizations',
                icon: '📊',
              },
              {
                title: 'Dynamic Content',
                description: 'Admin-managed content with real-time updates',
                icon: '⚡',
              },
              {
                title: 'Visitor Reactions',
                description: 'Interactive feedback system for projects and content',
                icon: '💝',
              },
              {
                title: 'Public Roadmap',
                description: 'Transparent project planning and progress tracking',
                icon: '🗺️',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

