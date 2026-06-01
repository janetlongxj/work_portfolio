import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div className="relative w-full h-full">
      <RouterProvider router={router} />
    </div>
  );
}