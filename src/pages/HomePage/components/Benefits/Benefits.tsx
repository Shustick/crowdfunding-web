import { useState } from 'react';

import { useGetBenefitsQuery } from './benefitsApi';
import { BenefitsSkeleton } from './BenefitsSkeleton';

import styles from './Benefits.module.scss';

type ImageStatus = 'loaded' | 'error';

export const Benefits = () => {
  const { data, isError, refetch } = useGetBenefitsQuery();

  const [imageStatuses, setImageStatuses] = useState<Partial<Record<string, ImageStatus>>>({});

  const handleImageStatus = (image: string, status: ImageStatus) => {
    setImageStatuses((prev) => ({
      ...prev,
      [image]: status,
    }));
  };

  if (isError && !data) {
    return (
      <div className={styles.status}>
        <p role="alert">Failed to load benefits. Tru with VPN.</p>

        <button type="button" onClick={() => refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return <BenefitsSkeleton />;
  }

  return (
    <section className={styles.benefits} aria-label="Benefits">
      {data.map(({ id, description, image, imageAlt }) => {
        const imageStatus = imageStatuses[image];

        return (
          <article className={styles.card} key={id}>
            <img
              className={styles.image}
              src={image}
              alt={imageAlt}
              hidden={imageStatus !== 'loaded'}
              onLoad={() => handleImageStatus(image, 'loaded')}
              onError={() => handleImageStatus(image, 'error')}
              loading="eager"
              fetchPriority="high"
            />

            {!imageStatus && (
              <div className={`${styles.image} ${styles.skeletonImage}`} aria-hidden="true" />
            )}

            <p className={styles.description}>{description}</p>
          </article>
        );
      })}
    </section>
  );
};
