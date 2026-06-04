import type { RouteObject } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import LoginPage from '@/features/auth/LoginPage';
import RegisterPage from '@/features/auth/RegisterPage';
import ForgotPasswordPage from '@/features/auth/ForgotPasswordPage';
import ResetPasswordPage from '@/features/auth/ResetPasswordPage';
import NotFoundPage from '@/layouts/NotFountPage';
import HomePage from '@/features/home/HomePage';

export const routes: RouteObject[] = [
	{
		element: <MainLayout />,
		children: [
			{ path: '/', element: <HomePage /> },
			//
		],
	},
	{ path: '/login', element: <LoginPage /> },
	{ path: '/register', element: <RegisterPage /> },
	{ path: '/forgot-password', element: <ForgotPasswordPage /> },
	{ path: '/reset-password', element: <ResetPasswordPage /> },
	{ path: '*', element: <NotFoundPage /> },
];
