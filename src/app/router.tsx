import { createBrowserRouter } from 'react-router-dom';

import { Layout } from '../layout/Layout';
import { HomePage } from '../pages/HomePage/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    hydrateFallbackElement: <div role="status">Loading...</div>,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'locations',
        lazy: async () => ({
          Component: (await import('../pages/LocationsPage/LocationsPage')).LocationsPage,
        }),
      },
      {
        path: 'contacts',
        lazy: async () => ({
          Component: (await import('../pages/ContactsPage/ContactsPage')).ContactsPage,
        }),
      },
      {
        path: 'invest',
        lazy: async () => ({
          Component: (await import('../pages/InvestPage/InvestPage')).InvestPage,
        }),
      },
      {
        path: 'wallet',
        lazy: async () => ({
          Component: (await import('../pages/WalletPage/WalletPage')).WalletPage,
        }),
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
