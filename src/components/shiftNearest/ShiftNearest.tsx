import { memo, useMemo } from 'react'
import { getShift, SHIFT_LABEL, type ShiftType } from '../../schedule'
import { Card } from '../card/Card'

const numberDays: number = 30

function formatDate(date: Date): string {
	return date.toLocaleDateString('ru-RU')
}

export const ShiftNearest = memo(({ today }: { today: Date }) => {
	const nextDays = useMemo(() => {
		const arr: Array<{
			date: Date
			shift: ShiftType
			label: string
		}> = []
		for (let i = 0; i < numberDays; i++) {
			const d = new Date(today)
			d.setDate(d.getDate() + i)
			const shift = getShift(d)
			arr.push({
				date: d,
				shift,
				label: SHIFT_LABEL[shift],
			})
		}
		return arr
	}, [today])
	return (
		<Card title={`Ближайшие смены (${numberDays} дней)`}>
			<ul>
				{nextDays.map(item => (
					<li key={item.date.getTime()}>
						<b>{formatDate(item.date)}</b> - <span>{item.label}</span>
					</li>
				))}
			</ul>
		</Card>
	)
})
