import { useState } from 'react';
import Stream from './components/Stream';
import Domain from './components/Domain';
import ExamExplorer from './components/colleges/ExamExplorer';
import QuickCompare from './components/colleges/QuickCompare';
import { STREAM_COLORS, DOMAIN_COLORS } from './data/colors';
import { STREAMS } from './data/streams';
import { DOMAINS } from './data/domains';
import { EXAMS } from './data/exams';
import './App.css';

const TABS = [
	{ label: '⚗️ Streams & Careers', short: '⚗️ Streams', sub: 'Part 1' },
	{ label: '🚀 More Paths', short: '🚀 More Paths', sub: 'Part 2' },
	{ label: '🎯 College by Score', short: '🎯 Colleges', sub: 'Part 3' },
];
const TAB_COLORS = ['#38bdf8', '#e879f9', '#fbbf24'];

export default function App() {
	const [tab, setTab] = useState(0);

	return (
		<div className='min-h-screen bg-[#06060f] font-sans'>
			{/* Skip nav for keyboard users */}
			<a
				href='#main-content'
				className='sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-black focus:px-3 focus:py-1.5 focus:rounded-md focus:text-sm focus:font-semibold'
			>
				Skip to content
			</a>

			{/* ── STICKY HEADER ────────────────────────────────────── */}
			<header className='sticky top-0 z-[100] bg-[#0d0d20]/90 border-b border-white/[0.05] backdrop-blur-2xl'>
				<div className='px-3 sm:px-4 pt-2.5 sm:pt-4 pb-0 max-w-5xl mx-auto'>
					{/* Title */}
					<div className='text-center mb-2 sm:mb-4'>
						<h1 className='font-serif text-[clamp(16px,5vw,30px)] text-[#f0f0f0] tracking-tight'>
							India Career Path Explorer
						</h1>
						<p className='hidden sm:block text-[#555] text-[11px] mt-0.5'>
							CBSE Class 10 → What's Next? · Complete 3-Part Guide
						</p>
					</div>

					{/* Tab bar */}
					<nav aria-label='App sections' className='flex gap-1 pb-0'>
						{TABS.map((t, i) => (
							<button
								key={i}
								onClick={() => setTab(i)}
								aria-selected={tab === i}
								role='tab'
								className='flex-1 min-w-0 px-2 py-2 sm:px-4 rounded-t-lg border border-b-2 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30'
								style={{
									background: tab === i ? `${TAB_COLORS[i]}20` : 'transparent',
									borderColor: tab === i ? `${TAB_COLORS[i]}60` : '#ffffff10',
									borderBottomColor: tab === i ? TAB_COLORS[i] : 'transparent',
									color: tab === i ? TAB_COLORS[i] : '#555',
								}}
							>
								<span className='block font-mono text-[10px] sm:text-[11px] truncate'>
									<span className='sm:hidden'>{t.short}</span>
									<span className='hidden sm:inline'>{t.label}</span>
								</span>
								<span
									className='block font-mono text-[8px] sm:text-[9px]'
									style={{ color: tab === i ? `${TAB_COLORS[i]}aa` : '#444' }}
								>
									{t.sub}
								</span>
							</button>
						))}
					</nav>
				</div>
			</header>

			{/* ── MAIN CONTENT ─────────────────────────────────────── */}
			<main
				id='main-content'
				className='max-w-3xl lg:max-w-4xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6 pb-20'
			>
				{tab === 0 &&
					STREAMS.map((s) => (
						<Stream key={s.id} stream={s} colors={STREAM_COLORS} />
					))}
				{tab === 1 &&
					DOMAINS.map((d) => (
						<Domain key={d.id} domain={d} colors={DOMAIN_COLORS} />
					))}
				{tab === 2 && (
					<>
						<QuickCompare />
						{EXAMS.map((e) => (
							<ExamExplorer key={e.id} exam={e} />
						))}
					</>
				)}
			</main>
		</div>
	);
}
