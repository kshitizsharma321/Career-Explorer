import { useState, memo, useMemo, useCallback } from 'react';
import TierBadge from './TierBadge';
import ResultBand from './ResultBand';

const ExamExplorer = memo(({ exam }) => {
	const [open, setOpen] = useState(false);
	const [inputVal, setInputVal] = useState('');
	const c = exam.color;
	const toggle = useCallback(() => setOpen((o) => !o), []);
	const onScoreChange = useCallback((e) => setInputVal(e.target.value), []);

	const matchedBand = useMemo(() => {
		const numVal = parseFloat(inputVal);
		if (isNaN(numVal)) return null;
		return exam.bands.find((b) => numVal >= b.minV && numVal <= b.maxV) || null;
	}, [inputVal, exam.bands]);

	return (
		<div
			className='rounded-2xl mb-3.5 border-2 transition-all duration-300 ease-in-out'
			style={{
				borderColor: open ? c : `${c}40`,
				background: open ? '#0d0d1e' : '#0a0a14',
				boxShadow: open ? `0 0 30px ${c}15` : 'none',
			}}
		>
			{/* Header */}
			<button
				onClick={toggle}
				aria-expanded={open}
				className='w-full bg-transparent border-none cursor-pointer px-3.5 py-4 sm:px-[22px] sm:py-5 flex items-center gap-3.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-2xl min-h-[72px]'
			>
				<div
					className='text-2xl rounded-xl px-3 py-2 leading-none shrink-0 border'
					style={{ background: `${c}18`, borderColor: `${c}35` }}
				>
					{exam.icon}
				</div>
				<div className='flex-1 text-left'>
					<div
						className='font-serif text-lg sm:text-xl font-black tracking-tight'
						style={{ color: c }}
					>
						{exam.label}
					</div>
					<div className='text-[#555] text-[11px] font-mono mt-0.5'>
						{exam.stream} · {exam.description.slice(0, 60)}...
					</div>
				</div>
				<div className='flex items-center gap-2 shrink-0'>
					<span
						className='font-mono text-[10px] rounded-full px-3 py-[3px] border'
						style={{ background: `${c}18`, borderColor: `${c}35`, color: c }}
					>
						{exam.bands.length} ranges
					</span>
					<span
						className='inline-block text-lg transition-transform duration-[250ms]'
						style={{
							color: c,
							transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
						}}
					>
						›
					</span>
				</div>
			</button>

			{open && (
				<div className='px-3.5 pb-5 sm:px-[22px]'>
					{/* Exam info bar */}
					<div
						className='rounded-[10px] p-3.5 mb-4 flex flex-col sm:flex-row justify-between items-start gap-2 border'
						style={{ background: `${c}08`, borderColor: `${c}25` }}
					>
						<div className='text-[#aaa] text-xs leading-[1.6] flex-1'>
							{exam.description}
						</div>
						<div className='flex gap-1.5 flex-wrap'>
							<a
								href={exam.official}
								target='_blank'
								rel='noreferrer'
								className='font-mono text-[11px] rounded-md px-2.5 py-[3px] no-underline border'
								style={{
									background: `${c}20`,
									borderColor: `${c}40`,
									color: c,
								}}
							>
								↗ Official Site
							</a>
							<a
								href={exam.counseling}
								target='_blank'
								rel='noreferrer'
								className='font-mono text-[11px] rounded-md px-2.5 py-[3px] no-underline bg-white/[0.06] border border-white/[0.12] text-[#aaa]'
							>
								↗ Counseling
							</a>
						</div>
					</div>

					{/* Score input */}
					<div
						className='bg-[#0d0d20] rounded-xl px-4 py-4 mb-4 sm:px-[18px] border'
						style={{ borderColor: `${c}40` }}
					>
						<div
							className='text-[10px] uppercase tracking-[1.5px] font-mono mb-2.5'
							style={{ color: c }}
						>
							🔍 Enter Your Score → See Realistic College Options
						</div>
						<div className='flex flex-col sm:flex-row gap-2.5 items-start sm:items-center flex-wrap'>
							<input
								type='number'
								min={exam.min}
								max={exam.max}
								step={exam.step}
								placeholder={exam.metricLabel}
								value={inputVal}
								onChange={onScoreChange}
								className='bg-[#0a0a18] rounded-lg px-3.5 py-2.5 text-white text-sm font-mono outline-none border w-full sm:w-56'
								style={{ borderColor: `${c}50` }}
							/>
							{matchedBand && (
								<div
									className='rounded-lg px-3.5 py-2 border'
									style={{ background: `${c}15`, borderColor: `${c}40` }}
								>
									<span className='text-[#888] text-[11px]'>Your range: </span>
									<span
										className='font-mono text-xs font-bold'
										style={{ color: c }}
									>
										{matchedBand.range}
									</span>
									<span className='text-[#888] text-[11px] mx-2'>→</span>
									<TierBadge tier={matchedBand.tier} />
								</div>
							)}
							{inputVal && !matchedBand && (
								<div className='text-[#f87171] text-xs'>
									Score out of range. Check the value.
								</div>
							)}
						</div>
						{inputVal && !matchedBand && (
							<div className='text-[#555] text-[11px] mt-1.5 font-mono'>
								Valid range: {exam.min} – {exam.max}
							</div>
						)}
					</div>

					{/* All bands */}
					<div className='text-[10px] text-[#555] uppercase tracking-[1.2px] font-mono mb-2.5'>
						ALL SCORE RANGES — Click any to expand
					</div>
					{exam.bands.map((band, i) => (
						<ResultBand
							key={i}
							band={band}
							color={c}
							isMatch={matchedBand === band}
						/>
					))}
				</div>
			)}
		</div>
	);
});
ExamExplorer.displayName = 'ExamExplorer';

export default ExamExplorer;
