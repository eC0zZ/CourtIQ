
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import MainLayout from './components/layout/MainLayout';

import Dashboard from './features/dashboard/Dashboard';
import Players from './features/players/Players';
import PlayerDetails from './features/players/PlayerDetails';
import Compare from './features/compare/Compare';
import Favorites from './features/favorites/Favorites';

function RouteError() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111318] text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#F97316]">
          404
        </h1>

        <p className="mt-3 text-gray-400">
          Page not found
        </p>

        <a
          href="/"
          className="mt-5 inline-block rounded-lg bg-[#F97316] px-5 py-3"
        >
          Back to Dashboard
        </a>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <RouteError />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'players',
        children: [
          {
            index: true,
            element: <Players />
          },
          {
            path: ':id',
            element: <PlayerDetails />
          }
        ]
      },
      {
        path: 'compare',
        element: <Compare />
      },
      {
        path: 'favorites',
        element: <Favorites />
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
