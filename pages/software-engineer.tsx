// pages/software-engineer.tsx
import React from 'react';
import { User } from 'lucide-react';
import { ProfilePage } from '@/components/ProfilePage';
import { ProfileType } from '@prisma/client';

export default function SoftwareEngineerPage() {
  return (
    <ProfilePage
      profileType={ProfileType.SOFTWARE_ENGINEER}
      title="Software Engineer"
      description="Full-stack development, system architecture, and scalable solutions that power modern applications"
      icon={User}
      color="from-blue-500 to-purple-600"
    />
  );
}

