import styles from './Header.module.css';
import Link from 'next/link';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerInner}`}>
                <div className={styles.logo}>
                    <Link href="/">LOGO</Link>
                </div>
                <nav className={styles.nav}>
                    <ul>
                        <li><Link href="/berita">Berita</Link></li>
                        <li><Link href="/opini">Opini</Link></li>
                        <li><Link href="/khazanah">Khazanah</Link></li>
                        <li><Link href="/video">Video</Link></li>
                    </ul>
                </nav>
                <div className={styles.search}>
                    <button aria-label="Search">🔍</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
