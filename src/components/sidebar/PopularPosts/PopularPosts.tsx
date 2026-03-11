import styles from './PopularPosts.module.css';
import Link from 'next/link';

const PopularPosts = () => {
    // Mock data for popular posts
    const posts = [
        { id: 1, title: 'IHSG Menguat di Awal Pekan, Saham Big Cap Jadi Penopang', slug: 'ihsg-menguat-awal-pekan' },
        { id: 2, title: 'Harga Emas Antam Hari Ini Naik Rp 5.000 per Gram', slug: 'harga-emas-antam-naik' },
        { id: 3, title: 'Rupiah Melemah Terhadap Dollar AS di Tengah Ketidakpastian Global', slug: 'rupiah-melemah-tengah-ketidakpastian' },
        { id: 4, title: 'Strategi Investasi Saham Blue Chip untuk Jangka Panjang', slug: 'strategi-investasi-saham-blue-chip' },
    ];

    return (
        <div className={styles.container}>
            <h3 className={styles.header}>Terpopuler</h3>
            <ul className={styles.list}>
                {posts.map((post, index) => (
                    <li key={post.id} className={styles.item}>
                        <span className={styles.number}>{index + 1}</span>
                        <Link href={`/news/${post.slug}`} className={styles.title}>
                            {post.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PopularPosts;
