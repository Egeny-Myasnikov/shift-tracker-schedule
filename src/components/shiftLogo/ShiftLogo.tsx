// components/ShiftLogo/ShiftLogo.tsx
import { useId } from 'react'
import type { ShiftType } from '../../schedule'
import { getCyclePosition } from '../../schedule'
import s from './style.module.css'

type Segment = { d: string; shift: ShiftType; index: number; angle: number }

const SEGMENTS: Segment[] = [
	// день — верхняя правая четверть
	{
		d: 'M538 102.5C595.322 102.5 652.083 113.79 705.041 135.727C758 157.663 806.119 189.815 846.652 230.348',
		shift: 'night',
		index: 0,
		angle: 270,
	},
	{
		d: 'M846.652 230.348C887.185 270.881 919.337 319 941.273 371.959C963.21 424.918 974.5 481.678 974.5 539',
		shift: 'night',
		index: 1,
		angle: 315,
	},
	// ночь — верхняя левая четверть
	{
		d: 'M101.5 539C101.5 423.233 147.488 312.208 229.348 230.348',
		shift: 'day',
		index: 0,
		angle: 180,
	},
	{
		d: 'M229.348 230.348C269.881 189.815 318 157.663 370.959 135.727C423.917 113.79 480.678 102.5 538 102.5',
		shift: 'day',
		index: 1,
		angle: 225,
	},
	// выходные — нижняя половина, включая слот под сектор
	{
		d: 'M974.5 539C974.5 596.322 963.21 653.083 941.273 706.041C919.337 759 887.185 807.119 846.652 847.652',
		shift: 'off',
		index: 0,
		angle: 0,
	},
	{
		d: 'M846.652 847.652C806.119 888.185 758 920.337 705.041 942.273C652.083 964.21 595.322 975.5 538 975.5',
		shift: 'off',
		index: 1,
		angle: 45,
	},
	{
		d: 'M538 975.5C422.233 975.5 311.208 929.512 229.348 847.652',
		shift: 'off',
		index: 2,
		angle: 90,
	},
	{
		d: 'M229.5 847.5A437 437 0 0 1 101.5 538.5',
		shift: 'off',
		index: 3,
		angle: 135,
	},
]

const WEDGE_D =
	'M224.045 852.955C140.778 769.689 94 656.756 94 539L538 539L224.045 852.955Z'
const WEDGE_BASE_ANGLE = 135 // исходное положение сектора — четвёртый слот выходных

const ACCENT: Record<ShiftType, string> = {
	day: '--shift-day',
	night: '--shift-night',
	off: '--shift-off',
}

export const ShiftLogo = ({ now }: { now: Date }) => {
	const { type, indexInType } = getCyclePosition(now)
	const active = SEGMENTS.find(
		sg => sg.shift === type && sg.index === indexInType,
	)!
	const rotation = active.angle - WEDGE_BASE_ANGLE
	const maskId = useId()

	return (
		<svg
			viewBox='0 0 1077 1077'
			fill='none'
			className={s.logo}
			role='img'
			aria-label='Логотип Трекер смен'
			style={
				{
					'--accent': `var(${ACCENT[type]})`,
					'--rot': `${rotation}deg`,
				} as React.CSSProperties
			}
		>
			{/* тонкое кольцо-подложка */}
			<circle
				cx='538.5'
				cy='538.5'
				r='534.5'
				// stroke={ACCENT[type]}
				className={s.ring}
			/>

			{SEGMENTS.map((seg, i) => (
				<path
					key={i}
					d={seg.d}
					style={
						{
							'--segment-color': `var(${ACCENT[seg.shift]})`,
						} as React.CSSProperties
					}
					// stroke={ACCENT[seg.shift]}
					strokeWidth={60}
					strokeLinecap='round'
					className={s.inactive}
				/>
			))}

			{/* сектор — едет на позицию активного дня поворотом вокруг центра */}
			<g className={s.wedge}>
				<mask id={maskId} fill='white'>
					<path d={WEDGE_D} />
				</mask>
				<path d={WEDGE_D} className={s.wedgeFill} />
				<path
					d={WEDGE_D}
					strokeWidth={60}
					mask={`url(#${maskId})`}
					className={s.wedgeStroke}
				/>
			</g>
		</svg>
	)
}
