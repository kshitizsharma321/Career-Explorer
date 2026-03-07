import Stream from '../Stream';
import { STREAM_COLORS } from '../../data/colors';
import { STREAMS } from '../../data/streams';

export default function StreamsTab() {
	return STREAMS.map((s) => (
		<Stream key={s.id} stream={s} colors={STREAM_COLORS} />
	));
}
