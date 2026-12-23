import { useEffect, useState } from 'react'
import './App.css'
import { ShiftCalendar } from './components/shiftCalendar/ShiftCalendar'
import { ShiftNearest } from './components/shiftNearest/ShiftNearest'
import { ShiftStatistics } from './components/shiftStatistics/ShiftStatistics'
import { Header } from './components/UI/header/Header'

function App() {
	// const today = useMemo(() => new Date(), [])

	const [now, setNow] = useState(() => new Date())

	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 1000)
		return () => clearInterval(id)
	}, [])

	return (
		<div className={`container`}>
			<Header now={now} />
			<main>
				<ShiftCalendar now={now} />
				<section className='shifts'>
					{/* карточка ближайшие смены */}

					<ShiftNearest today={now} />
					{/* карточка статистики */}
					<ShiftStatistics today={now} />
				</section>
			</main>
			<footer></footer>
		</div>
	)
}

export default App
