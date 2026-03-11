import { NewsResponse } from '@/types/news';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export class NewsService {
    static async getNewsDetail(slug: string): Promise<NewsResponse> {
        try {
            const response = await fetch(`${API_BASE_URL}/news/view?slug=${slug}`, {
                next: { revalidate: 3600 }, // Cache for 1 hour
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch news: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('NewsService Error:', error);
            throw error;
        }
    }
}
