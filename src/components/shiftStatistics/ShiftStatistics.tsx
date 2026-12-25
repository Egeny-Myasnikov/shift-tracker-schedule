import { memo, useMemo } from 'react'
import { getMonthlyStats } from '../../schedule'
import { Card } from '../card/Card'
import s from './style.module.css'

export const ShiftStatistics = memo(({ today }: { today: Date }) => {
	const { dayCount, nightCount, offCount } = useMemo(
		() => getMonthlyStats(today),
		[today],
	)

	return (
		<Card
			title={`Статистика за ${today.toLocaleDateString('ru-RU', { month: 'long' }).toUpperCase()}`}
		>
			<div className={s.stats}>
				<div className={s.statsCard}>
					<span className={`${s.dot} ${s.dotDay}`}></span>
					<strong>{dayCount}</strong>
					<span>Дней</span>
				</div>
				<div className={s.statsCard}>
					<span className={`${s.dot} ${s.dotNight}`}></span>
					<strong>{nightCount}</strong>
					<span>Ночей</span>
				</div>
				<div className={s.statsCard}>
					<span className={`${s.dot} ${s.dotOff}`}></span>
					<strong>{offCount}</strong>
					<span>Выходных</span>
				</div>
			</div>
		</Card>
	)
})
