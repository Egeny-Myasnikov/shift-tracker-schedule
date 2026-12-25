import { useMemo } from 'react'
import {
	getShift,
	SHIFT_COLORS,
	SHIFT_LABEL,
	type ShiftType,
} from '../../schedule'
import { Card } from '../card/Card'

const numberDays: number = 10

function formatDate(date: Date): string {
	return date.toLocaleDateString('ru-RU')
}

export const ShiftNearest = ({ today }: { today: Date }) => {
	const next14Days = useMemo(() => {
		const arr: Array<{
			date: Date
			shift: ShiftType
			label: string
			color: string
		}> = []
		for (let i = 0; i < numberDays; i++) {
			const d = new Date(today)
			d.setDate(today.getDate() + i)
			const shift = getShift(d)
			arr.push({
				date: d,
				shift,
				label: SHIFT_LABEL[shift],
				color: SHIFT_COLORS[shift],
			})
		}
		return arr
	}, [today])
	return (
		<Card title={`Ближайшие смены (${numberDays} дней)`}>
			<ul>
				{next14Days.map(item => (
					<li key={item.date.getTime()}>
						<b>{formatDate(item.date)}</b> - <span>{item.label}</span>
					</li>
				))}
			</ul>
		</Card>
	)
}
