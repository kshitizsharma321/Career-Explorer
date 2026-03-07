import { useState, memo, useCallback } from 'react';
import { Chevron, SectionLabel, InfoBox, LinkBtn } from '../shared';

const ExamDetail = memo(({ exam, color }) => {
	const [open, setOpen] = useState(false);
	const toggle = useCallback(() => setOpen((o) => !o), []);
	return (
		<div
			className='rounded-[9px] mb-1.5 border transition-colors duration-200'
			style={{
				borderColor: open ? `${color}60` : '#ffffff15',
				background: open ? `${color}07` : '#0a0a14',
			}}
		>
			<button
				onClick={toggle}
				aria-expanded={open}
				className='w-full bg-transparent border-none cursor-pointer px-3.5 py-2.5 flex items-center justify-between text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-[9px] min-h-[44px]'
			>
				<div className='flex items-center gap-2'>
					<span className='text-base'>{exam.icon || '📝'}</span>
					<div className='text-left'>
						<div
							className='text-[13px] font-bold'
							style={{ color: open ? color : '#e5e5e5' }}
						>
							{exam.name}
						</div>
						<div className='text-[10px] text-[#666] font-mono'>
							{exam.conducted_by}
						</div>
					</div>
				</div>
				<Chevron open={open} color={color} />
			</button>

			{open && (
				<div className='px-3.5 pb-3.5'>
					{/* Mode + Frequency */}
					<div className='grid grid-cols-2 gap-2 mb-2.5'>
						<div className='bg-white/5 rounded-lg p-2.5'>
							<SectionLabel text='Exam Mode' />
							<div className='text-[#ddd] text-xs'>{exam.mode}</div>
						</div>
						<div className='bg-white/5 rounded-lg p-2.5'>
							<SectionLabel text='Frequency' />
							<div className='text-[#ddd] text-xs'>{exam.frequency}</div>
						</div>
					</div>

					<InfoBox icon='📋' title='Syllabus Overview' color={color}>
						{exam.syllabus}
					</InfoBox>

					<InfoBox icon='🏗️' title='Exam Pattern' color={color}>
						{exam.pattern}
					</InfoBox>

					<InfoBox icon='🎓' title='Best Colleges & Cutoffs' color={color}>
						<div className='grid gap-2'>
							{exam.colleges.map((c, i) => (
								<div
									key={i}
									className='bg-white/5 rounded-lg px-2.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3'
								>
									<div className='min-w-0'>
										<div className='text-[#e5e5e5] text-xs font-semibold leading-snug'>
											{c.name}
										</div>
										<div className='text-[#888] text-[11px] mt-0.5'>
											{c.location}
										</div>
									</div>
									<div
										className='self-start sm:self-auto rounded-md px-2 py-1 text-[10px] font-mono border shrink-0'
										style={{
											background: `${color}20`,
											borderColor: `${color}40`,
											color,
										}}
									>
										{c.cutoff}
									</div>
								</div>
							))}
						</div>
					</InfoBox>

					<InfoBox icon='💡' title='Preparation Tips' color={color}>
						<ul className='m-0 pl-4'>
							{exam.prep_tips.map((t, i) => (
								<li key={i} className='mb-1'>
									{t}
								</li>
							))}
						</ul>
					</InfoBox>

					<div className='mt-2.5'>
						<SectionLabel text='Official Links' />
						<div className='flex flex-wrap gap-1'>
							{exam.links.map((l, i) => (
								<LinkBtn key={i} href={l.url} label={l.label} color={color} />
							))}
						</div>
					</div>
				</div>
			)}
		</div>
	);
});
ExamDetail.displayName = 'ExamDetail';

export default ExamDetail;
