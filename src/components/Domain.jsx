import { useState, memo, useMemo, useCallback } from 'react';
import { Chevron } from './shared';
import Category from './career/Category';

const Domain = memo(({ domain, colors }) => {
	const [open, setOpen] = useState(false);
	const c = colors[domain.colorKey];
	const total = useMemo(
		() => domain.categories.reduce((a, cat) => a + cat.paths.length, 0),
		[domain.categories],
	);
	const toggle = useCallback(() => setOpen((o) => !o), []);
	return (
		<div
			className='rounded-[18px] mb-4 border-2 transition-all duration-[350ms] ease-in-out'
			style={{
				borderColor: open ? c.main : `${c.main}40`,
				background: open ? c.bg : '#0d0d18',
				boxShadow: open ? `0 0 40px ${c.main}18` : 'none',
			}}
		>
			<button
				onClick={toggle}
				aria-expanded={open}
				className='w-full bg-transparent border-none cursor-pointer px-4 py-4 sm:px-[26px] flex items-center gap-3 sm:gap-4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-[18px] min-h-[72px]'
			>
				{/* Icon */}
				<div
					className='text-[26px] sm:text-[30px] rounded-xl sm:rounded-[14px] px-3 py-2.5 sm:px-3.5 leading-none shrink-0 border'
					style={{ background: c.glow, borderColor: `${c.main}35` }}
				>
					{domain.icon}
				</div>
				{/* Label */}
				<div className='flex-1 text-left'>
					<div
						className='font-serif text-lg sm:text-[22px] font-black tracking-tight'
						style={{ color: c.main }}
					>
						{domain.label}
					</div>
					<div className='text-[#555] text-xs font-mono mt-0.5'>
						{domain.tagline}
					</div>
				</div>
				{/* Badge + chevron */}
				<div className='flex flex-col items-end shrink-0 gap-1.5'>
					<div
						className='font-mono text-[10px] sm:text-[11px] rounded-full px-2.5 sm:px-3.5 py-0.5 sm:py-1 border'
						style={{
							background: c.glow,
							borderColor: `${c.main}40`,
							color: c.main,
						}}
					>
						<span className='sm:hidden'>{total} paths</span>
						<span className='hidden sm:inline'>
							{total} paths · {domain.categories.length} categories
						</span>
					</div>
					<Chevron open={open} color={c.main} />
				</div>
			</button>

			{open && (
				<div className='px-3 pb-6 sm:px-[26px]'>
					{/* Who should explore */}
					<div
						className='rounded-xl p-4 mb-5 border'
						style={{ background: `${c.main}10`, borderColor: `${c.main}30` }}
					>
						<div
							className='text-[10px] uppercase tracking-[1.5px] mb-2.5 font-mono'
							style={{ color: c.main }}
						>
							👤 Who Should Explore This Domain?
						</div>
						<div className='grid gap-1.5'>
							<div className='text-[#d4ffd4] text-[13px]'>
								✅ <strong>Pick this if:</strong> {domain.who_should_pick}
							</div>
							<div className='text-[#ffd4d4] text-[13px]'>
								❌ <strong>Skip this if:</strong> {domain.who_should_skip}
							</div>
							<div className='text-xs text-[#999]'>
								📚 <strong>Stream compatibility:</strong> {domain.stream_compat}
							</div>
						</div>
					</div>
					{domain.categories.map((cat) => (
						<Category key={cat.label} cat={cat} color={c.main} />
					))}
				</div>
			)}
		</div>
	);
});
Domain.displayName = 'Domain';

export default Domain;
