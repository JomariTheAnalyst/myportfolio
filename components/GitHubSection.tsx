// components/GitHubSection.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

interface GitHubContribution {
  date: string;
  count: number;
  level: number;
}

function ContributionHeatmap({ contributions }: { contributions: GitHubContribution[] }) {
  const getColorClass = (level: number) => {
    switch (level) {
      case 0: return 'bg-gray-100 dark:bg-gray-800';
      case 1: return 'bg-green-200 dark:bg-green-900';
      case 2: return 'bg-green-300 dark:bg-green-700';
      case 3: return 'bg-green-400 dark:bg-green-600';
      case 4: return 'bg-green-500 dark:bg-green-500';
      default: return 'bg-gray-100 dark:bg-gray-800';
    }
  };

  // Group contributions by week
  const weeks: GitHubContribution[][] = [];
  let currentWeek: GitHubContribution[] = [];
  
  contributions.forEach((contribution, index) => {
    currentWeek.push(contribution);
    if (currentWeek.length === 7 || index === contributions.length - 1) {
      weeks.push([...currentWeek]);
      currentWeek = [];
    }
  });

  return (
    <div className="overflow-x-auto">
      <div className="flex space-x-1 min-w-max">
        {weeks.slice(-52).map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col space-y-1">
            {week.map((day, dayIndex) => (
              <motion.div
                key={`${weekIndex}-${dayIndex}`}
                whileHover={{ scale: 1.2 }}
                className={`h-3 w-3 rounded-sm ${getColorClass(day.level)}`}
                title={`${day.count} contributions on ${day.date}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
        <span>Less</span>
        <div className="flex space-x-1">
          {[0, 1, 2, 3, 4].map(level => (
            <div key={level} className={`h-3 w-3 rounded-sm ${getColorClass(level)}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

export function GitHubSection() {
  const { data: repos, error: reposError } = useSWR<GitHubRepo[]>('/api/github/repos', fetcher);
  const { data: contributions, error: contributionsError } = useSWR<GitHubContribution[]>('/api/github/contributions', fetcher);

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
    <section className="container section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center"
      >
        <div className="mb-4 inline-flex items-center space-x-2 rounded-full bg-black/5 px-4 py-2 text-sm font-medium dark:bg-white/5">
          <Github className="h-4 w-4" />
          <span>GitHub Activity</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Open Source Contributions
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Latest repositories and contribution activity from GitHub
        </p>
      </motion.div>

      {/* Contribution Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Github className="h-5 w-5" />
              <span>Contribution Activity</span>
            </CardTitle>
            <CardDescription>
              {contributions && (
                <>
                  {contributions.reduce((sum, day) => sum + day.count, 0)} contributions in the last year
                </>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {contributions ? (
              <ContributionHeatmap contributions={contributions} />
            ) : contributionsError ? (
              <div className="text-center text-gray-500 py-8">
                Failed to load contribution data
              </div>
            ) : (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black dark:border-white"></div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Repository Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {repos ? (
          repos.map((repo) => (
            <motion.div key={repo.id} variants={itemVariants}>
              <Card className="h-full transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{repo.name}</CardTitle>
                      <CardDescription className="mt-2 line-clamp-2">
                        {repo.description || 'No description available'}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" asChild>
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-4">
                      {repo.language && (
                        <div className="flex items-center space-x-1">
                          <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                          <span>{repo.language}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>{repo.stargazers_count}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <GitFork className="h-3 w-3" />
                        <span>{repo.forks_count}</span>
                      </div>
                    </div>
                  </div>
                  
                  {repo.topics && repo.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {repo.topics.slice(0, 3).map((topic) => (
                        <Badge key={topic} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                      {repo.topics.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{repo.topics.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : reposError ? (
          <div className="col-span-full text-center text-gray-500 py-8">
            Failed to load repositories
          </div>
        ) : (
          // Loading skeleton
          Array.from({ length: 6 }).map((_, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="h-full">
                <CardHeader>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4 dark:bg-gray-700 animate-pulse"></div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded dark:bg-gray-700 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 dark:bg-gray-700 animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>

      {/* View More Button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <Button variant="outline" asChild>
          <a 
            href={`https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'JomariTheAnalyst'}`}
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Github className="mr-2 h-4 w-4" />
            View All Repositories
          </a>
        </Button>
      </motion.div>
    </section>
  );
}

