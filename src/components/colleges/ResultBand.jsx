import { useState, memo, useCallback } from 'react';
import TierBadge from './TierBadge';
import CollegeRow from './CollegeRow';

const ResultBand = memo(({ band, color, isMatch }) => {
	const [open, setOpen] = useState(isMatch);
	const toggle = useCallback(() => setOpen((o) => !o), []);
	return (
		<div
			className='rounded-[10px] mb-1.5 border transition-all duration-200'
			style={{
				borderColor: isMatch ? `${color}80` : '#ffffff10',
				background: isMatch ? `${color}08` : '#0a0a14',
				boxShadow: isMatch ? `0 0 20px ${color}12` : 'none',
			}}
		>
			<button
				onClick={toggle}
				aria-expanded={open}
				className='w-full bg-transparent border-none cursor-pointer px-3.5 py-[11px] flex items-center justify-between text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-[10px] min-h-[44px]'
			>
				<div className='flex items-center gap-2'>
					{isMatch && <span className='text-sm'>✅</span>}
					<div className='text-left'>
						<div
							className='text-xs font-mono mb-0.5'
							style={{ color: isMatch ? color : '#777' }}
						>
							{band.range}
						</div>
						<TierBadge tier={band.tier} />
					</div>
				</div>
				<div className='flex items-center gap-2'>
					<span className='text-[#666] text-[11px] font-mono'>
						{band.colleges.length} colleges
					</span>
					<span
						className='inline-block text-base transition-transform duration-[250ms]'
						style={{
							color: isMatch ? color : '#555',
							transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
						}}
					>
						›
					</span>
				</div>
			</button>

			{open && (
				<div className='px-3.5 pb-3.5'>
					{band.colleges.map((c, i) => (
						<CollegeRow key={i} college={c} color={color} index={i} />
					))}
				</div>
			)}
		</div>
	);
});
ResultBand.displayName = 'ResultBand';

export default ResultBand;
