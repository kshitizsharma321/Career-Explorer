import { memo } from 'react';

const TIER_COLORS = {
	Legendary: '#ffd700',
	Elite: '#00ff88',
	Exceptional: '#818cf8',
	'Very Good': '#38bdf8',
	Excellent: '#a78bfa',
	'Good IIT': '#6ee7b7',
	Good: '#34d399',
	'Good NLUs': '#f472b6',
	'Top Architecture Schools': '#fb923c',
	'Top Govt MBBS': '#34d399',
	'AIIMS / Top MBBS': '#00ff88',
	'IIM ABC': '#ffd700',
	'IIM LKI / FMS Delhi': '#fb923c',
	'BITS Pilani — Top Branches': '#a78bfa',
	'NLS Bangalore (Top NLU)': '#ffd700',
	'Top Central IHMs': '#f97316',
	'NID Campus — Congratulations!': '#e879f9',
};

const TierBadge = memo(({ tier }) => {
	const c = TIER_COLORS[tier] || '#888';
	return (
		<span
			className='font-mono text-[10px] tracking-[0.3px] rounded-full px-2.5 py-0.5 border inline-block'
			style={{ background: `${c}20`, borderColor: `${c}50`, color: c }}
		>
			{tier}
		</span>
	);
});
TierBadge.displayName = 'TierBadge';

export default TierBadge;
