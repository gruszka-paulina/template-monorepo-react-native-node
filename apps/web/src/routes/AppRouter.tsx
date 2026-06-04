import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from '@/routes/routes';
import { Toaster } from '@/components/UI/sonner';

const router = createBrowserRouter(routes);

export function AppRouter() {
	return (
		<>
			<RouterProvider router={router} />
			<Toaster />
		</>
	);
}
