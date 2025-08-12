// pages/data-analyst.tsx
import React from 'react';
import { BarChart3 } from 'lucide-react';
import { ProfilePage } from '@/components/ProfilePage';
import { ProfileType } from '@prisma/client';

export default function DataAnalystPage() {
  return (
    <ProfilePage
      profileType={ProfileType.DATA_ANALYST}
      title="Data Analyst"
      description="Data visualization, business intelligence, and actionable insights that drive decision-making"
      icon={BarChart3}
      color="from-orange-500 to-red-600"
    />
  );
}

