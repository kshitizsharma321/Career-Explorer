export const Tag = ({ label, color, small }) => (
	<span
		className={`inline-block font-mono tracking-wide rounded-full border mx-0.5 my-0.5 ${small ? 'text-[10px] px-2 py-px' : 'text-[11px] px-[11px] py-[3px]'}`}
		style={{ background: `${color}22`, borderColor: `${color}55`, color }}
	>
		{label}
	</span>
);

export const SectionLabel = ({ text }) => (
	<div className='font-mono text-[9px] uppercase tracking-[1.5px] text-[#666] mt-2.5 mb-1.5'>
		{text}
	</div>
);

export const LinkBtn = ({ href, label, color }) => (
	<a
		href={href}
		target='_blank'
		rel='noreferrer'
		className='inline-block font-mono text-[11px] rounded-md border no-underline mx-0.5 my-0.5 px-2.5 py-[3px] transition-all duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30'
		style={{ background: `${color}15`, borderColor: `${color}40`, color }}
	>
		↗ {label}
	</a>
);

export const InfoBox = ({ icon, title, children, color }) => (
	<div
		className='rounded-[10px] px-3.5 py-3 mb-2 border'
		style={{ background: `${color}08`, borderColor: `${color}25` }}
	>
		<div
			className='font-mono text-[11px] uppercase tracking-[1px] mb-1.5'
			style={{ color }}
		>
			{icon} {title}
		</div>
		<div className='text-[#ccc] text-[13px] leading-[1.7]'>{children}</div>
	</div>
);

export const Chevron = ({ open, color }) => (
	<span
		className='inline-block text-base leading-none transition-transform duration-[250ms] ease-in-out'
		style={{ color, transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}
	>
		›
	</span>
);
