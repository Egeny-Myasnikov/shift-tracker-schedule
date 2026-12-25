// Модель цикла: 2 день, 2 ночь, 4 выходных
export type ShiftType = 'day' | 'night' | 'off'
export type CyclePosition = { type: ShiftType; indexInType: number }
const CYCLE_LENGTH = 8

const ANCHOR = new Date(2026, 11, 2)

export const SHIFT_LABEL: Record<ShiftType, string> = {
	day: 'День',
	night: 'Ночь',
	off: 'Выходной',
}

export const SHIFT_COLORS: Record<ShiftType, string> = {
	day: '#FFD700',
	night: '#4682B4',
	off: '#2E8B57',
}

// Календарная семантика: ячейки, статистика
export function getShiftForDate(date: Date): CyclePosition {
	const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
	const anchor = Date.UTC(
		ANCHOR.getFullYear(),
		ANCHOR.getMonth(),
		ANCHOR.getDate(),
	)
	const diff = Math.round((day - anchor) / 86_400_000)
	const idx = ((diff % CYCLE_LENGTH) + CYCLE_LENGTH) % CYCLE_LENGTH
	if (idx < 2) return { type: 'day', indexInType: idx }
	if (idx < 4) return { type: 'night', indexInType: idx - 2 }
	return { type: 'off', indexInType: idx - 4 }
}

// Семантика «сейчас»: ночь до 8:00 ещё вчера началась
export function getCyclePosition(now: Date): CyclePosition {
	const local = new Date(now)
	if (local.getHours() < 8) local.setDate(local.getDate() - 1)
	return getShiftForDate(local)
}

export function getShift(date: Date): ShiftType {
	return getShiftForDate(date).type
}

export function getMonthlyStats(referenceDate: Date) {
	const year = referenceDate.getFullYear()
	const month = referenceDate.getMonth()

	const start = new Date(year, month, 1)
	const end = new Date(year, month + 1, 0)

	let dayCount = 0
	let nightCount = 0
	let offCount = 0

	for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
		const shift = getShift(d)
		if (shift === 'day') dayCount++
		else if (shift === 'night') nightCount++
		else offCount++
	}
	return { dayCount, nightCount, offCount }
}

function shiftInterval(
	date: Date,
): { type: ShiftType; start: Date; end: Date } | null {
	const shift = getShift(date)
	const y = date.getFullYear()
	const m = date.getMonth()
	const d = date.getDate()
	if (shift === 'day') {
		return {
			type: 'day',
			start: new Date(y, m, d, 8),
			end: new Date(y, m, d, 20),
		}
	}
	if (shift === 'night') {
		return {
			type: 'night',
			start: new Date(y, m, d, 20),
			end: new Date(y, m, d + 1, 8),
		}
	}
	return null
}

export function getCurrentPeriod(now: Date): { type: ShiftType; end: Date } {
	const yesterday = new Date(now)
	yesterday.setDate(yesterday.getDate() - 1)
	const prevNight = shiftInterval(yesterday)
	if (prevNight && now < prevNight.end) return prevNight
	const todayInt = shiftInterval(now)
	if (todayInt && now >= todayInt.start && now < todayInt.end) return todayInt
	const d = new Date(now)
	for (let i = 0; i < 8; i++) {
		const int = shiftInterval(d)
		if (int && int.start > now) return { type: 'off', end: int.start }
		d.setDate(d.getDate() + 1)
	}
	return { type: 'off', end: now }
}

export function formatRemaining(ms: number): {
	d?: number
	h: number
	m: number
	s?: number
} {
	const total = Math.max(0, Math.floor(ms / 1000))
	const d = Math.floor(total / 86_400)
	const h = Math.floor((total % 86_400) / 3600)
	const m = Math.floor((total % 3600) / 60)
	const s = total % 60
	// if (d > 0) return `${d} д ${h} ч ${m} мин`
	if (d > 0) return { d, h, m, s }
	// return `${h} ч ${m} мин ${s} сек`
	return { h, m, s }
}
