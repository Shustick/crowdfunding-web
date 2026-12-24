import { useNavigate } from 'react-router-dom';

import { getUnsplashSrcSet, optimizeUnsplashImage } from '../../../../utils/optimizeUnsplashImage';
import type { LandLocation } from '../../types';

import styles from './LocationCard.module.scss';

interface LocationCardProps {
  location: LandLocation;
  priority?: boolean;
}

export const LocationCard = ({ location, priority = false }: LocationCardProps) => {
  const navigate = useNavigate();

  const handleShop = () => {
    navigate(`/invest?locationId=${location.id}`);
  };

  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={optimizeUnsplashImage(location.image)}
        srcSet={getUnsplashSrcSet(location.image)}
        sizes="(max-width: 1024px) 100vw, 50vw"
        alt={location.name}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'auto' : 'async'}
      />

      <div className={styles.content}>
        <div>
          <h2 className={styles.title}>{location.name}</h2>

          <p className={styles.country}>
            {location.country}, {location.city}
          </p>
        </div>

        <button type="button" className={styles.button} onClick={handleShop}>
          Shop
        </button>
      </div>
    </article>
  );
};
