// components/Layout.tsx
import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { ThemeToggle } from './ThemeToggle';
import { AIAssistant } from './AIAssistant';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

export function Layout({ 
  children, 
  title = 'DeepPortfolio', 
  description = 'Professional portfolio showcasing software engineering, machine learning, and data analysis expertise.',
  className = ''
}: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>
      
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <Navigation />
        
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className={`flex-1 ${className}`}
        >
          {children}
        </motion.main>
        
        <Footer />
        
        {/* Fixed Position Elements */}
        <div className="fixed bottom-6 right-6 z-50">
          <ThemeToggle />
        </div>
        
        {/* AI Assistant */}
        <AIAssistant />
      </div>
    </>
  );
}
