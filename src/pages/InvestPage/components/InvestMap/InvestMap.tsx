import { useEffect, useRef, useState } from 'react';
import type * as YandexMaps from 'yandex-maps';

import { initializeMapApi } from '../../../../utils/initializeMapApi';
import type { Plot } from '../../types';

import styles from './InvestMap.module.scss';

type InvestMapProps = {
  plots: Plot[];
};

type MapState = {
  api: typeof YandexMaps;
  instance: YandexMaps.Map;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);

export const InvestMap = ({ plots }: InvestMapProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [mapState, setMapState] = useState<MapState | null>(null);
  const [isError, setIsError] = useState(false);
  const [selectedPlotId, setSelectedPlotId] = useState<Plot['id'] | null>(null);

  const selectedPlot = plots.find((plot) => plot.id === selectedPlotId);

  useEffect(() => {
    let isCancelled = false;
    let mapInstance: YandexMaps.Map | null = null;

    const initMap = async () => {
      try {
        const api = await initializeMapApi();

        if (isCancelled || !containerRef.current) {
          return;
        }

        const instance = new api.Map(containerRef.current, {
          center: [51.96, 7.63],
          zoom: 5,
          controls: ['zoomControl'],
        });

        mapInstance = instance;

        setMapState({ api, instance });
      } catch {
        if (!isCancelled) {
          setIsError(true);
        }
      }
    };

    void initMap();

    return () => {
      isCancelled = true;
      mapInstance?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!mapState) {
      return;
    }

    const { api, instance } = mapState;

    instance.geoObjects.removeAll();

    plots.forEach((plot) => {
      const placemark = new api.Placemark(
        plot.coordinates,
        {
          iconContent: formatPrice(plot.price),
        },
        {
          preset: 'islands#greenStretchyIcon',
          openBalloonOnClick: false,
        },
      );

      placemark.events.add('click', () => {
        setSelectedPlotId(plot.id);
      });

      instance.geoObjects.add(placemark);
    });

    const firstPlot = plots[0];

    if (!firstPlot) {
      return;
    }

    if (plots.length === 1) {
      void instance.setCenter(firstPlot.coordinates, 14);

      return;
    }

    const bounds = instance.geoObjects.getBounds();

    if (bounds) {
      void instance.setBounds(bounds, {
        checkZoomRange: true,
        zoomMargin: [60, 60, 60, 60],
      });
    }
  }, [mapState, plots]);

  return (
    <div className={styles.wrapper}>
      <div ref={containerRef} className={styles.map} />

      {!mapState && !isError && (
        <div className={styles.status} role="status">
          Loading map...
        </div>
      )}

      {isError && (
        <div className={styles.status} role="alert">
          Failed to load the map.
        </div>
      )}

      {selectedPlot && (
        <aside className={styles.preview}>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close plot details"
            onClick={() => setSelectedPlotId(null)}
          >
            ×
          </button>

          <h2 className={styles.title}>{selectedPlot.name}</h2>

          <p className={styles.location}>
            {selectedPlot.city}, {selectedPlot.country}
          </p>

          <div className={styles.details}>
            <span>Size: {selectedPlot.size} m²</span>

            <span className={styles.price}>{formatPrice(selectedPlot.price)}</span>
          </div>
        </aside>
      )}
    </div>
  );
};
