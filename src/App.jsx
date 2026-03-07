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
	{ label: 'Streams & Careers', short: 'Streams', icon: '📚', desc: '6 streams · 50+ careers' },
	{ label: 'More Paths', short: 'More Paths', icon: '🧭', desc: '6 domains · non-traditional' },
	{ label: 'College by Score', short: 'Colleges', icon: '🎯', desc: '13 exams · cutoff finder' },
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
						<h1 className='font-serif text-[28px] sm:text-[30px] lg:text-[34px] text-[#f0f0f0] tracking-tight'>
							Career Path Explorer
						</h1>
						<p className='text-[#666] text-[11px] sm:text-[12px] mt-0.5'>
							CBSE Class 10 → What’s Next? · Complete 3-Part Guide
						</p>
					</div>

					{/* Tab bar */}
					<nav aria-label='App sections' className='flex gap-1.5 pb-2 px-1'>
						{TABS.map((t, i) => {
							const active = tab === i;
							return (
								<button
									key={i}
									onClick={() => setTab(i)}
									aria-selected={active}
									role='tab'
									className='flex-1 min-w-0 px-2 py-2.5 sm:px-4 sm:py-2.5 rounded-xl cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 border'
									style={{
										background: active ? `${TAB_COLORS[i]}18` : 'transparent',
										borderColor: active ? `${TAB_COLORS[i]}50` : '#ffffff08',
										boxShadow: active ? `0 0 12px ${TAB_COLORS[i]}15` : 'none',
									}}
								>
									{/* Mobile: icon stacked above short label */}
									<div className='sm:hidden flex flex-col items-center gap-0.5'>
										<span className='text-xl leading-none'>{t.icon}</span>
										<span
											className='text-[11px] font-semibold'
											style={{ color: active ? TAB_COLORS[i] : '#888' }}
										>
											{t.short}
										</span>
									</div>
									{/* Desktop: icon + full label on one line, desc below */}
									<div className='hidden sm:flex flex-col items-center gap-0.5'>
										<span
											className='text-sm font-semibold'
											style={{ color: active ? TAB_COLORS[i] : '#888' }}
										>
											{t.icon} {t.label}
										</span>
										<span
											className='text-[10px] font-mono'
											style={{ color: active ? `${TAB_COLORS[i]}99` : '#444' }}
										>
											{t.desc}
										</span>
									</div>
								</button>
							);
						})}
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
