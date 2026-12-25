import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { ShiftCalendar } from './components/shiftCalendar/ShiftCalendar'
import { ShiftNearest } from './components/shiftNearest/ShiftNearest'
import { ShiftStatistics } from './components/shiftStatistics/ShiftStatistics'
import { Header } from './components/UI/header/Header'

function App() {
	const [now, setNow] = useState(() => new Date())
	const dayKey = now.toDateString()

	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 1000)
		return () => clearInterval(id)
	}, [])

	const today = useMemo(() => {
		const d = new Date(now)
		d.setHours(0, 0, 0, 0)
		return d
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dayKey])

	return (
		<div className='container'>
			<Header now={now} />
			<main>
				<ShiftCalendar today={today} />
				<section className='shifts'>
					{/* карточка ближайшие смены */}
					<ShiftNearest today={today} />
					{/* карточка статистики */}
					<ShiftStatistics today={today} />
				</section>
			</main>
			<footer></footer>
		</div>
	)
}

export default App
