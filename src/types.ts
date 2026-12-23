// types.ts

export type ShiftType = 'day' | 'night' | 'off'

// Пользователь (пока хватит минимума; остальное — по мере роста)
export interface User {
	id: string // UUID
	name: string
	email?: string // опционально, если будет вход по почте
	timeZone: string // IANA name, например "Europe/Moscow"
	cycleId: string // ссылка на его текущий цикл
}

// Конфигурация цикла (то, что сейчас у тебя в константах)
export interface Cycle {
	id: string
	ownerId: string // чей это цикл
	pattern: ShiftType[] // например: ['day','day','night','night','off','off','off','off']
	anchorDate: Date // дата, с которой начинается отсчёт
	version: number // если захочешь менять паттерн со временем
}

// Запись смены (строка в календаре)
export interface ShiftRecord {
	id: string
	userId: string
	date: Date // всегда UTC внутри, на фронтенде конвертируем
	type: ShiftType
	source: 'generated' | 'manual' // сгенерировано формулой или внесено вручную
	createdAt: Date
	updatedBy?: string // кто изменил (если будет много пользователей)
	overrideId?: string // если эта смена перекрыта отгулом/больничным
}

// Перекрытие (отгул, больничный, подмена)
export interface Override {
	id: string
	userId: string
	startDate: Date // UTC
	endDate?: Date // если это диапазон (больничный)
	action: 'make_off' | 'make_work' | 'swap_with' // что делаем с датой
	reason?: string // комментарий
	createdAt: Date
}
