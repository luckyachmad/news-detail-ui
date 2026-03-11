"use client";

import styles from './SocialShare.module.css';

const SocialShare = () => {
    return (
        <div className={styles.container}>
            <button aria-label="Share on Facebook" className={styles.button}>FB</button>
            <button aria-label="Share on X" className={styles.button}>X</button>
            <button aria-label="Share on WhatsApp" className={styles.button}>WA</button>
            <button aria-label="Copy Link" className={styles.button}>🔗</button>
        </div>
    );
};

export default SocialShare;
