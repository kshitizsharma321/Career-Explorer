import { useState, memo, useCallback } from 'react';
import { Tag, Chevron, SectionLabel, InfoBox, LinkBtn } from '../shared';
import ExamDetail from './ExamDetail';

const CareerPathCard = memo(({ path, color }) => {
	const [open, setOpen] = useState(false);
	const toggle = useCallback(() => setOpen((o) => !o), []);
	return (
		<div
			className='rounded-[10px] mb-[7px] border transition-colors duration-200'
			style={{
				borderColor: open ? `${color}70` : '#ffffff12',
				background: open ? `${color}06` : 'transparent',
			}}
		>
			{/* Header button */}
			<button
				onClick={toggle}
				aria-expanded={open}
				className='w-full bg-transparent border-none cursor-pointer px-3.5 py-3 flex items-center gap-3 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-[10px] min-h-[48px]'
			>
				{/* Icon — always left, top-aligned */}
				<span className='text-lg shrink-0 self-start mt-0.5'>{path.icon}</span>

				{/* Text block — grows to fill available space */}
				<div className='min-w-0 flex-1'>
					<div className='text-sm font-bold font-serif leading-snug text-left'>
						{path.label}
					</div>
					<div className='text-[11px] text-[#555] font-mono mt-0.5 text-left'>
						{path.degree}
					</div>
					{/* Mobile: salary below degree in same column */}
					<div className='sm:hidden text-[10px] text-[#4ade80] font-mono mt-1 leading-snug'>
						{path.salary_range}
					</div>
				</div>

				{/* Desktop: salary on the right, then chevron */}
				<span className='hidden sm:block text-[10px] text-[#4ade80] font-mono text-right leading-snug shrink-0 max-w-[140px]'>
					{path.salary_range}
				</span>
				<Chevron open={open} color={color} />
			</button>

			{open && (
				<div className='px-3.5 pb-4'>
					{/* Who is this for */}
					<div
						className='rounded-[10px] p-3.5 mb-2.5 border'
						style={{ background: `${color}10`, borderColor: `${color}35` }}
					>
						<div
							className='text-[10px] uppercase tracking-[1.2px] mb-2 font-mono'
							style={{ color }}
						>
							🧠 Deep Profile — Who Is This For?
						</div>
						<div className='grid gap-2'>
							<div>
								<span className='text-[#888] text-[11px]'>
									✅ Strong fit if:{' '}
								</span>
								<span className='text-[#d4ffd4] text-xs'>{path.who_fits}</span>
							</div>
							<div>
								<span className='text-[#888] text-[11px]'>❌ Avoid if: </span>
								<span className='text-[#ffd4d4] text-xs'>
									{path.who_avoids}
								</span>
							</div>
							<div>
								<span className='text-[#888] text-[11px]'>
									🏫 Subjects / strengths needed:{' '}
								</span>
								<div className='mt-1'>
									{path.subjects_needed.map((s) => (
										<Tag key={s} label={s} color={color} small />
									))}
								</div>
							</div>
							<div>
								<span className='text-[#888] text-[11px]'>
									🧩 Personality traits:{' '}
								</span>
								<div className='mt-1'>
									{path.traits.map((t) => (
										<Tag key={t} label={t} color='#a78bfa' small />
									))}
								</div>
							</div>
						</div>
					</div>

					<InfoBox
						icon='🔭'
						title='Future Outlook — Next 15–30 Years'
						color={color}
					>
						{path.future}
					</InfoBox>

					{/* Salary */}
					<div className='bg-[#0a1a0a] border border-[#1a3a1a] rounded-[10px] p-3.5 mb-2.5'>
						<SectionLabel text='💰 Salary & Earning Potential' />
						<div className='grid grid-cols-1 sm:grid-cols-3 gap-2'>
							{path.salary.map((s, i) => (
								<div
									key={i}
									className='bg-white/5 rounded-[7px] p-2 text-center'
								>
									<div className='text-[#888] text-[10px] mb-1'>{s.stage}</div>
									<div className='text-[#4ade80] text-[11px] font-bold font-mono'>
										{s.range}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Exams */}
					{path.exams && path.exams.length > 0 && (
						<div className='mb-2.5'>
							<SectionLabel text='📝 Entrance Exams (Click to Expand)' />
							{path.exams.map((exam) => (
								<ExamDetail key={exam.name} exam={exam} color={color} />
							))}
						</div>
					)}

					{/* Roadmap */}
					{path.roadmap && (
						<InfoBox
							icon='🗓️'
							title={`Year-by-Year Roadmap — ${path.roadmap.years}`}
							color={color}
						>
							<div className='grid gap-2'>
								{path.roadmap.years_plan.map((yr, i) => (
									<div
										key={i}
										className='bg-white/[0.04] rounded-lg px-2.5 py-2'
									>
										<div
											className='text-[11px] font-bold font-mono mb-1'
											style={{ color }}
										>
											{yr.year}
										</div>
										<ul className='m-0 pl-4 text-[#ccc] text-xs leading-[1.8]'>
											{yr.focus.map((f, j) => (
												<li key={j}>{f}</li>
											))}
										</ul>
									</div>
								))}
							</div>
							{path.roadmap.key_tip && (
								<div
									className='rounded-lg px-3 py-2 mt-2.5 text-[#ddd] text-xs border'
									style={{
										background: `${color}12`,
										borderColor: `${color}30`,
									}}
								>
									💡 {path.roadmap.key_tip}
								</div>
							)}
						</InfoBox>
					)}

					{/* Resources */}
					{path.resources && path.resources.length > 0 && (
						<div>
							<SectionLabel text='🔗 Official Links & Resources' />
							<div className='flex flex-wrap gap-1'>
								{path.resources.map((r, i) => (
									<LinkBtn key={i} href={r.url} label={r.label} color={color} />
								))}
							</div>
						</div>
					)}
				</div>
			)}
		</div>
	);
});
CareerPathCard.displayName = 'CareerPathCard';

export default CareerPathCard;
