import styles from './Footer.module.css';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerInner}`}>
                <div className={styles.brand}>
                    <div className={styles.logo}>LOGO</div>
                    <p className={styles.description}>
                        Portal berita ekonomi dan bisnis terpercaya, menyajikan informasi akurat dan mendalam untuk Anda.
                    </p>
                </div>

                <div className={styles.links}>
                    <div>
                        <h4>Perusahaan</h4>
                        <ul>
                            <li><Link href="/about">Tentang Kami</Link></li>
                            <li><Link href="/contact">Kontak</Link></li>
                            <li><Link href="/careers">Karir</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Layanan</h4>
                        <ul>
                            <li><Link href="/advertise">Iklan</Link></li>
                            <li><Link href="/newsletter">Newsletter</Link></li>
                            <li><Link href="/help">Bantuan</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Legal</h4>
                        <ul>
                            <li><Link href="/privacy">Privasi</Link></li>
                            <li><Link href="/terms">Syarat & Ketentuan</Link></li>
                            <li><Link href="/pedoman">Pedoman Media Siber</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <div className="container">
                    <p>&copy; 2026 News Detail UI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
