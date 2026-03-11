import { describe, it, expect, vi } from 'vitest';
import { NewsService } from './newsService';

global.fetch = vi.fn();

describe('NewsService', () => {
    it('should fetch news detail successfully', async () => {
        const mockData = {
            success: true,
            data: { id: 2, title: 'Test News', slug: 'test-news', content: 'Content', author: 'Author', created_at: '2026-03-10' }
        };

        (fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockData,
        });

        const result = await NewsService.getNewsDetail('test-news');
        expect(result).toEqual(mockData);
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/news/view?slug=test-news'), expect.any(Object));
    });

    it('should throw error when fetch fails', async () => {
        (fetch as any).mockResolvedValue({
            ok: false,
            statusText: 'Not Found',
        });

        await expect(NewsService.getNewsDetail('invalid-slug')).rejects.toThrow('Failed to fetch news: Not Found');
    });
});
