export interface PortfolioItem {
	title: string
	slug: string | null
	className: string
	directions: string[]
	categories: string[]
}

export interface FilterOption {
	value: string
	label: string
}

export const directionOptions: FilterOption[] = [
	{ value: 'all', label: 'Все' },
	{ value: 'analysis', label: 'Комплексный анализ и\u00a0исследования' },
	{ value: 'masterplan', label: 'Мастерпланирование и\u00a0стратегия развития' },
	{ value: 'architecture', label: 'Архитектурные проекты зданий и\u00a0сооружений' },
	{ value: 'bim', label: 'Генеральное проектирование и\u00a0BIM\u00a0— моделирование' },
	{ value: 'landscape', label: 'Ландшафт и\u00a0благоустройство' },
	{ value: 'interior-design', label: 'Проектирование интерьера' },
	{ value: 'author', label: 'Авторское сопровождение' },
	{ value: 'decor', label: 'Декорирование' },
	{ value: 'furniture', label: 'Производство мягкой мебели' },
	{ value: 'studio', label: 'Создание студийных декораций' },
	{ value: '3d', label: '3D визуализация и\u00a0анимация' },
]

export const categoryOptions: FilterOption[] = [
	{ value: 'all', label: 'Все' },
	{ value: 'territorial', label: 'Территориальное планирование' },
	{ value: 'decor-design', label: 'Проектирование и\u00a0изготовление декораций' },
	{ value: 'interiors', label: 'Интерьеры' },
	{ value: 'architecture', label: 'Архитектура' },
	{ value: 'landscape-design', label: 'Ландшафтное проектирование' },
]

export const portfolioItems: PortfolioItem[] = [
	{
		title: 'Национальный конкурс «Мисс Россия». 2026\u00a0г.',
		slug: 'nacionalnyj-konkurs-miss-rossiya',
		className: 'portfolio-item portfolio-long-item-25',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Международный фестиваль молодежи\u00a0—\u00a02026',
		slug: 'festival-molodezhi',
		className: 'portfolio-item portfolio-long-item-24',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Студия. Новый год 2026 на\u00a0RUTUBE',
		slug: 'studia-rutube',
		className: 'portfolio-item portfolio-long-item-23',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Программа «Русский шеф» ТК\u00a0«Пятница»',
		slug: 'russkij-shef',
		className: 'portfolio-item portfolio-long-item-22',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Чемпионат «Битва Роботов» г.\u00a0Москва',
		slug: 'bitva-robotov',
		className: 'portfolio-item portfolio-long-item-21',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Национальный конкурс «Мисс Россия» 2025\u00a0г.',
		slug: 'miss-rossiya',
		className: 'portfolio-item portfolio-long-item-20',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Концепция отеля в\u00a0Хибинах Мурманская область',
		slug: 'koncepciya-otelya-v-hibinah',
		className: 'portfolio-item portfolio-long-item-19',
		directions: ['masterplan', 'architecture', 'interior-design'],
		categories: ['architecture', 'territorial', 'interiors'],
	},
	{
		title: 'Эскиз благоустройства территории у\u00a0стадиона «Искра»',
		slug: 'stadion-iskra',
		className: 'portfolio-item portfolio-long-item-18',
		directions: ['masterplan', 'landscape'],
		categories: ['territorial', 'landscape-design'],
	},
	{
		title: 'Игры без правил',
		slug: 'game',
		className: 'portfolio-item portfolio-long-item-15',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Стендап рулетка ТНТ',
		slug: 'tnt-ruletka',
		className: 'portfolio-item portfolio-long-item-16',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Декорации для турнира «Русский Вызов 2025»',
		slug: 'russkij-vyzov-2025',
		className: 'portfolio-item portfolio-long-item-17',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Жилой дом, г.\u00a0Серпухов',
		slug: 'serpuxov',
		className: 'portfolio-item portfolio-long-item-1',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Жилой дом, пос.\u00a0Ривер Клаб',
		slug: 'house-riverclub',
		className: 'portfolio-item portfolio-long-item-2',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Офис',
		slug: 'office',
		className: 'portfolio-item portfolio-long-item-3',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Жилой дом, г.\u00a0Магадан',
		slug: 'magadan',
		className: 'portfolio-item portfolio-short-item-1',
		directions: ['architecture'],
		categories: ['architecture'],
	},
	{
		title: 'Жилой дом, пос.\u00a0Ривер Клаб',
		slug: 'riverclub-house-2',
		className: 'portfolio-item portfolio-short-item-2',
		directions: ['architecture', 'landscape'],
		categories: ['architecture', 'landscape-design'],
	},
	{
		title: 'Мастерская',
		slug: 'masterskaya',
		className: 'portfolio-item portfolio-long-item-4',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Квартира, ЖК\u00a0Седьмое небо',
		slug: 'gk-sedmoe-nebo',
		className: 'portfolio-item portfolio-long-item-5',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Гостевой дом, пос.\u00a0Ривер Клаб',
		slug: 'guest-house-riverclub',
		className: 'portfolio-item portfolio-long-item-6',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Гостиница «Белград»',
		slug: 'belgrad-guests',
		className: 'portfolio-item portfolio-long-item-7',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Навес для авто',
		slug: 'naves',
		className: 'portfolio-item portfolio-long-item-8',
		directions: ['architecture', 'landscape'],
		categories: ['architecture', 'landscape-design'],
	},
	{
		title: 'Реконструкция Тюменской областной Филармонии',
		slug: 'tumen-filarmonia',
		className: 'portfolio-item portfolio-short-item-3',
		directions: ['architecture', 'interior-design'],
		categories: ['architecture', 'interiors'],
	},
	{
		title: 'Автосалон',
		slug: 'avtosalon',
		className: 'portfolio-item portfolio-short-item-4',
		directions: ['architecture'],
		categories: ['architecture'],
	},
	{
		title: 'Студия ТНТ',
		slug: 'studia',
		className: 'portfolio-item portfolio-long-item-9',
		directions: ['studio'],
		categories: ['decor-design'],
	},
	{
		title: 'Магазин Оби',
		slug: 'obi',
		className: 'portfolio-item portfolio-long-item-10',
		directions: ['architecture'],
		categories: ['architecture'],
	},
	{
		title: 'Жилой дом, пос.\u00a0Ривер Клаб',
		slug: 'riverclub-house-3',
		className: 'portfolio-item portfolio-long-item-11',
		directions: ['architecture', 'landscape'],
		categories: ['architecture', 'landscape-design'],
	},
	{
		title: 'Агропромышленный комплекс',
		slug: null,
		className: 'portfolio-item portfolio-short-item-5',
		directions: ['architecture', 'landscape'],
		categories: ['architecture', 'landscape-design'],
	},
	{
		title: 'Мастер план',
		slug: null,
		className: 'portfolio-item portfolio-short-item-6',
		directions: ['masterplan'],
		categories: ['territorial'],
	},
	{
		title: 'Гардеробные комнаты',
		slug: 'dressing-rooms',
		className: 'portfolio-item portfolio-long-item-12',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Ресторан Артишок',
		slug: null,
		className: 'portfolio-item portfolio-long-item-13',
		directions: ['interior-design'],
		categories: ['interiors'],
	},
	{
		title: 'Производственный кластер',
		slug: 'klaster',
		className: 'portfolio-item portfolio-short-item-7',
		directions: ['masterplan', 'architecture', 'landscape'],
		categories: ['territorial', 'architecture', 'landscape-design'],
	},
	{
		title: 'База отдыха',
		slug: 'baza-otdyha',
		className: 'portfolio-item portfolio-short-item-8',
		directions: ['architecture', 'landscape', 'masterplan'],
		categories: ['architecture', 'territorial', 'landscape-design'],
	},
	{
		title: 'Реконструкция Ледового дворца г.\u00a0Тюмень',
		slug: 'ledoviy',
		className: 'portfolio-item portfolio-long-item-14',
		directions: ['architecture', 'interior-design'],
		categories: ['architecture', 'interiors'],
	},
]
