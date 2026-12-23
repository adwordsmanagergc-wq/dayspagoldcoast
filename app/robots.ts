import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Everything is public. AI answer-engine crawlers are listed explicitly so the
// guide (and /llms.txt) can be read and cited by ChatGPT, Claude, Perplexity,
// Gemini and Google AI Overviews.
const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_CRAWLERS, allow: '/' }
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url
  };
}
