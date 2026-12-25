import type { ReactNode } from 'react'
import s from './style.module.css'

type CardProps = { children: ReactNode; title: string; className?: string }

export const Card = ({ children, title, className = '' }: CardProps) => {
	return (
		<section className={`${s.card} ${className}`}>
			<h2 className={s.cardTitle}>{title}</h2>
			<div className={s.cardContent}>{children}</div>
		</section>
	)
}
