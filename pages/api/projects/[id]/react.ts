// pages/api/projects/[id]/react.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { ReactionType } from '@prisma/client';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { id } = req.query;
    const { type } = req.body;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ error: 'Project ID is required' });
    }

    if (!type || !Object.values(ReactionType).includes(type)) {
      return res.status(400).json({ error: 'Valid reaction type is required' });
    }

    // Get client IP address
    const forwarded = req.headers['x-forwarded-for'];
    const ipAddress = typeof forwarded === 'string' 
      ? forwarded.split(',')[0] 
      : req.socket.remoteAddress || 'unknown';

    const userAgent = req.headers['user-agent'] || 'unknown';

    // Check if project exists
    const project = await prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Try to create reaction (will fail if duplicate due to unique constraint)
    try {
      await prisma.reaction.create({
        data: {
          type,
          projectId: id,
          ipAddress,
          userAgent,
        },
      });

      // Get updated reaction counts
      const reactions = await prisma.reaction.groupBy({
        by: ['type'],
        where: { projectId: id },
        _count: { type: true },
      });

      const reactionCounts = reactions.reduce((acc, reaction) => {
        acc[reaction.type] = reaction._count.type;
        return acc;
      }, {} as Record<string, number>);

      res.status(200).json({ 
        success: true, 
        message: 'Reaction added',
        reactionCounts 
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        // Unique constraint violation - user already reacted with this type
        return res.status(409).json({ error: 'You have already reacted with this type' });
      }
      throw error;
    }
  } catch (error) {
    console.error('Error adding reaction:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

