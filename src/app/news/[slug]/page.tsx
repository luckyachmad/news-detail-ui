import { NewsService } from '@/services/newsService';
import ArticleDetail from '@/components/news/ArticleDetail/ArticleDetail';
import SocialShare from '@/components/news/SocialShare/SocialShare';
import Newsletter from '@/components/sidebar/Newsletter/Newsletter';
import PopularPosts from '@/components/sidebar/PopularPosts/PopularPosts';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import styles from './page.module.css';

export default async function NewsDetailPage(props: { params: Promise<{ slug: string }> }) {
    const { slug: rawSlug } = await props.params;
    const slug = rawSlug || 'efek-lebaran-analis-sebut-saham-myor-cmry-berpotensi-hasilkan-cuan';

    let newsData;
    try {
        const response = await NewsService.getNewsDetail(slug);
        newsData = response.data;
    } catch (error) {
        // Fallback data if API fails
        newsData = {
            id: 2,
            title: "Efek Lebaran! Analis Sebut Saham MYOR, CMRY Berpotensi Hasilkan Cuan",
            slug: "efek-lebaran-analis-sebut-saham-myor-cmry-berpotensi-hasilkan-cuan",
            content: "Pergerakan pasar saham domestik menjelang periode libur panjang Idul Fitri diperkirakan akan dipengaruhi oleh kombinasi sentimen global dan peningkatan aktivitas ekonomi domestik.",
            author: "Irawan Hadip",
            created_at: "2026-03-10 15:03:52",
            category: "Khazanah",
            image_url: "https://placehold.co/800x450/006D44/FFFFFF?text=Efek+Lebaran"
        };
    }

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={`container ${styles.layout}`}>
                    <aside className={styles.left}>
                        <SocialShare />
                    </aside>

                    <div className={styles.center}>
                        <ArticleDetail news={newsData} />
                    </div>

                    <aside className={styles.right}>
                        <Newsletter />
                        <PopularPosts />
                    </aside>
                </div>
            </main>
            <Footer />
        </>
    );
}
