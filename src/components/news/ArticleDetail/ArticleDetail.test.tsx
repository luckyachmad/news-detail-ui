import { render, screen } from '@testing-library/react';
import ArticleDetail from './ArticleDetail';
import { NewsData } from '@/types/news';
import { describe, it, expect } from 'vitest';

const mockNews: NewsData = {
    id: 2,
    title: 'Efek Lebaran! Analis Sebut Saham MYOR, CMRY Berpotensi Hasilkan Cuan',
    slug: 'efek-lebaran',
    content: '<p>Pasar saham domestik...</p>',
    author: 'Irawan Hadip',
    created_at: '2026-03-10 15:03:52',
    category: 'Khazanah'
};

describe('ArticleDetail', () => {
    it('renders progress correctly', () => {
        render(<ArticleDetail news={mockNews} />);

        expect(screen.getByText(mockNews.title)).toBeInTheDocument();
        expect(screen.getByText(mockNews.author)).toBeInTheDocument();
        expect(screen.getByText('Khazanah')).toBeInTheDocument();
        expect(screen.getByAltText(mockNews.title)).toBeInTheDocument();
    });
});
