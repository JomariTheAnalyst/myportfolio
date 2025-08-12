// pages/api/ai/chat.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { aiAssistant } from '@/lib/ai/assistant';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (message.length > 500) {
      return res.status(400).json({ error: 'Message too long (max 500 characters)' });
    }

    // Get AI response
    const aiResponse = await aiAssistant.query(message);

    // Add some metadata
    const response = {
      ...aiResponse,
      timestamp: new Date().toISOString(),
      knowledgeBaseSize: aiAssistant.getKnowledgeBaseSize(),
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      response: "I'm having trouble processing your request right now. Please try again later.",
      confidence: 0
    });
  }
}

