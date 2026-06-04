import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Input } from '@/components/UI/input';
import { Button } from '@/components/UI/button';
import { ForgotPasswordSchema } from '@repo/shared-types';
import type { ForgotPasswordInput } from '@repo/shared-types';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
	CardDescription,
} from '@/components/UI/card';
import { toast } from 'sonner';

export default function ForgotPasswordPage() {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting, isSubmitSuccessful },
	} = useForm<ForgotPasswordInput>({
		resolver: zodResolver(ForgotPasswordSchema),
	});

const onSubmit = async (data: ForgotPasswordInput) => {
	try {
		console.log('Wysyłanie linku resetującego na adres:', data.email);
		// 
		toast.success('Link resetujący został wysłany!');
	} catch (err) {
		toast.error('Nie udało się wysłać wiadomości. Spróbuj ponownie.');
	}
};

	return (
		<Card className='w-full max-w-md'>
			<CardHeader>
				<CardTitle className='text-2xl font-semibold tracking-tight'>
					Zapomniałeś hasła?
				</CardTitle>
				<CardDescription>
					Wprowadź swój adres e-mail, a wyślemy Ci link do
					zresetowania hasła.
				</CardDescription>
			</CardHeader>

			{isSubmitSuccessful ? (
				<CardContent>
					<div className='rounded-md bg-emerald-50 p-4 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900'>
						<p className='text-sm font-medium text-emerald-800 dark:text-emerald-400'>
							Sprawdź swoją skrzynkę e-mail. Jeśli konto istnieje,
							wysłaliśmy instrukcje resetowania.
						</p>
						<div className='mt-4'>
							<Link
								to='/login'
								className='text-sm font-medium text-emerald-900 underline hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200'>
								Wróć do logowania
							</Link>
						</div>
					</div>
				</CardContent>
			) : (
				<form onSubmit={handleSubmit(onSubmit)}>
					<CardContent className='space-y-4'>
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
					</CardContent>

					<CardFooter className='flex flex-col gap-4'>
						<Button
							type='submit'
							className='w-full'
							isLoading={isSubmitting}>
							Wyślij link resetujący
						</Button>

						<div className='text-center w-full'>
							<Link
								to='/login'
								className='text-sm text-zinc-500 underline-offset-4 hover:underline hover:text-zinc-900 dark:hover:text-zinc-50'>
								Wróć do logowania
							</Link>
						</div>
					</CardFooter>
				</form>
			)}
		</Card>
	);
}
