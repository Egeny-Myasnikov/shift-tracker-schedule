import { memo, useMemo, useState } from 'react'
import { getShiftForDate, type ShiftType } from '../../schedule'
import { getMonthMatrix } from '../../utils/calendar'
import s from './style.module.css'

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

export const ShiftCalendar = memo(({ today }: { today: Date }) => {
	const [view, setView] = useState(() => ({
		y: today.getFullYear(),
		m: today.getMonth(),
	}))

	const cells = useMemo(
		() =>
			getMonthMatrix(view.y, view.m)
				.flat()
				.map(cell => {
					if (!cell) return null
					return { ...cell, type: getShiftForDate(cell.date).type }
				}),
		[view],
	)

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

				{cells.map((cell, i) =>
					!cell ? (
						<div key={i} className={s.cellEmpty} />
					) : (
						<div
							key={i}
							className={[
								s.cell,
								CELL_CLASS[cell.type],
								sameDay(cell.date, today) ? s.today : '',
								cell.inMonth ? '' : s.muted,
							].join(' ')}
						>
							{cell.date.getDate()}
						</div>
					),
				)}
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
})
