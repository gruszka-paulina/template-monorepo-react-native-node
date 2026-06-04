import { useNavigate } from 'react-router-dom';
import { FileQuestion, ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/UI/button';

export default function NotFoundPage() {
	const navigate = useNavigate();

	return (
		<div className='flex min-h-[80vh] flex-col items-center justify-center p-6 text-center bg-background text-foreground'>
			<div className='flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground mb-4'>
				<FileQuestion className='size-8' />
			</div>

			<h1 className='text-4xl font-bold tracking-tight sm:text-5xl'>
				404
			</h1>

			<h2 className='mt-2 text-xl font-semibold text-muted-foreground'>
				Nie odnaleziono strony
			</h2>

			<p className='mt-2 max-w-sm text-sm text-muted-foreground/80'>
				Strona, której szukasz, nie istnieje lub została przeniesiona
				pod inny adres.
			</p>

			<div className='mt-6 flex flex-col sm:flex-row gap-3 min-w-50 justify-center'>
				<Button
					onClick={() => navigate(-1)}
					variant='outline'
					className='gap-2'>
					<ArrowLeft className='size-4' />
					Wróć
				</Button>

				<Button
					onClick={() => navigate('/')}
					variant='default'
					className='gap-2'>
					<Home className='size-4' />
					Strona główna
				</Button>
			</div>
		</div>
	);
}
