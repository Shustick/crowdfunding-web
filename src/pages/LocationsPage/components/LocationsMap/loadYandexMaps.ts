// import type YandexMaps from 'yandex-maps';

// declare global {
//   interface Window {
//     ymaps?: typeof YandexMaps;
//   }
// }

// const initializeMapApi = async () => {
//   const apiKey = process.env.YANDEX_MAPS_API_KEY;

//   if (!apiKey) {
//     throw new Error('Yandex Maps API key is missing');
//   }

//   if (!window.ymaps) {
//     await new Promise<void>((resolve, reject) => {
//       const script = document.createElement('script');

//       script.src = `https://api-maps.yandex.ru/2.1/?apikey=${encodeURIComponent(apiKey)}&lang=en_US`;
//       script.async = true;

//       script.onload = () => resolve();

//       script.onerror = () => {
//         script.remove();
//         reject(new Error('Failed to load Yandex Maps API'));
//       };

//       document.head.appendChild(script);
//     });
//   }

//   const api = window.ymaps;

//   if (!api) {
//     throw new Error('Yandex Maps API is unavailable');
//   }

//   await api.ready();

//   return api;
// };

// let mapPromise: ReturnType<typeof initializeMapApi> | undefined;

// export const loadYandexMaps = () => {
//   mapPromise ??= initializeMapApi().catch((error) => {
//     mapPromise = undefined;

//     throw error;
//   });

//   return mapPromise;
// };
