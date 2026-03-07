import { useState, memo, useCallback } from 'react';
import { EXAMS } from '../../data/exams';

const QuickCompare = memo(() => {
	const [selected, setSelected] = useState([]);
	const toggle = useCallback(
		(id) =>
			setSelected((prev) =>
				prev.includes(id)
					? prev.filter((x) => x !== id)
					: [...prev, id].slice(-3),
			),
		[],
	);
	return (
		<div className='bg-[#0d0d20] border border-white/[0.05] rounded-xl px-3.5 py-3.5 sm:px-5 sm:py-4 mb-5'>
			<div className='font-mono text-[11px] text-[#666] uppercase tracking-[1.2px] mb-3'>
				⚡ Quick Exam Finder — Which exams should you take?
			</div>
			<div className='flex flex-wrap gap-1.5 mb-3.5'>
				{EXAMS.map((e) => (
					<button
						key={e.id}
						onClick={() => toggle(e.id)}
						className='font-mono text-[11px] rounded-full px-3 py-[5px] cursor-pointer transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30'
						style={{
							background: selected.includes(e.id)
								? `${e.color}25`
								: '#ffffff08',
							borderColor: selected.includes(e.id)
								? `${e.color}60`
								: '#ffffff15',
							color: selected.includes(e.id) ? e.color : '#888',
						}}
					>
						{e.icon} {e.label}
					</button>
				))}
			</div>
			{selected.length > 0 && (
				<div className='grid gap-2'>
					{selected.map((id) => {
						const e = EXAMS.find((x) => x.id === id);
						return (
							<div
								key={id}
								className='rounded-lg px-3 py-2.5 border'
								style={{
									background: `${e.color}08`,
									borderColor: `${e.color}30`,
								}}
							>
								<div
									className='font-mono text-xs font-bold mb-1'
									style={{ color: e.color }}
								>
									{e.icon} {e.label}
								</div>
								<div className='text-[#888] text-[11px] leading-[1.6]'>
									{e.description}
								</div>
								<div className='mt-1.5 flex gap-1.5'>
									<a
										href={e.official}
										target='_blank'
										rel='noreferrer'
										className='font-mono text-[10px] rounded-md px-2 py-0.5 no-underline border'
										style={{
											background: `${e.color}15`,
											borderColor: `${e.color}35`,
											color: e.color,
										}}
									>
										↗ Official
									</a>
								</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
});
QuickCompare.displayName = 'QuickCompare';

export default QuickCompare;
