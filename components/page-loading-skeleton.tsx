
import styles from './page-loading-skeleton.module.css';

function SkeletonBlock({
  className = '',
}: {
  className?: string;
}) {
  return <div className={`${styles.shimmer} ${className}`} />;
}

export default function PageLoadingSkeleton() {
  return (
    <main
      className={styles.container}
      role='status'
      aria-label='Carregando página'
      aria-busy='true'
    >
      <div className={styles.content}>
        {/* CABEÇALHO */}
        <section className={styles.heading}>
          <SkeletonBlock className={styles.eyebrow} />
          <SkeletonBlock className={styles.title} />
          <SkeletonBlock className={styles.description} />
        </section>

        {/* CONTEÚDO PRINCIPAL */}
        <section className={styles.hero}>
          <SkeletonBlock className={styles.heroImage} />

          <div className={styles.heroText}>
            <SkeletonBlock className={styles.lineLong} />
            <SkeletonBlock className={styles.lineMedium} />
            <SkeletonBlock className={styles.lineShort} />
          </div>
        </section>

        {/* CARDS */}
        <section className={styles.grid}>
          {[0, 1, 2, 3].map((item) => (
            <article
              key={item}
              className={styles.card}
            >
              <SkeletonBlock className={styles.cardTitle} />
              <SkeletonBlock className={styles.cardLine} />
              <SkeletonBlock className={styles.cardLineShort} />
              <SkeletonBlock className={styles.cardButton} />
            </article>
          ))}
        </section>
      </div>

      <span className='sr-only'>
        Carregando conteúdo...
      </span>
    </main>
  );
}
