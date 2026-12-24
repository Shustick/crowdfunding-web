import styles from './Benefits.module.scss';

const SKELETON_COUNT = 3;

export const BenefitsSkeleton = () => {
  return (
    <section className={styles.benefits} aria-label="Loading benefits" aria-busy="true">
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <div className={styles.card} key={index} aria-hidden="true">
          <div className={`${styles.image} ${styles.skeletonImage}`} />
          <div className={`${styles.description} ${styles.skeletonDescription}`} />
        </div>
      ))}
    </section>
  );
};
