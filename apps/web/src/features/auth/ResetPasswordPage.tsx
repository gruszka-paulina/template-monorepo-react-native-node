import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Input } from '@/components/UI/input';
import { Button } from '@/components/UI/button';
import { ResetPasswordSchema } from '@repo/shared-types';
import type { ResetPasswordInput } from '@repo/shared-types';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
	CardDescription,
} from '@/components/UI/card';
import { toast } from 'sonner';

export default function ResetPasswordPage() {
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const token = searchParams.get('token');

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<ResetPasswordInput>({
		resolver: zodResolver(ResetPasswordSchema),
	});

	const onSubmit = async (data: ResetPasswordInput) => {
		try {
			console.log(
				'Resetowanie hasła z użyciem tokenu:',
				token,
				data.password,
			);
			//
			toast.success('Hasło zostało zmienione pomyślnie!');
			navigate('/login');
		} catch (err) {
			toast.error('Nie udało się zmienić hasła. Link mógł wygasnąć.');
		}
	};

	return (
		<Card className='w-full max-w-md'>
			<CardHeader>
				<CardTitle className='text-2xl font-semibold tracking-tight'>
					Ustaw nowe hasło
				</CardTitle>
				<CardDescription>
					Wprowadź i potwierdź nowe hasło dla swojego konta.
				</CardDescription>
			</CardHeader>

			{!token ? (
				<CardContent>
					<div className='rounded-md bg-red-50 p-4 border border-red-200 text-sm font-medium text-red-800 dark:bg-red-950/50 dark:border-red-900 dark:text-red-400'>
						Nieprawidłowy lub wygasły token resetowania hasła.
						Wygeneruj nowy link.
					</div>
				</CardContent>
			) : (
				<form onSubmit={handleSubmit(onSubmit)}>
					<CardContent className='space-y-4'>
						<div className='space-y-1.5'>
							<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
								Nowe hasło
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

						<div className='space-y-1.5'>
							<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
								Potwierdź nowe hasło
							</label>
							<Input
								{...register('confirmPassword')}
								type='password'
								error={!!errors.confirmPassword}
								placeholder='••••••••'
							/>
							{errors.confirmPassword && (
								<p className='text-xs font-medium text-red-500'>
									{errors.confirmPassword.message}
								</p>
							)}
						</div>
					</CardContent>

					<CardFooter>
						<Button
							type='submit'
							className='w-full'
							isLoading={isSubmitting}>
							Zapisz nowe hasło
						</Button>
					</CardFooter>
				</form>
			)}
		</Card>
	);
}
