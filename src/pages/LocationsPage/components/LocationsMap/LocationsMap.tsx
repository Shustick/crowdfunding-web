import { useEffect, useRef, useState } from 'react';
import type { Map as YandexMap } from 'yandex-maps';

import { initializeMapApi } from '../../../../utils/initializeMapApi';
import type { LandLocation } from '../../types';

import styles from './LocationsMap.module.scss';

type MapStatus = 'loading' | 'success' | 'error';

interface LocationsMapProps {
  locations: LandLocation[];
}

export const LocationsMap = ({ locations }: LocationsMapProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<YandexMap | null>(null);

  const [status, setStatus] = useState<MapStatus>('loading');

  useEffect(() => {
    let isMounted = true;

    initializeMapApi()
      .then((api) => {
        if (!isMounted || !containerRef.current) {
          return;
        }

        mapRef.current = new api.Map(containerRef.current, {
          center: [51.96, 7.63],
          zoom: 8,
          controls: ['zoomControl'],
        });

        setStatus('success');
      })
      .catch(() => {
        if (isMounted) {
          setStatus('error');
        }
      });

    return () => {
      isMounted = false;

      mapRef.current?.destroy();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const api = window.ymaps;

    if (!map || !api || status !== 'success') {
      return;
    }

    map.geoObjects.removeAll();

    locations.forEach((location) => {
      const placemark = new api.Placemark(
        location.coordinates,
        {
          hintContent: location.name,
          balloonContent: location.name,
        },
        {
          preset: 'islands#dotIcon',
          iconColor: '#18231a',
        },
      );

      map.geoObjects.add(placemark);
    });
  }, [locations, status]);

  return (
    <div className={styles.wrapper}>
      <div ref={containerRef} className={styles.map} />

      {status === 'loading' && (
        <div className={styles.status} role="status">
          Loading map...
        </div>
      )}

      {status === 'error' && (
        <div className={styles.status} role="alert">
          Failed to load the map.
        </div>
      )}
    </div>
  );
};
