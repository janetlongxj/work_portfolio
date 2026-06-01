import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import EditorialTimeline from './pages/EditorialTimeline';
import Academia from './pages/Academia';
import Artist from './pages/Artist';
import Tunneling from './pages/Tunneling';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/editorial-timeline',
    Component: EditorialTimeline,
  },
  {
    path: '/academia',
    Component: Academia,
  },
  {
    path: '/artist',
    Component: Artist,
  },
  {
    path: '/tunneling',
    Component: Tunneling,
  },
]);