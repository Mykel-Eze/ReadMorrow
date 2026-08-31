import { RouterProvider } from 'react-router-dom';
import { Providers } from './app/Providers';
import { router } from './app/router';
import { InstallPrompt } from './pwa/InstallPrompt';
import { UpdatePrompt } from './pwa/UpdatePrompt';

export default function App() {
  return (
    <Providers>
      <RouterProvider router={router} />
      <InstallPrompt />
      <UpdatePrompt />
    </Providers>
  );
}
