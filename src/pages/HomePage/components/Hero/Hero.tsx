import styles from './Hero.module.scss';

interface HeroProps {
  onStart: () => void;
}

export const Hero = ({ onStart }: HeroProps) => {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>
        Rent your own field, invest in farming, and grow your own vegetables
      </h1>

      <button className={styles.button} type="button" onClick={onStart}>
        Let’s start
      </button>
    </section>
  );
};
