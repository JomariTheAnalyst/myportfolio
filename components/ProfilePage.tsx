// components/ProfilePage.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Layout } from './Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { 
  Github, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  Award, 
  Star,
  Heart,
  ThumbsUp,
  Zap,
  Brain,
  Flame
} from 'lucide-react';
import { ProfileType } from '@prisma/client';

interface ProfilePageProps {
  profileType: ProfileType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

// Mock data - will be replaced with dynamic data from database
const mockData = {
  about: {
    name: "Jomari Roco",
    title: "Senior Software Engineer",
    bio: "Passionate about creating scalable solutions and innovative technologies. With over 5 years of experience in full-stack development, I specialize in building robust applications that solve real-world problems.",
    location: "Philippines",
    email: "roco.jomari29@gmail.com",
    avatar: "/api/placeholder/150/150"
  },
  skills: [
    { name: "React", category: "TECHNICAL", level: 5, yearsOfExp: 4 },
    { name: "Node.js", category: "TECHNICAL", level: 5, yearsOfExp: 4 },
    { name: "Python", category: "TECHNICAL", level: 4, yearsOfExp: 3 },
    { name: "TypeScript", category: "TECHNICAL", level: 5, yearsOfExp: 3 },
    { name: "AWS", category: "TOOLS", level: 4, yearsOfExp: 2 },
    { name: "Docker", category: "TOOLS", level: 4, yearsOfExp: 2 },
    { name: "Leadership", category: "SOFT_SKILLS", level: 4, yearsOfExp: 3 },
    { name: "Communication", category: "SOFT_SKILLS", level: 5, yearsOfExp: 5 },
  ],
  projects: [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and PostgreSQL",
      imageUrl: "/api/placeholder/400/250",
      githubUrl: "https://github.com/example/ecommerce",
      liveUrl: "https://example-ecommerce.com",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      reactions: { LIKE: 15, LOVE: 8, FIRE: 12, CLAP: 6, MIND_BLOWN: 3 }
    },
    {
      id: "2",
      title: "Task Management App",
      description: "Collaborative task management with real-time updates",
      imageUrl: "/api/placeholder/400/250",
      githubUrl: "https://github.com/example/taskapp",
      liveUrl: "https://example-tasks.com",
      tags: ["Next.js", "Socket.io", "MongoDB", "Tailwind"],
      reactions: { LIKE: 22, LOVE: 12, FIRE: 8, CLAP: 15, MIND_BLOWN: 5 }
    }
  ],
  achievements: [
    {
      title: "AWS Certified Solutions Architect",
      description: "Professional level certification for cloud architecture",
      date: "2023-06-15",
      category: "Certification",
      issuer: "Amazon Web Services"
    },
    {
      title: "Best Innovation Award",
      description: "Recognized for developing an AI-powered customer service solution",
      date: "2023-03-20",
      category: "Award",
      issuer: "Tech Company Inc."
    }
  ],
  testimonials: [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "Tech Corp",
      content: "Jomari is an exceptional developer who consistently delivers high-quality solutions. His attention to detail and problem-solving skills are outstanding.",
      rating: 5,
      avatar: "/api/placeholder/60/60"
    },
    {
      name: "Mike Chen",
      role: "Senior Developer",
      company: "StartupXYZ",
      content: "Working with Jomari was a pleasure. He brings both technical expertise and great communication skills to every project.",
      rating: 5,
      avatar: "/api/placeholder/60/60"
    }
  ]
};

const reactionIcons = {
  LIKE: ThumbsUp,
  LOVE: Heart,
  FIRE: Flame,
  CLAP: Star,
  MIND_BLOWN: Brain
};

const reactionColors = {
  LIKE: "text-blue-500",
  LOVE: "text-red-500",
  FIRE: "text-orange-500",
  CLAP: "text-yellow-500",
  MIND_BLOWN: "text-purple-500"
};

export function ProfilePage({ profileType, title, description, icon: Icon, color }: ProfilePageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <Layout title={`${title} - DeepPortfolio`} description={description}>
      {/* Hero Section */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${color}`}>
        <div className="container section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className="mb-6 inline-flex items-center justify-center rounded-full bg-white/20 p-4">
              <Icon className="h-12 w-12" />
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl">
              {title}
            </h1>
            <p className="mx-auto max-w-2xl text-lg opacity-90 sm:text-xl">
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="container section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 lg:grid-cols-3"
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span>About Me</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0">
                  <div className="flex-shrink-0">
                    <img
                      src={mockData.about.avatar}
                      alt={mockData.about.name}
                      className="h-24 w-24 rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{mockData.about.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{mockData.about.title}</p>
                    <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{mockData.about.location}</span>
                      </div>
                    </div>
                    <p className="mt-4 text-gray-700 dark:text-gray-300">
                      {mockData.about.bio}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold">{mockData.projects.length}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Featured Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{mockData.achievements.length}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Achievements</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">5+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Skills & Expertise</h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {['TECHNICAL', 'TOOLS', 'SOFT_SKILLS'].map((category) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>
                      {category === 'TECHNICAL' && 'Technical Skills'}
                      {category === 'TOOLS' && 'Tools & Platforms'}
                      {category === 'SOFT_SKILLS' && 'Soft Skills'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockData.skills
                        .filter((skill) => skill.category === category)
                        .map((skill) => (
                          <div key={skill.name} className="flex items-center justify-between">
                            <span className="font-medium">{skill.name}</span>
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < skill.level
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">
                                {skill.yearsOfExp}y
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {mockData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{project.title}</span>
                    <div className="flex space-x-2">
                      {project.githubUrl && (
                        <Button variant="ghost" size="icon" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button variant="ghost" size="icon" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* Reactions */}
                  <div className="flex items-center space-x-4 text-sm">
                    {Object.entries(project.reactions).map(([type, count]) => {
                      const ReactionIcon = reactionIcons[type as keyof typeof reactionIcons];
                      const colorClass = reactionColors[type as keyof typeof reactionColors];
                      return (
                        <div key={type} className="flex items-center space-x-1">
                          <ReactionIcon className={`h-4 w-4 ${colorClass}`} />
                          <span>{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Achievements</h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {mockData.achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <Award className="h-6 w-6 text-yellow-500" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{achievement.title}</CardTitle>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(achievement.date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{achievement.issuer}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What People Say</h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {mockData.testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className="mb-4 flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="mb-4 text-gray-700 dark:text-gray-300">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

