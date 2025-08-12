// lib/ai/assistant.ts
import { aiKeywords } from './keywords';

export interface AIResponse {
  response: string;
  confidence: number;
  category?: string;
  suggestions?: string[];
}

export class LocalAIAssistant {
  private knowledgeBase: Map<string, any>;
  private responseCache: Map<string, AIResponse>;
  private maxCacheSize = 100;

  constructor() {
    this.knowledgeBase = new Map();
    this.responseCache = new Map();
    this.initializeKnowledgeBase();
  }

  private initializeKnowledgeBase() {
    // Load keywords and responses
    Object.entries(aiKeywords).forEach(([category, data]) => {
      data.keywords.forEach(keyword => {
        this.knowledgeBase.set(keyword.toLowerCase(), {
          response: data.response,
          category,
          weight: keyword.length / 10, // Longer keywords get higher weight
          alternatives: data.alternatives || [],
        });
      });
    });
  }

  private preprocessQuery(query: string): string[] {
    // Clean and tokenize the query
    const cleaned = query
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Remove common stop words
    const stopWords = new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
      'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
      'should', 'may', 'might', 'can', 'what', 'where', 'when', 'why', 'how',
      'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'
    ]);

    return cleaned
      .split(' ')
      .filter(word => word.length > 2 && !stopWords.has(word));
  }

  private findMatches(tokens: string[]): Array<{ keyword: string; data: any; score: number }> {
    const matches: Array<{ keyword: string; data: any; score: number }> = [];

    // Direct keyword matching
    for (const [keyword, data] of this.knowledgeBase.entries()) {
      let score = 0;
      
      // Exact match
      if (tokens.includes(keyword)) {
        score += data.weight * 2;
      }
      
      // Partial match
      tokens.forEach(token => {
        if (keyword.includes(token) || token.includes(keyword)) {
          score += data.weight * 0.5;
        }
        
        // Fuzzy matching for similar words
        if (this.calculateSimilarity(token, keyword) > 0.7) {
          score += data.weight * 0.8;
        }
      });

      if (score > 0) {
        matches.push({ keyword, data, score });
      }
    }

    // Sort by score descending
    return matches.sort((a, b) => b.score - a.score);
  }

  private calculateSimilarity(str1: string, str2: string): number {
    // Simple Levenshtein distance-based similarity
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const distance = this.levenshteinDistance(longer, shorter);
    return (longer.length - distance) / longer.length;
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));
    
    for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
    for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;
    
    for (let j = 1; j <= str2.length; j++) {
      for (let i = 1; i <= str1.length; i++) {
        const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + indicator
        );
      }
    }
    
    return matrix[str2.length][str1.length];
  }

  private generateResponse(matches: Array<{ keyword: string; data: any; score: number }>): AIResponse {
    if (matches.length === 0) {
      return {
        response: "I'm not sure about that. Could you try asking about my skills, experience, projects, or contact information?",
        confidence: 0,
        suggestions: [
          "What are your technical skills?",
          "Tell me about your experience",
          "What projects have you worked on?",
          "How can I contact you?"
        ]
      };
    }

    const bestMatch = matches[0];
    const confidence = Math.min(bestMatch.score / 2, 1); // Normalize confidence

    // Generate contextual suggestions
    const suggestions = this.generateSuggestions(bestMatch.data.category);

    return {
      response: bestMatch.data.response,
      confidence,
      category: bestMatch.data.category,
      suggestions
    };
  }

  private generateSuggestions(category: string): string[] {
    const suggestionMap: Record<string, string[]> = {
      skills: [
        "What programming languages do you know?",
        "What tools do you use?",
        "How long have you been coding?"
      ],
      experience: [
        "What companies have you worked for?",
        "What's your biggest achievement?",
        "How many years of experience do you have?"
      ],
      projects: [
        "What's your most challenging project?",
        "Do you have any open source projects?",
        "What technologies did you use in your projects?"
      ],
      contact: [
        "Are you available for freelance work?",
        "What's the best way to reach you?",
        "Do you offer consulting services?"
      ],
      education: [
        "Where did you study?",
        "What certifications do you have?",
        "Do you continue learning new technologies?"
      ]
    };

    return suggestionMap[category] || [
      "Tell me more about your background",
      "What are you currently working on?",
      "What's your favorite technology to work with?"
    ];
  }

  public async query(userQuery: string): Promise<AIResponse> {
    // Check cache first
    const cacheKey = userQuery.toLowerCase().trim();
    if (this.responseCache.has(cacheKey)) {
      return this.responseCache.get(cacheKey)!;
    }

    // Process the query
    const tokens = this.preprocessQuery(userQuery);
    const matches = this.findMatches(tokens);
    const response = this.generateResponse(matches);

    // Cache the response
    if (this.responseCache.size >= this.maxCacheSize) {
      // Remove oldest entry
      const firstKey = this.responseCache.keys().next().value;
      this.responseCache.delete(firstKey);
    }
    this.responseCache.set(cacheKey, response);

    return response;
  }

  public getKnowledgeBaseSize(): number {
    return this.knowledgeBase.size;
  }

  public clearCache(): void {
    this.responseCache.clear();
  }
}

// Singleton instance
export const aiAssistant = new LocalAIAssistant();

