import { useMemo, useState } from 'react'
import { getShiftForDate, type ShiftType } from '../../schedule'
import s from './style.module.css'
import { getMonthMatrix } from '../../utils/calendar'

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const MONTHS = [
	'Январь',
	'Февраль',
	'Март',
	'Апрель',
	'Май',
	'Июнь',
	'Июль',
	'Август',
	'Сентябрь',
	'Октябрь',
	'Ноябрь',
	'Декабрь',
]

const CELL_CLASS: Record<ShiftType, string> = {
	day: s.cellDay,
	night: s.cellNight,
	off: s.cellOff,
}

const sameDay = (a: Date, b: Date) =>
	a.getFullYear() === b.getFullYear() &&
	a.getMonth() === b.getMonth() &&
	a.getDate() === b.getDate()

export const ShiftCalendar = ({ now }: { now: Date }) => {
	const [view, setView] = useState(() => ({
		y: now.getFullYear(),
		m: now.getMonth(),
	}))
	const weeks = useMemo(() => getMonthMatrix(view.y, view.m), [view])

	const shift = (delta: number) =>
		setView(v => {
			const d = new Date(v.y, v.m + delta, 1)
			return { y: d.getFullYear(), m: d.getMonth() }
		})

	return (
		<section className={s.card}>
			<header className={s.header}>
				<button
					className={s.navBtn}
					onClick={() => shift(-1)}
					aria-label='Предыдущий месяц'
				>
					‹
				</button>
				<h2 className={s.month}>
					{MONTHS[view.m]} {view.y}
				</h2>
				<button
					className={s.navBtn}
					onClick={() => shift(1)}
					aria-label='Следующий месяц'
				>
					›
				</button>
			</header>

			<div className={s.grid}>
				{WEEKDAYS.map(w => (
					<div key={w} className={s.weekday}>
						{w}
					</div>
				))}

				{weeks.flat().map((cell, i) => {
					if (!cell) return <div key={i} className={s.cellEmpty} />
					const { type } = getShiftForDate(cell.date)
					const isToday = sameDay(cell.date, now)
					return (
						<div
							key={i}
							className={[
								s.cell,
								CELL_CLASS[type],
								isToday ? s.today : '',
								cell.inMonth ? '' : s.muted,
							].join(' ')}
						>
							{cell.date.getDate()}
						</div>
					)
				})}
			</div>

			<footer className={s.legend}>
				<span>
					<i className={`${s.dot} ${s.dotDay}`} /> день
				</span>
				<span>
					<i className={`${s.dot} ${s.dotNight}`} /> ночь
				</span>
				<span>
					<i className={`${s.dot} ${s.dotOff}`} /> выходной
				</span>
			</footer>
		</section>
	)
}
