import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterInputSchema } from '@repo/shared-types';
import type { RegisterInput } from '@repo/shared-types';
import { Input } from '@/components/UI/input';
import { Button } from '@/components/UI/button';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/UI/card';

export default function RegisterPage() {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<RegisterInput>({
		resolver: zodResolver(RegisterInputSchema),
	});

	const onSubmit = async (data: RegisterInput) => {
		try {
			console.log('Rejestracja użytkownika...', data);
			//
			toast.success('Konto zostało utworzone pomyślnie!');
		} catch (error) {
			toast.error('Rejestracja nie powiodła się. Spróbuj ponownie.');
		}
	};

	return (
		<Card className='w-full max-w-md'>
			<CardHeader>
				<CardTitle className='text-2xl font-semibold tracking-tight'>
					Utwórz nowe konto
				</CardTitle>
			</CardHeader>

			<form onSubmit={handleSubmit(onSubmit)}>
				<CardContent className='space-y-4'>
					{/* Imię i Nazwisko obok siebie w gridzie */}
					<div className='grid grid-cols-2 gap-4'>
						<div className='space-y-1.5'>
							<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
								Imię
							</label>
							<Input
								{...register('firstName')}
								error={!!errors.firstName}
								placeholder='Jan'
							/>
							{errors.firstName && (
								<p className='text-xs font-medium text-red-500'>
									{errors.firstName.message}
								</p>
							)}
						</div>

						<div className='space-y-1.5'>
							<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
								Nazwisko
							</label>
							<Input
								{...register('lastName')}
								error={!!errors.lastName}
								placeholder='Kowalski'
							/>
							{errors.lastName && (
								<p className='text-xs font-medium text-red-500'>
									{errors.lastName.message}
								</p>
							)}
						</div>
					</div>

					<div className='space-y-1.5'>
						<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
							Adres e-mail
						</label>
						<Input
							{...register('email')}
							type='email'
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

					<div className='space-y-1.5'>
						<label className='text-sm font-medium leading-none text-zinc-700 dark:text-zinc-300'>
							Potwierdź hasło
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

				<CardFooter className='flex flex-col gap-4'>
					<Button
						type='submit'
						className='w-full'
						isLoading={isSubmitting}>
						Zarejestruj się
					</Button>

					<div className='text-center w-full'>
						<p className='text-sm text-zinc-500'>
							Masz już konto?{' '}
							<Link
								to='/login'
								className='font-medium text-primary underline-offset-4 hover:underline'>
								Zaloguj się
							</Link>
						</p>
					</div>
				</CardFooter>
			</form>
		</Card>
	);
}
