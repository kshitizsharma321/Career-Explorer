import { useState, memo, useCallback } from 'react';
import { Chevron } from '../shared';
import CareerPathCard from './CareerPathCard';

const Category = memo(({ cat, color }) => {
	const [open, setOpen] = useState(false);
	const toggle = useCallback(() => setOpen((o) => !o), []);
	return (
		<div
			className='rounded-xl mb-2 border transition-colors duration-200'
			style={{
				borderColor: open ? `${color}55` : '#ffffff10',
				background: open ? `${color}05` : '#0c0c18',
			}}
		>
			<button
				onClick={toggle}
				aria-expanded={open}
				className='w-full bg-transparent border-none cursor-pointer px-3 py-3 sm:px-[18px] sm:py-3.5 flex items-center justify-between text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-xl min-h-[52px]'
			>
				<div className='flex items-center gap-2.5'>
					<span className='text-[22px]'>{cat.icon}</span>
					<div className='text-left'>
						<div
							className='text-base font-extrabold font-serif'
							style={{ color: open ? color : '#e5e5e5' }}
						>
							{cat.label}
						</div>
						<div className='text-[11px] text-[#555] font-mono'>
							{cat.paths.length} career paths
						</div>
					</div>
				</div>
				<Chevron open={open} color={color} />
			</button>

			{open && (
				<div className='px-3 pb-4 sm:px-[18px]'>
					{cat.overview && (
						<div className='bg-white/[0.04] border border-white/[0.07] rounded-lg px-3 py-2.5 mb-3 text-[#aaa] text-xs leading-[1.7]'>
							{cat.overview}
						</div>
					)}
					{cat.paths.map((p) => (
						<CareerPathCard key={p.label} path={p} color={color} />
					))}
				</div>
			)}
		</div>
	);
});
Category.displayName = 'Category';

export default Category;
