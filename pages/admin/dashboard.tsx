// pages/admin/dashboard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  LayoutDashboard, 
  FileText, 
  Award, 
  Wrench, 
  MessageSquare, 
  HelpCircle, 
  Map, 
  BarChart3,
  Users,
  Settings,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import toast from 'react-hot-toast';

const dashboardItems = [
  {
    title: 'Projects',
    description: 'Manage portfolio projects',
    icon: FileText,
    href: '/admin/projects',
    color: 'from-blue-500 to-blue-600',
    count: '12',
  },
  {
    title: 'Achievements',
    description: 'Add and edit achievements',
    icon: Award,
    href: '/admin/achievements',
    color: 'from-yellow-500 to-yellow-600',
    count: '8',
  },
  {
    title: 'Skills',
    description: 'Update technical skills',
    icon: Wrench,
    href: '/admin/skills',
    color: 'from-green-500 to-green-600',
    count: '24',
  },
  {
    title: 'Testimonials',
    description: 'Manage client testimonials',
    icon: MessageSquare,
    href: '/admin/testimonials',
    color: 'from-purple-500 to-purple-600',
    count: '6',
  },
  {
    title: 'FAQ',
    description: 'Update frequently asked questions',
    icon: HelpCircle,
    href: '/admin/faq',
    color: 'from-indigo-500 to-indigo-600',
    count: '15',
  },
  {
    title: 'Roadmap',
    description: 'Plan future projects',
    icon: Map,
    href: '/admin/roadmap',
    color: 'from-red-500 to-red-600',
    count: '5',
  },
  {
    title: 'Analytics',
    description: 'View visitor statistics',
    icon: BarChart3,
    href: '/admin/analytics',
    color: 'from-orange-500 to-orange-600',
    count: '1.2k',
  },
  {
    title: 'Media',
    description: 'Manage uploaded files',
    icon: Users,
    href: '/admin/media',
    color: 'from-teal-500 to-teal-600',
    count: '45',
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      if (response.ok) {
        toast.success('Logged out successfully');
        router.push('/admin/login');
      } else {
        toast.error('Logout failed');
      }
    } catch (error) {
      toast.error('An error occurred during logout');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-black shadow-sm border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <LayoutDashboard className="h-8 w-8" />
              <h1 className="text-xl font-semibold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <Link href="/">
                  View Portfolio
                </Link>
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Welcome back!
            </h2>
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              Manage your portfolio content and settings from here.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Total Projects
                    </p>
                    <p className="text-2xl font-bold">12</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Page Views
                    </p>
                    <p className="text-2xl font-bold">1,234</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Reactions
                    </p>
                    <p className="text-2xl font-bold">456</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Skills
                    </p>
                    <p className="text-2xl font-bold">24</p>
                  </div>
                  <Wrench className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dashboard Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {dashboardItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <Link href={item.href}>
                      <CardHeader className="pb-3">
                        <div className={`mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${item.color}`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold">{item.count}</span>
                          <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            Manage →
                          </span>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest updates to your portfolio content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: 'Updated project', item: 'E-Commerce Platform', time: '2 hours ago' },
                    { action: 'Added achievement', item: 'AWS Certification', time: '1 day ago' },
                    { action: 'New testimonial', item: 'From Sarah Johnson', time: '3 days ago' },
                    { action: 'Updated skills', item: 'Added React Native', time: '1 week ago' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-gray-200 pb-2 last:border-b-0 dark:border-gray-700">
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{activity.item}</p>
                      </div>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

