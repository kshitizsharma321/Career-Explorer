import Domain from '../Domain';
import { DOMAIN_COLORS } from '../../data/colors';
import { DOMAINS } from '../../data/domains';

export default function DomainsTab() {
	return DOMAINS.map((d) => (
		<Domain key={d.id} domain={d} colors={DOMAIN_COLORS} />
	));
}
