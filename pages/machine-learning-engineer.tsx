// pages/machine-learning-engineer.tsx
import React from 'react';
import { Brain } from 'lucide-react';
import { ProfilePage } from '@/components/ProfilePage';
import { ProfileType } from '@prisma/client';

export default function MachineLearningEngineerPage() {
  return (
    <ProfilePage
      profileType={ProfileType.MACHINE_LEARNING_ENGINEER}
      title="Machine Learning Engineer"
      description="AI/ML models, deep learning, and intelligent systems that transform data into insights"
      icon={Brain}
      color="from-green-500 to-teal-600"
    />
  );
}

