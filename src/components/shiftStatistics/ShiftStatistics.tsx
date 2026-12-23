import { useMemo } from 'react'
import { getMonthlyStats, SHIFT_COLORS } from '../../schedule'
import s from './style.module.css'

export const ShiftStatistics = ({ today }: { today: Date }) => {
	const { dayCount, nightCount, offCount } = useMemo(
		() => getMonthlyStats(today),
		[today],
	)
	return (
		<article className={`shiftCard ${s.shiftStatistics}`}>
			<h2 className='cardTitle'>Статистика (месяц)</h2>
			<div className='cardContent'>
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: '1fr 1fr 1fr',
						gap: '8px',
					}}
				>
					<div style={{ textAlign: 'center' }}>
						<div style={{ color: SHIFT_COLORS.day }}>&#9679;</div>
						<strong>{dayCount}</strong>
						<div>Дней</div>
					</div>
					<div style={{ textAlign: 'center' }}>
						<div style={{ color: SHIFT_COLORS.night }}>&#9679;</div>
						<strong>{nightCount}</strong>
						<div>Ночей</div>
					</div>
					<div style={{ textAlign: 'center' }}>
						<div style={{ color: SHIFT_COLORS.off }}>&#9679;</div>
						<strong>{offCount}</strong>
						<div>Выходных</div>
					</div>
				</div>
			</div>
		</article>
	)
}
