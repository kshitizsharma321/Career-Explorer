import QuickCompare from '../colleges/QuickCompare';
import ExamExplorer from '../colleges/ExamExplorer';
import { EXAMS } from '../../data/exams';

export default function CollegesTab() {
	return (
		<>
			<QuickCompare />
			{EXAMS.map((e) => (
				<ExamExplorer key={e.id} exam={e} />
			))}
		</>
	);
}
