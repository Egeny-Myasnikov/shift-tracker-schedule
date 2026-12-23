export type MonthCell = { date: Date; inMonth: boolean } | null

export function getMonthMatrix(year: number, month: number): MonthCell[][] {
	const first = new Date(year, month, 1)
	const offset = (first.getDay() + 6) % 7
	const start = new Date(year, month, 1 - offset)
	const weeks: MonthCell[][] = []
	for (let w = 0; w < 6; w++) {
		const week: MonthCell[] = []
		for (let d = 0; d < 7; d++) {
			const date = new Date(start)
			date.setDate(start.getDate() + w * 7 + d)
			week.push({ date, inMonth: date.getMonth() === month })
		}
		weeks.push(week)
	}
	return weeks
}
