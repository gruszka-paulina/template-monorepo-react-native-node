import { Link } from 'react-router-dom';
import {
	LogIn,
	UserPlus,
	KeyRound,
	AlertTriangle,
	ShieldCheck,
} from 'lucide-react';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/UI/card';

export default function HomePage() {
	return (
		<div className='container mx-auto max-w-2xl p-6 space-y-6'>
			<div className='space-y-2 text-center sm:text-left'>
				<h1 className='text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50'>
					Monorepo Template
				</h1>
				<p className='text-sm text-muted-foreground'>
					Punkt startowy Twojej aplikacji. Poniżej znajdziesz
					przygotowane ekrany modułu autoryzacji oraz obsługi błędów
					tras.
				</p>
			</div>

			<Card>
				<CardHeader>
					<CardTitle className='text-xl'>
						Moduł Autoryzacji & Trasy
					</CardTitle>
					<CardDescription>
						Przeklikaj poniższe linki, aby przetestować stany
						formularzy, walidację Zod oraz powiadomienia Sonner.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<nav className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<Link
							to='/login'
							className='group flex items-center gap-3 rounded-lg border border-border p-3 transition-all hover:bg-muted'>
							<div className='flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors'>
								<LogIn className='size-5' />
							</div>
							<div>
								<div className='text-sm font-medium'>
									Logowanie
								</div>
								<div className='text-xs text-muted-foreground'>
									/login
								</div>
							</div>
						</Link>

						<Link
							to='/register'
							className='group flex items-center gap-3 rounded-lg border border-border p-3 transition-all hover:bg-muted'>
							<div className='flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors'>
								<UserPlus className='size-5' />
							</div>
							<div>
								<div className='text-sm font-medium'>
									Rejestracja
								</div>
								<div className='text-xs text-muted-foreground'>
									/register
								</div>
							</div>
						</Link>

						<Link
							to='/forgot-password'
							className='group flex items-center gap-3 rounded-lg border border-border p-3 transition-all hover:bg-muted'>
							<div className='flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors'>
								<KeyRound className='size-5' />
							</div>
							<div>
								<div className='text-sm font-medium'>
									Zapomniane hasło
								</div>
								<div className='text-xs text-muted-foreground'>
									/forgot-password
								</div>
							</div>
						</Link>

						<Link
							to='/reset-password?token=szablon-erp-token-123'
							className='group flex items-center gap-3 rounded-lg border border-border p-3 transition-all hover:bg-muted'>
							<div className='flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors'>
								<ShieldCheck className='size-5' />
							</div>
							<div>
								<div className='text-sm font-medium'>
									Nowe hasło
								</div>
								<div className='text-xs text-muted-foreground'>
									/reset-password
								</div>
							</div>
						</Link>

						<Link
							to='/test-bledu-404'
							className='group flex items-center gap-3 rounded-lg border border-border p-3 transition-all hover:bg-muted sm:col-span-2'>
							<div className='flex size-9 items-center justify-center rounded-md bg-destructive/10 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors'>
								<AlertTriangle className='size-5' />
							</div>
							<div>
								<div className='text-sm font-medium'>
									Strona błędu 404
								</div>
								<div className='text-xs text-muted-foreground'>
									Dowolna nieistniejąca ścieżka
								</div>
							</div>
						</Link>
					</nav>
				</CardContent>
			</Card>
		</div>
	);
}
