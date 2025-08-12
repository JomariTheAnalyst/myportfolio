// pages/resume.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Download, 
  Filter, 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Calendar,
  Building,
  GraduationCap,
  Award,
  Code,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

// Mock resume data - would be fetched from database in real implementation
const resumeData = {
  personal: {
    name: 'Jomari Roco',
    title: 'Multi-Disciplinary Tech Professional',
    email: 'roco.jomari29@gmail.com',
    phone: '+63 XXX XXX XXXX',
    location: 'Philippines',
    website: 'https://deepportfolio.vercel.app',
    summary: 'Passionate multi-disciplinary tech professional with 5+ years of experience in software engineering, machine learning, and data analysis. Proven track record of delivering scalable solutions and leading development teams.',
  },
  experience: [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Tech Innovations Inc.',
      location: 'Remote',
      startDate: '2022-01',
      endDate: null,
      current: true,
      description: 'Lead full-stack development of enterprise applications serving 100K+ users. Architect scalable systems using React, Node.js, and AWS.',
      achievements: [
        'Reduced application load time by 40% through optimization',
        'Led team of 5 developers in agile environment',
        'Implemented CI/CD pipeline reducing deployment time by 60%',
      ],
      skills: ['React', 'Node.js', 'AWS', 'TypeScript', 'PostgreSQL'],
    },
    {
      id: '2',
      title: 'Machine Learning Engineer',
      company: 'AI Solutions Corp',
      location: 'Hybrid',
      startDate: '2021-03',
      endDate: '2022-01',
      current: false,
      description: 'Developed and deployed ML models for business intelligence and automation. Specialized in computer vision and NLP applications.',
      achievements: [
        'Built recommendation system improving user engagement by 35%',
        'Deployed ML models serving 1M+ predictions daily',
        'Reduced model training time by 50% through optimization',
      ],
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Docker', 'Kubernetes'],
    },
    {
      id: '3',
      title: 'Data Analyst',
      company: 'Analytics Pro Ltd',
      location: 'On-site',
      startDate: '2019-06',
      endDate: '2021-03',
      current: false,
      description: 'Created data pipelines and interactive dashboards for business intelligence. Analyzed large datasets to drive strategic decisions.',
      achievements: [
        'Built automated reporting system saving 20 hours/week',
        'Identified cost-saving opportunities worth $500K annually',
        'Created executive dashboards used by C-level management',
      ],
      skills: ['SQL', 'Python', 'Tableau', 'Power BI', 'Excel'],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'STI College',
      location: 'Philippines',
      startDate: '2015',
      endDate: '2019',
      gpa: '3.8/4.0',
      achievements: [
        'Magna Cum Laude',
        'Best Thesis Award',
        'Dean\'s List (6 semesters)',
      ],
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Solutions Architect - Professional',
      issuer: 'Amazon Web Services',
      date: '2023-06',
      credentialId: 'AWS-PSA-12345',
    },
    {
      name: 'TensorFlow Developer Certificate',
      issuer: 'Google',
      date: '2023-04',
      credentialId: 'TF-DEV-67890',
    },
    {
      name: 'Microsoft Certified: Data Analyst Associate',
      issuer: 'Microsoft',
      date: '2023-02',
      credentialId: 'MS-DA-54321',
    },
  ],
  skills: {
    technical: ['React', 'Node.js', 'Python', 'TypeScript', 'SQL', 'TensorFlow', 'AWS'],
    tools: ['Docker', 'Kubernetes', 'Git', 'Tableau', 'Figma', 'Jira'],
    soft: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration'],
  },
};

export default function ResumePage() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [expandedExperience, setExpandedExperience] = useState<string[]>([]);

  const toggleSkillFilter = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const toggleExperience = (id: string) => {
    setExpandedExperience(prev =>
      prev.includes(id)
        ? prev.filter(expId => expId !== id)
        : [...prev, id]
    );
  };

  const filteredExperience = selectedSkills.length > 0
    ? resumeData.experience.filter(exp =>
        exp.skills.some(skill => selectedSkills.includes(skill))
      )
    : resumeData.experience;

  const allSkills = [
    ...resumeData.skills.technical,
    ...resumeData.skills.tools,
  ];

  return (
    <Layout
      title="Interactive Resume - DeepPortfolio"
      description="Explore my professional experience, education, and skills through an interactive resume interface."
    >
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-black">
        <div className="container section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Interactive Resume
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Filter by skills and explore my professional journey in detail
            </p>
            <Button className="mb-8">
              <Download className="mr-2 h-4 w-4" />
              Download PDF Resume
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Personal Info */}
      <section className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="mb-8">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="text-2xl">{resumeData.personal.name}</CardTitle>
                  <CardDescription className="text-lg mt-1">
                    {resumeData.personal.title}
                  </CardDescription>
                </div>
                <div className="mt-4 md:mt-0 flex flex-col space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>{resumeData.personal.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{resumeData.personal.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Globe className="h-4 w-4" />
                    <a href={resumeData.personal.website} className="hover:underline">
                      Portfolio Website
                    </a>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300">
                {resumeData.personal.summary}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Skills Filter */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Filter className="h-5 w-5" />
              <h2 className="text-xl font-semibold">Filter by Skills</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {allSkills.map(skill => (
                <button
                  key={skill}
                  onClick={() => toggleSkillFilter(skill)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedSkills.includes(skill)
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {skill}
                </button>
              ))}
              {selectedSkills.length > 0 && (
                <button
                  onClick={() => setSelectedSkills([])}
                  className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900 dark:text-red-300"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold mb-8">Professional Experience</h2>
          <div className="space-y-6">
            {filteredExperience.map((exp, index) => {
              const isExpanded = expandedExperience.includes(exp.id);
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="flex items-center space-x-2">
                            <Building className="h-5 w-5" />
                            <span>{exp.title}</span>
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {exp.company} • {exp.location}
                          </CardDescription>
                          <div className="flex items-center space-x-2 mt-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            <span>
                              {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleExperience(exp.id)}
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 dark:text-gray-300 mb-4">
                        {exp.description}
                      </p>
                      
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="mb-4">
                            <h4 className="font-semibold mb-2">Key Achievements:</h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                              {exp.achievements.map((achievement, i) => (
                                <li key={i}>{achievement}</li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map(skill => (
                          <Badge
                            key={skill}
                            variant={selectedSkills.includes(skill) ? 'default' : 'secondary'}
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Education & Certifications */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container py-12">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <GraduationCap className="h-6 w-6" />
                <span>Education</span>
              </h2>
              {resumeData.education.map((edu, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{edu.degree}</CardTitle>
                    <CardDescription>
                      {edu.school} • {edu.location}
                    </CardDescription>
                    <div className="text-sm text-gray-500">
                      {edu.startDate} - {edu.endDate} • GPA: {edu.gpa}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                      {edu.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <Award className="h-6 w-6" />
                <span>Certifications</span>
              </h2>
              <div className="space-y-4">
                {resumeData.certifications.map((cert, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{cert.name}</CardTitle>
                      <CardDescription>{cert.issuer}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm">
                        <span>Issued: {cert.date}</span>
                        <span className="text-gray-500">ID: {cert.credentialId}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Summary */}
      <section className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center space-x-2">
            <Code className="h-6 w-6" />
            <span>Skills Summary</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Technical Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.technical.map(skill => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tools & Platforms</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.tools.map(skill => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Soft Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.soft.map(skill => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}

