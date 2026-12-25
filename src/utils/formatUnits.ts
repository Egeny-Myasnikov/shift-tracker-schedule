type PluralForms = readonly [string, string, string] // «1», «2–4», «5–20»

const plural = (n: number, forms: PluralForms): string => {
	const mod100 = Math.abs(n) % 100
	if (mod100 >= 11 && mod100 <= 14) return forms[2]
	switch (mod100 % 10) {
		case 1:
			return forms[0]
		case 2:
		case 3:
		case 4:
			return forms[1]
		default:
			return forms[2]
	}
}

const UNIT_FORMS = {
	d: ['день', 'дня', 'дней'],
	h: ['час', 'часа', 'часов'],
	m: ['минута', 'минуты', 'минут'],
	s: ['секунда', 'секунды', 'секунд'],
} as const satisfies Record<string, PluralForms>

export const formatUnit = (
	unit: keyof typeof UNIT_FORMS,
	time: number | undefined,
): string => {
	const n = time ?? 0
	return plural(n, UNIT_FORMS[unit])
}
