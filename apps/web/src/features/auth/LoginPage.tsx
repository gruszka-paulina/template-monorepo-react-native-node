import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginInputSchema } from '@repo/shared-types';
import type { LoginInput } from '@repo/shared-types';
import { Input } from '@/components/UI/input';
import { Button } from '@/components/UI/button';
import { Link } from 'react-router-dom';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/UI/card';
import { toast } from 'sonner';

export default function LoginPage() {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginInput>({
		resolver: zodResolver(LoginInputSchema),
	});

const onSubmit = async (data: LoginInput) => {
	try {
		console.log('Logowanie...', data);
		// 
		toast.success('Zalogowano pomyślnie!');
	} catch (err) {
		toast.error('Nieprawidłowy adres e-mail lub hasło.');
	}
};

	return (
		<Card className='w-full max-w-md'>
			<CardHeader>
				<CardTitle className='text-2xl font-semibold tracking-tight'>
					Zaloguj się
				</CardTitle>
			</CardHeader>

			<form onSubmit={handleSubmit(onSubmit)}>
				<CardContent className='space-y-4'>
					<div className='space-y-1.5'>
						<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
							Adres e-mail
						</label>
						<Input
							{...register('email')}
							error={!!errors.email}
							placeholder='name@example.com'
						/>
						{errors.email && (
							<p className='text-xs font-medium text-red-500'>
								{errors.email.message}
							</p>
						)}
					</div>

					<div className='space-y-1.5'>
						<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
							Hasło
						</label>
						<Input
							{...register('password')}
							type='password'
							error={!!errors.password}
							placeholder='••••••••'
						/>
						{errors.password && (
							<p className='text-xs font-medium text-red-500'>
								{errors.password.message}
							</p>
						)}
					</div>
				</CardContent>

				<CardFooter className='flex flex-col gap-4'>
					<Button
						type='submit'
						className='w-full'
						isLoading={isSubmitting}>
						Zaloguj się
					</Button>

					<div className='flex flex-col gap-2 text-center w-full'>
						<Link
							to='/forgot-password'
							className='text-sm text-zinc-500 underline-offset-4 hover:underline hover:text-zinc-900 dark:hover:text-zinc-50'>
							Zapomniałeś hasła?
						</Link>
						<p className='text-sm text-zinc-500'>
							Nie masz konta?{' '}
							<Link
								to='/register'
								className='font-medium text-primary underline-offset-4 hover:underline'>
								Zarejestruj się
							</Link>
						</p>
					</div>
				</CardFooter>
			</form>
		</Card>
	);
}
