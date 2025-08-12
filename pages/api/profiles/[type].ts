// pages/api/profiles/[type].ts
import { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { ProfileType } from '@prisma/client';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { type } = req.query;
    
    if (!type || typeof type !== 'string') {
      return res.status(400).json({ error: 'Profile type is required' });
    }

    // Convert URL parameter to ProfileType enum
    let profileType: ProfileType;
    switch (type.toLowerCase()) {
      case 'software-engineer':
        profileType = ProfileType.SOFTWARE_ENGINEER;
        break;
      case 'machine-learning-engineer':
        profileType = ProfileType.MACHINE_LEARNING_ENGINEER;
        break;
      case 'data-analyst':
        profileType = ProfileType.DATA_ANALYST;
        break;
      default:
        return res.status(400).json({ error: 'Invalid profile type' });
    }

    // Fetch profile with all related data
    const profile = await prisma.profile.findFirst({
      where: {
        type: profileType,
        isActive: true,
      },
      include: {
        owner: true,
        projects: {
          where: { status: 'PUBLISHED' },
          include: {
            reactions: true,
            media: true,
          },
          orderBy: [
            { featured: 'desc' },
            { createdAt: 'desc' },
          ],
        },
        achievements: {
          orderBy: { date: 'desc' },
        },
        skills: {
          orderBy: [
            { category: 'asc' },
            { level: 'desc' },
          ],
        },
        testimonials: {
          orderBy: { createdAt: 'desc' },
        },
        experiences: {
          orderBy: { startDate: 'desc' },
        },
      },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // Process projects to include reaction counts
    const processedProjects = profile.projects.map(project => ({
      ...project,
      reactionCounts: project.reactions.reduce((acc, reaction) => {
        acc[reaction.type] = (acc[reaction.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      reactions: undefined, // Remove raw reactions from response
    }));

    const response = {
      ...profile,
      projects: processedProjects,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

