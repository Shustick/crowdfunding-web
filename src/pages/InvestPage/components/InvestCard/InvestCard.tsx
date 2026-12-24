import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { addToCart, reservePlot } from '../../../../store/cartSlice';
import type { Plot } from '../../types';

import styles from './InvestCard.module.scss';

interface InvestCardProps {
  plot: Plot;
}

export const InvestCard = ({ plot }: InvestCardProps) => {
  const dispatch = useAppDispatch();

  const cartItem = useAppSelector((state) =>
    state.cart.items.find((item) => item.plot.id === plot.id),
  );

  const isInCart = cartItem?.status === 'cart';
  const isReserved = cartItem?.status === 'reserved';

  return (
    <article className={styles.card}>
      <img className={styles.image} src={plot.image} alt={plot.name} loading="lazy" />

      <div className={styles.content}>
        <h3 className={styles.name}>{plot.name}</h3>

        <span className={styles.country}>{plot.country}</span>

        <div className={styles.size}>
          <span>
            Size: <strong>{plot.size}qm</strong>
          </span>

          <div className={styles.squares} aria-hidden="true">
            {Array.from({ length: Math.floor(plot.size / 10) }, (_, index) => (
              <span key={index} className={styles.square} />
            ))}
          </div>
        </div>

        <span className={styles.price}>
          Guide Price: <strong>€{plot.price.toFixed(1).replace('.', ',')}</strong>
        </span>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.investButton}
            disabled={isInCart}
            onClick={() => dispatch(addToCart(plot))}
          >
            {isInCart ? 'In cart' : 'Invest'}
          </button>

          <button
            type="button"
            className={styles.reserveButton}
            disabled={isReserved || isInCart}
            onClick={() => dispatch(reservePlot(plot))}
          >
            {isReserved ? 'Reserved' : 'Reserve'}
          </button>
        </div>
      </div>
    </article>
  );
};
