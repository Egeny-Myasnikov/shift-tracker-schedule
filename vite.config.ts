import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
	base: '/shift-tracker-schedule/',

	plugins: [
		react(),
		VitePWA({
			registerType: 'autoUpdate',
			includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
			injectRegister: 'auto',
			manifest: {
				name: 'Трекер смен',
				short_name: 'Смены',
				description: 'Календарь смен и таймер до конца рабочего дня',
				lang: 'ru',
				start_url: '/shift-tracker-schedule/',
				scope: '/shift-tracker-schedule/',
				display: 'standalone',
				background_color: '#16171d',
				theme_color: '#16171d',
				icons: [
					{
						src: 'icon-192.png',
						sizes: '192x192',
						type: 'image/png',
					},
					{
						src: 'icon-512.png',
						sizes: '512x512',
						type: 'image/png',
					},
				],
			},
		}),
	],
})
