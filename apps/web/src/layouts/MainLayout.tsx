import { Outlet } from 'react-router-dom';

export const MainLayout = () => {
	return (
		<div className='min-h-screen flex w-full max-w-480 mx-auto'>
			<Outlet />
		</div>
	);
};
