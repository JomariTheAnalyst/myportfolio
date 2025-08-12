// pages/roadmap.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { 
  Clock, 
  CheckCircle, 
  Circle, 
  PlayCircle, 
  Calendar,
  Target,
  TrendingUp,
  Filter,
  Star
} from 'lucide-react';

// Mock roadmap data - would be fetched from database in real implementation
const roadmapData = [
  {
    id: '1',
    title: 'Advanced React Native App',
    description: 'Cross-platform mobile application with offline capabilities, push notifications, and real-time synchronization.',
    status: 'UPCOMING',
    priority: 5,
    startDate: '2024-01-15',
    endDate: '2024-04-30',
    progress: 0,
    category: 'Mobile Development',
    tags: ['React Native', 'TypeScript', 'Firebase', 'Offline-first'],
    estimatedHours: 320,
  },
  {
    id: '2',
    title: 'AI-Powered Code Review Tool',
    description: 'Machine learning system that automatically reviews code for best practices, security vulnerabilities, and performance issues.',
    status: 'UPCOMING',
    priority: 4,
    startDate: '2024-02-01',
    endDate: '2024-05-15',
    progress: 0,
    category: 'Machine Learning',
    tags: ['Python', 'TensorFlow', 'NLP', 'DevOps'],
    estimatedHours: 280,
  },
  {
    id: '3',
    title: 'MLOps Pipeline Implementation',
    description: 'Automated ML model deployment and monitoring system with A/B testing capabilities and performance tracking.',
    status: 'IN_PROGRESS',
    priority: 4,
    startDate: '2023-11-01',
    endDate: '2024-02-28',
    progress: 65,
    category: 'MLOps',
    tags: ['Docker', 'Kubernetes', 'MLflow', 'Prometheus'],
    estimatedHours: 200,
  },
  {
    id: '4',
    title: 'Blockchain-based Portfolio Tracker',
    description: 'Decentralized application for tracking cryptocurrency portfolios with DeFi integration and yield farming analytics.',
    status: 'IN_PROGRESS',
    priority: 3,
    startDate: '2023-12-01',
    endDate: '2024-03-15',
    progress: 30,
    category: 'Blockchain',
    tags: ['Solidity', 'Web3.js', 'React', 'Ethereum'],
    estimatedHours: 240,
  },
  {
    id: '5',
    title: 'Real-time Analytics Platform',
    description: 'Streaming data analytics platform with live dashboards, alerting system, and predictive analytics capabilities.',
    status: 'COMPLETED',
    priority: 5,
    startDate: '2023-06-01',
    endDate: '2023-10-31',
    progress: 100,
    category: 'Data Analytics',
    tags: ['Apache Kafka', 'Spark', 'Elasticsearch', 'Kibana'],
    estimatedHours: 360,
    completedDate: '2023-10-31',
  },
  {
    id: '6',
    title: 'Microservices Architecture Migration',
    description: 'Migration of monolithic application to microservices architecture with service mesh and observability.',
    status: 'COMPLETED',
    priority: 4,
    startDate: '2023-03-01',
    endDate: '2023-08-15',
    progress: 100,
    category: 'System Architecture',
    tags: ['Docker', 'Kubernetes', 'Istio', 'Grafana'],
    estimatedHours: 400,
    completedDate: '2023-08-15',
  },
];

const statusConfig = {
  UPCOMING: {
    icon: Circle,
    color: 'text-gray-500',
    bgColor: 'bg-gray-100 dark:bg-gray-800',
    label: 'Upcoming',
  },
  IN_PROGRESS: {
    icon: PlayCircle,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100 dark:bg-blue-900',
    label: 'In Progress',
  },
  COMPLETED: {
    icon: CheckCircle,
    color: 'text-green-500',
    bgColor: 'bg-green-100 dark:bg-green-900',
    label: 'Completed',
  },
};

const priorityColors = {
  5: 'bg-red-500',
  4: 'bg-orange-500',
  3: 'bg-yellow-500',
  2: 'bg-blue-500',
  1: 'bg-gray-500',
};

export default function RoadmapPage() {
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredItems = roadmapData.filter(item => {
    const statusMatch = selectedStatus === 'ALL' || item.status === selectedStatus;
    const categoryMatch = selectedCategory === 'ALL' || item.category === selectedCategory;
    return statusMatch && categoryMatch;
  });

  const categories = ['ALL', ...Array.from(new Set(roadmapData.map(item => item.category)))];
  const statuses = ['ALL', 'UPCOMING', 'IN_PROGRESS', 'COMPLETED'];

  const stats = {
    total: roadmapData.length,
    completed: roadmapData.filter(item => item.status === 'COMPLETED').length,
    inProgress: roadmapData.filter(item => item.status === 'IN_PROGRESS').length,
    upcoming: roadmapData.filter(item => item.status === 'UPCOMING').length,
  };

  return (
    <Layout
      title="Public Roadmap - DeepPortfolio"
      description="Transparent project planning and progress tracking for upcoming features and improvements."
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
            <div className="mb-4 inline-flex items-center space-x-2 rounded-full bg-black/5 px-4 py-2 text-sm font-medium dark:bg-white/5">
              <Target className="h-4 w-4" />
              <span>Public Roadmap</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Project Roadmap
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Transparent planning and progress tracking for upcoming projects and features
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Total Projects
                  </p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <Target className="h-8 w-8 text-gray-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Completed
                  </p>
                  <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    In Progress
                  </p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <PlayCircle className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Upcoming
                  </p>
                  <p className="text-2xl font-bold text-gray-600">{stats.upcoming}</p>
                </div>
                <Circle className="h-8 w-8 text-gray-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Filter className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Filters</h2>
            </div>
            
            <div className="space-y-4">
              {/* Status Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <div className="flex flex-wrap gap-2">
                  {statuses.map(status => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedStatus === status
                          ? 'bg-black text-white dark:bg-white dark:text-black'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                      }`}
                    >
                      {status === 'ALL' ? 'All Status' : statusConfig[status as keyof typeof statusConfig]?.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-black text-white dark:bg-white dark:text-black'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                      }`}
                    >
                      {category === 'ALL' ? 'All Categories' : category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Roadmap Items */}
      <section className="container py-12">
        <div className="space-y-6">
          {filteredItems.map((item, index) => {
            const StatusIcon = statusConfig[item.status as keyof typeof statusConfig].icon;
            const statusColor = statusConfig[item.status as keyof typeof statusConfig].color;
            const statusBg = statusConfig[item.status as keyof typeof statusConfig].bgColor;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <StatusIcon className={`h-5 w-5 ${statusColor}`} />
                          <Badge variant="secondary" className={statusBg}>
                            {statusConfig[item.status as keyof typeof statusConfig].label}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            {Array.from({ length: item.priority }).map((_, i) => (
                              <Star key={i} className={`h-3 w-3 fill-current ${priorityColors[item.priority as keyof typeof priorityColors]} text-white`} />
                            ))}
                          </div>
                        </div>
                        <CardTitle className="text-xl">{item.title}</CardTitle>
                        <CardDescription className="mt-2">
                          {item.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {item.startDate} - {item.endDate}
                            {item.completedDate && ` (Completed: ${item.completedDate})`}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                          <Clock className="h-4 w-4" />
                          <span>{item.estimatedHours} estimated hours</span>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Category:</span> {item.category}
                        </div>
                      </div>
                      
                      <div>
                        {item.status === 'IN_PROGRESS' && (
                          <div className="mb-3">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{item.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                              <motion.div
                                className="bg-blue-500 h-2 rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.progress}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                              />
                            </div>
                          </div>
                        )}
                        
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-500 dark:text-gray-400">
              <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No projects match the selected filters</p>
              <p className="text-sm mt-2">Try adjusting your filter criteria</p>
            </div>
          </motion.div>
        )}
      </section>

      {/* Call to Action */}
      <section className="bg-gray-50 dark:bg-gray-900/50">
        <div className="container py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold mb-4">Have a Project Idea?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new projects and opportunities. 
              If you have an interesting challenge or collaboration in mind, let's talk!
            </p>
            <Button asChild>
              <a href="mailto:roco.jomari29@gmail.com">
                <TrendingUp className="mr-2 h-4 w-4" />
                Suggest a Project
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

