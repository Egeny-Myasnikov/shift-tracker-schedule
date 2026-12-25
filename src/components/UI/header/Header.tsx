import {
	formatRemaining,
	getCurrentPeriod,
	getCyclePosition,
	type ShiftType,
} from '../../../schedule'
import { formatUnit } from '../../../utils/formatUnits'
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
	const shiftTitleClassName: Record<ShiftType, string> = {
		day: '--shift-day',
		night: '--shift-night',
		off: '--shift-off',
	}
	const cyclePos = getCyclePosition(now)

	return (
		<header className={s.header}>
			<div className={s.lGroup}>
				<ShiftLogo type={cyclePos.type} indexInType={cyclePos.indexInType} />
				<h1 className={s.titleHeader}>Трекер смен</h1>
			</div>
			<div className={s.rGroup}>
				<div className={s.nameWrapper}>
					<span className={s.avatarWrapper}></span>
					<span className={s.greeting}>Привет, {`Евгений`}!</span>
				</div>
				<span className={s.date}>Сегодня: {todayDate}</span>
				<div
					className={s.status}
					style={
						{
							'--shift-color': `var(${shiftTitleClassName[type]})`,
						} as React.CSSProperties
					}
				>
					<span className={s.titleShift}>{PERIOD_PREFIX[type]} осталось:</span>
					<div className={s.remains}>
						{remaining.d ? (
							<>
								<span data-title={formatUnit('d', remaining.d)}>
									{remaining.d}
								</span>{' '}
								:
							</>
						) : (
							''
						)}
						<span data-title={formatUnit('h', remaining.h)}>{remaining.h}</span>{' '}
						:
						<span data-title={formatUnit('m', remaining.m)}>{remaining.m}</span>{' '}
						:
						<span data-title={formatUnit('s', remaining.s)}>{remaining.s}</span>
					</div>
				</div>
			</div>
		</header>
	)
}
