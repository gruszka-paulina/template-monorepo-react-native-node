import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App.tsx';
import '@/index.css';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@repo/api-client';

async function enableMocking() {
	if (!import.meta.env.DEV) {
		return;
	}

	const { worker } = await import('@/mocks/browser');

	return worker.start({
		onUnhandledRequest: 'bypass',
	});
}

enableMocking().then(() => {
	const container = document.getElementById('root');
	if (container) {
		const root = createRoot(container);
		root.render(
			<StrictMode>
				<QueryClientProvider client={queryClient}>
					<App />
				</QueryClientProvider>
			</StrictMode>,
		);
	}
});
