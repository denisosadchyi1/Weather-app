import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage, RouteErrorPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  { path: '/', element: <HomePage />, errorElement: <RouteErrorPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
