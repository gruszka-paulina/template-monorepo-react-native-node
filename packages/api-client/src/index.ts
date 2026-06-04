import axios from 'axios';
import { QueryClient } from '@tanstack/react-query';

export const api = axios.create({
	baseURL:
		(import.meta.env?.VITE_API_URL as string) ||
		'http://localhost:5000/api',
	headers: {
		'Content-Type': 'application/json',
	},
	withCredentials: true,
});

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: 1,
		},
	},
});
