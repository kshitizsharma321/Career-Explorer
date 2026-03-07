import { memo } from 'react';

const CollegeRow = memo(({ college, color, index }) => (
	<div
		className='rounded-lg px-3 py-2.5 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 items-start border-l-[3px] mb-1'
		style={{
			background: index % 2 === 0 ? '#ffffff05' : '#0a0a14',
			borderLeftColor: `${color}40`,
		}}
	>
		<div>
			<div className='text-[#e5e5e5] text-[13px] font-semibold mb-0.5'>
				{college.name}
			</div>
			<div className='flex flex-wrap gap-1 mb-1'>
				<span className='text-[#666] text-[11px] font-mono'>
					📍 {college.location}
				</span>
				{college.branch && (
					<span
						className='rounded px-1.5 py-px text-[10px] font-mono border'
						style={{
							background: `${color}15`,
							color,
							borderColor: `${color}30`,
						}}
					>
						{college.branch}
					</span>
				)}
			</div>
			{college.notes && (
				<div className='text-[#888] text-[11px] leading-[1.5]'>
					💡 {college.notes}
				</div>
			)}
		</div>
	</div>
));
CollegeRow.displayName = 'CollegeRow';

export default CollegeRow;
