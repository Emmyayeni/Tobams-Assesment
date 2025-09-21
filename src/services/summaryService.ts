/**
 * Summary Service - Generates article summaries
 * This is a simple implementation. In production, you might use:
 * - OpenAI API
 * - Hugging Face API
 * - TF-IDF based extraction
 * - TextRank algorithm
 */

export async function generate(content: string): Promise<string> {
  if (!content || content.trim().length === 0) {
    return '';
  }

  // Simple extractive summary: take first 2 sentences or 150 characters
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  if (sentences.length === 0) {
    return content.substring(0, 150) + (content.length > 150 ? '...' : '');
  }

  // Take first 2 sentences, or first sentence if it's long enough
  let summary = sentences[0]?.trim() || '';
  
  if (summary.length < 100 && sentences.length > 1 && sentences[1]) {
    summary += '. ' + sentences[1].trim();
  }

  // Limit to reasonable length
  if (summary.length > 200) {
    summary = summary.substring(0, 200) + '...';
  }

  return summary + '.';
}

/**
 * Future enhancement: AI-powered summary generation
 * Uncomment and configure when you want to use external AI services
 */

/*
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateAISummary(content: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: `Please provide a concise summary (2-3 sentences) of the following article content:\n\n${content}`
        }
      ],
      model: 'gpt-3.5-turbo',
      max_tokens: 100,
    });

    return completion.choices[0]?.message?.content || generate(content);
  } catch (error) {
    console.error('AI summary generation failed:', error);
    // Fallback to simple extraction
    return generate(content);
  }
}
*/
