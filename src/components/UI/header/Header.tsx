import type { CSSProperties } from 'react'
import {
	formatRemaining,
	getCurrentPeriod,
	SHIFT_COLORS,
	type ShiftType,
} from '../../../schedule'
import { ShiftLogo } from '../../shiftLogo/ShiftLogo'
import s from './style.module.css'

const PERIOD_PREFIX: Record<ShiftType, string> = {
	day: 'До конца дневной смены',
	night: 'До конца ночной смены',
	off: 'До начала смены',
}

export const Header = ({ now }: { now: Date }) => {
	const { type, end } = getCurrentPeriod(now)
	const remaining = formatRemaining(end.getTime() - now.getTime())

	const todayDate = now.toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		weekday: 'long',
	})

	return (
		<header className={s.header}>
			<div className={s.lGroup}>
				<ShiftLogo now={now} />
				<h1 className={s.titleHeader}>Трекер смен</h1>
			</div>
			<div className={s.rGroup}>
				<div className={s.nameWrapper}>
					<span className={s.avatarWrapper}></span>
					<span className={s.greeting}>Привет, {`Евгений`}!</span>
				</div>
				<span className={s.date}>Сегодня: {todayDate}</span>
				<div className={s.status}>
					<span
						className={s.titleShift}
						style={
							{ '--color-title-shift': SHIFT_COLORS[type] } as CSSProperties
						}
					>
						{PERIOD_PREFIX[type]} осталось: {remaining}
					</span>
				</div>
			</div>
		</header>
	)
}
