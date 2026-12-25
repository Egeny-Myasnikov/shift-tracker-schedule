import { memo } from 'react'
import { getShift, SHIFT_LABEL, type ShiftType } from '../../schedule'
import s from './style.module.css'

const SHIFT_CLASS: Record<ShiftType, string> = {
	day: s.shiftDay,
	night: s.shiftNight,
	off: s.shiftOff,
}

export const ShiftToday = memo(({ today }: { today: Date }) => {
	const shift = getShift(today)
	return (
		<article className={`shiftCard ${s.shiftToday} ${SHIFT_CLASS[shift]}`}>
			<h2 className='cardTitle'>Сегодня</h2>
			<div className='cardContent'>
				<span className='cardText '>{SHIFT_LABEL[shift]}</span>
			</div>
		</article>
	)
})
