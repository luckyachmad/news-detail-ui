import React from 'react';
import styles from './ArticleDetail.module.css';
import { NewsData } from '@/types/news';

interface ArticleDetailProps {
    news: NewsData;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ news }) => {
    return (
        <article className={styles.article}>
            <nav className={styles.breadcrumb}>
                <a href="/">Home</a> <span>&gt;</span> <a href={`/category/${news.category || 'news'}`}>{news.category || 'Berita'}</a>
            </nav>

            <h1 className={styles.title}>{news.title}</h1>

            <div className={styles.meta}>
                <span className={styles.author}>{news.author}</span>
                <span className={styles.dot}>•</span>
                <span className={styles.date}>{news.created_at}</span>
            </div>

            <div className={styles.imageWrapper}>
                <img
                    src={news.image_url || 'https://placehold.co/800x450/006D44/FFFFFF?text=News+Detail'}
                    alt={news.title}
                    className={styles.heroImage}
                />
            </div>

            <div className={styles.content} dangerouslySetInnerHTML={{ __html: news.content }} />

            <div className={styles.tags}>
                {/* Placeholder tags */}
                <span>#Ekonomi</span>
                <span>#Lebaran</span>
                <span>#Saham</span>
            </div>
        </article>
    );
};

export default ArticleDetail;
