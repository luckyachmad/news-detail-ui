"use client";

import styles from './Newsletter.module.css';

const Newsletter = () => {
    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Dapatkan Berita Terkini</h3>
            <p className={styles.description}>Daftar newsletter kami untuk informasi terbaru setiap hari.</p>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                <input
                    type="email"
                    placeholder="Email Anda"
                    className={styles.input}
                    required
                />
                <button type="submit" className={styles.button}>Langganan</button>
            </form>
        </div>
    );
};

export default Newsletter;
