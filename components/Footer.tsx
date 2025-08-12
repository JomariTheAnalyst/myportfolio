// components/Footer.tsx
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/JomariTheAnalyst',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/jomari-analyst',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/jomari_analyst',
    icon: Twitter,
  },
  {
    name: 'Email',
    href: 'mailto:roco.jomari29@gmail.com',
    icon: Mail,
  },
];

const footerLinks = [
  {
    title: 'Profiles',
    links: [
      { name: 'Software Engineer', href: '/software-engineer' },
      { name: 'ML Engineer', href: '/machine-learning-engineer' },
      { name: 'Data Analyst', href: '/data-analyst' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Resume', href: '/resume' },
      { name: 'Roadmap', href: '/roadmap' },
      { name: 'FAQ', href: '/faq' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { name: 'Contact', href: '/contact' },
      { name: 'AI Assistant', href: '/assistant' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="text-xl font-bold">
              DeepPortfolio
            </Link>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Showcasing expertise across software engineering, machine learning, and data analysis.
            </p>
            
            {/* Social Links */}
            <div className="mt-4 flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} DeepPortfolio. All rights reserved.
            </p>
            <div className="mt-4 flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 md:mt-0">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span>using Next.js & React Three Fiber</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

