import Link from 'next/link';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.hero}>
            <h1>Welcome to News Detail UI</h1>
            <p>A modular, high-performance news detail implementation built with Next.js.</p>
            <div className={styles.actions}>
              <Link href="/news/efek-lebaran-analis-sebut-saham-myor-cmry-berpotensi-hasilkan-cuan" className={styles.button}>
                View News Detail Demo
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
