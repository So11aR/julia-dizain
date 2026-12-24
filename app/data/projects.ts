export interface ProjectSlide {
	image: string
	srcSet?: string
}

export interface ProjectPageData {
	slug: string
	title: string
	titleHtml: string
	category: string
	pagination: boolean
	slides: ProjectSlide[]
}

export const projectPages: Record<string, ProjectPageData> = {
	"avtosalon": {
		slug: "avtosalon",
		title: "Автосалон",
		titleHtml: "Автосалон",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/avtosalon/slides/slide-1.webp", srcSet: "/img/avtosalon/slides/slide-1.webp 1x, /img/avtosalon/slides/slide-1@2x.webp 2x" },
			{ image: "/img/avtosalon/slides/slide-2.webp", srcSet: "/img/avtosalon/slides/slide-2.webp 1x, /img/avtosalon/slides/slide-2@2x.webp 2x" },
			{ image: "/img/avtosalon/slides/slide-3.webp", srcSet: "/img/avtosalon/slides/slide-3.webp 1x, /img/avtosalon/slides/slide-3@2x.webp 2x" },
			{ image: "/img/avtosalon/slides/slide-4.webp", srcSet: "/img/avtosalon/slides/slide-4.webp 1x, /img/avtosalon/slides/slide-4@2x.webp 2x" },
		],
	},
	"baza-otdyha": {
		slug: "baza-otdyha",
		title: "База отдыха",
		titleHtml: "База отдыха",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/baza-otdyha/slides/slide-1.webp", srcSet: "/img/baza-otdyha/slides/slide-1.webp 1x, /img/baza-otdyha/slides/slide-1@2x.webp 2x" },
			{ image: "/img/baza-otdyha/slides/slide-2.webp", srcSet: "/img/baza-otdyha/slides/slide-2.webp 1x, /img/baza-otdyha/slides/slide-2@2x.webp 2x" },
		],
	},
	"belgrad-guests": {
		slug: "belgrad-guests",
		title: "Проект переоборудования и перепланировки гостиницы «Белград» с реновацией номерного фонда",
		titleHtml: "Проект переоборудования и перепланировки гостиницы «Белград» с реновацией номерного фонда",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/belgrad-guests/slides/slide-1.webp", srcSet: "/img/belgrad-guests/slides/slide-1.webp 1x, /img/belgrad-guests/slides/slide-1@2x.webp 2x" },
			{ image: "/img/belgrad-guests/slides/slide-2.webp", srcSet: "/img/belgrad-guests/slides/slide-2.webp 1x, /img/belgrad-guests/slides/slide-2@2x.webp 2x" },
			{ image: "/img/belgrad-guests/slides/slide-3.webp", srcSet: "/img/belgrad-guests/slides/slide-3.webp 1x, /img/belgrad-guests/slides/slide-3@2x.webp 2x" },
			{ image: "/img/belgrad-guests/slides/slide-4.webp", srcSet: "/img/belgrad-guests/slides/slide-4.webp 1x, /img/belgrad-guests/slides/slide-4@2x.webp 2x" },
		],
	},
	"bitva-robotov": {
		slug: "bitva-robotov",
		title: "Чемпионат «Битва Роботов» г. Москва",
		titleHtml: "Чемпионат «Битва Роботов» г. Москва",
		category: "Проектирование и изготовление декораций",
		pagination: false,
		slides: [
			{ image: "/img/bitva-robotov/slides/slide-1.webp", srcSet: "/img/bitva-robotov/slides/slide-1.webp 1x, /img/bitva-robotov/slides/slide-1@2x.webp 2x" },
		],
	},
	"dressing-rooms": {
		slug: "dressing-rooms",
		title: "Гардеробные комнаты",
		titleHtml: "Гардеробные комнаты",
		category: "Проектирование",
		pagination: false,
		slides: [
			{ image: "/img/dressing-rooms/slides/slide-1.webp", srcSet: "/img/dressing-rooms/slides/slide-1.webp 1x, /img/dressing-rooms/slides/slide-1@2x.webp 2x" },
		],
	},
	"festival-molodezhi": {
		slug: "festival-molodezhi",
		title: "Международный фестиваль молодежи 2026. г. Екатеринбург, Россия",
		titleHtml: "Международный фестиваль молодежи<br /> 2026. г. Екатеринбург, Россия",
		category: "Проектирование и изготовление декораций",
		pagination: false,
		slides: [
			{ image: "/img/festival-molodezhi/slides/slide-1.webp", srcSet: "/img/festival-molodezhi/slides/slide-1.webp 1x, /img/festival-molodezhi/slides/slide-1@2x.webp 2x" },
		],
	},
	"game": {
		slug: "game",
		title: "Игра. Проектирование, изготовление, монтаж декораций",
		titleHtml: "Игра. Проектирование, изготовление, монтаж декораций",
		category: "Создание студийных декораций",
		pagination: false,
		slides: [
			{ image: "/img/game/slides/slide-01.webp", srcSet: "/img/game/slides/slide-01.webp 1x, /img/game/slides/slide-01@2x.webp 2x" },
		],
	},
	"gk-sedmoe-nebo": {
		slug: "gk-sedmoe-nebo",
		title: "Квартира, ЖК Седьмое небо",
		titleHtml: "Квартира, ЖК Седьмое небо",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/gk-nebo/slides/slide-1.webp", srcSet: "/img/gk-nebo/slides/slide-1.webp 1x, /img/gk-nebo/slides/slide-1@2x.webp 2x" },
			{ image: "/img/gk-nebo/slides/slide-2.webp", srcSet: "/img/gk-nebo/slides/slide-2.webp 1x, /img/gk-nebo/slides/slide-2@2x.webp 2x" },
			{ image: "/img/gk-nebo/slides/slide-3.webp", srcSet: "/img/gk-nebo/slides/slide-3.webp 1x, /img/gk-nebo/slides/slide-3@2x.webp 2x" },
			{ image: "/img/gk-nebo/slides/slide-4.webp", srcSet: "/img/gk-nebo/slides/slide-4.webp 1x, /img/gk-nebo/slides/slide-4@2x.webp 2x" },
		],
	},
	"guest-house-riverclub": {
		slug: "guest-house-riverclub",
		title: "Гостевой дом, посёлок Ривер Клаб",
		titleHtml: "Гостевой дом, посёлок Ривер Клаб",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/river-club-guest/slides/slide-1.webp", srcSet: "/img/river-club-guest/slides/slide-1.webp 1x, /img/river-club-guest/slides/slide-1@2x.webp 2x" },
			{ image: "/img/river-club-guest/slides/slide-2.webp", srcSet: "/img/river-club-guest/slides/slide-2.webp 1x, /img/river-club-guest/slides/slide-2@2x.webp 2x" },
			{ image: "/img/river-club-guest/slides/slide-3.webp", srcSet: "/img/river-club-guest/slides/slide-3.webp 1x, /img/river-club-guest/slides/slide-3@2x.webp 2x" },
			{ image: "/img/river-club-guest/slides/slide-4.webp", srcSet: "/img/river-club-guest/slides/slide-4.webp 1x, /img/river-club-guest/slides/slide-4@2x.webp 2x" },
		],
	},
	"house-riverclub": {
		slug: "house-riverclub",
		title: "Жилой дом, поселок Ривер Клаб",
		titleHtml: "Жилой дом, поселок Ривер Клаб",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/house-riverclub/slides/slide-1.webp", srcSet: "/img/house-riverclub/slides/slide-1.webp 1x, /img/house-riverclub/slides/slide-1@2x.webp 2x" },
			{ image: "/img/house-riverclub/slides/slide-2.webp", srcSet: "/img/house-riverclub/slides/slide-2.webp 1x, /img/house-riverclub/slides/slide-2@2x.webp 2x" },
			{ image: "/img/house-riverclub/slides/slide-3.webp", srcSet: "/img/house-riverclub/slides/slide-3.webp 1x, /img/house-riverclub/slides/slide-3@2x.webp 2x" },
			{ image: "/img/house-riverclub/slides/slide-4.webp", srcSet: "/img/house-riverclub/slides/slide-4.webp 1x, /img/house-riverclub/slides/slide-4@2x.webp 2x" },
		],
	},
	"klaster": {
		slug: "klaster",
		title: "Производственный кластер",
		titleHtml: "Производственный кластер",
		category: "Территориальное планирование",
		pagination: true,
		slides: [
			{ image: "/img/klaster/slides/slide-1.webp", srcSet: "/img/klaster/slides/slide-1.webp 1x, /img/klaster/slides/slide-1@2x.webp 2x" },
			{ image: "/img/klaster/slides/slide-2.webp", srcSet: "/img/klaster/slides/slide-2.webp 1x, /img/klaster/slides/slide-2@2x.webp 2x" },
			{ image: "/img/klaster/slides/slide-3.webp", srcSet: "/img/klaster/slides/slide-3.webp 1x, /img/klaster/slides/slide-3@2x.webp 2x" },
		],
	},
	"koncepciya-otelya-v-hibinah": {
		slug: "koncepciya-otelya-v-hibinah",
		title: "Концепция отеля в Хибинах Мурманская область",
		titleHtml: "Концепция отеля в Хибинах Мурманская область",
		category: "Территориальное планирование",
		pagination: true,
		slides: [
			{ image: "/img/koncepciya-otelya-v-hibinah/slides/slide-01.webp", srcSet: "/img/koncepciya-otelya-v-hibinah/slides/slide-01.webp 1x, /img/koncepciya-otelya-v-hibinah/slides/slide-01@2x.webp 2x" },
			{ image: "/img/koncepciya-otelya-v-hibinah/slides/slide-02.webp", srcSet: "/img/koncepciya-otelya-v-hibinah/slides/slide-02.webp 1x, /img/koncepciya-otelya-v-hibinah/slides/slide-02@2x.webp 2x" },
			{ image: "/img/koncepciya-otelya-v-hibinah/slides/slide-03.webp", srcSet: "/img/koncepciya-otelya-v-hibinah/slides/slide-03.webp 1x, /img/koncepciya-otelya-v-hibinah/slides/slide-03@2x.webp 2x" },
		],
	},
	"ledoviy": {
		slug: "ledoviy",
		title: "Реконструкция Ледового дворца г. Тюмень",
		titleHtml: "Реконструкция Ледового дворца г. Тюмень",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/ledoviy/slides/slide-1.webp", srcSet: "/img/ledoviy/slides/slide-1.webp 1x, /img/ledoviy/slides/slide-1@2x.webp 2x" },
			{ image: "/img/ledoviy/slides/slide-2.webp", srcSet: "/img/ledoviy/slides/slide-2.webp 1x, /img/ledoviy/slides/slide-2@2x.webp 2x" },
			{ image: "/img/ledoviy/slides/slide-3.webp", srcSet: "/img/ledoviy/slides/slide-3.webp 1x, /img/ledoviy/slides/slide-3@2x.webp 2x" },
			{ image: "/img/ledoviy/slides/slide-4.webp", srcSet: "/img/ledoviy/slides/slide-4.webp 1x, /img/ledoviy/slides/slide-4@2x.webp 2x" },
		],
	},
	"magadan": {
		slug: "magadan",
		title: "Жилой дом, г. Магадан",
		titleHtml: "Жилой дом, г. Магадан",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/magadan/slides/slide-1.webp", srcSet: "/img/magadan/slides/slide-1.webp 1x, /img/magadan/slides/slide-1@2x.webp 2x" },
			{ image: "/img/magadan/slides/slide-2.webp", srcSet: "/img/magadan/slides/slide-2.webp 1x, /img/magadan/slides/slide-2@2x.webp 2x" },
			{ image: "/img/magadan/slides/slide-3.webp", srcSet: "/img/magadan/slides/slide-3.webp 1x, /img/magadan/slides/slide-3@2x.webp 2x" },
			{ image: "/img/magadan/slides/slide-4.webp", srcSet: "/img/magadan/slides/slide-4.webp 1x, /img/magadan/slides/slide-4@2x.webp 2x" },
		],
	},
	"masterskaya": {
		slug: "masterskaya",
		title: "Мастерская",
		titleHtml: "Мастерская",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/masterskaya/slides/slide-1.webp", srcSet: "/img/masterskaya/slides/slide-1.webp 1x, /img/masterskaya/slides/slide-1@2x.webp 2x" },
			{ image: "/img/masterskaya/slides/slide-2.webp", srcSet: "/img/masterskaya/slides/slide-2.webp 1x, /img/masterskaya/slides/slide-2@2x.webp 2x" },
			{ image: "/img/masterskaya/slides/slide-3.webp", srcSet: "/img/masterskaya/slides/slide-3.webp 1x, /img/masterskaya/slides/slide-3@2x.webp 2x" },
			{ image: "/img/masterskaya/slides/slide-4.webp", srcSet: "/img/masterskaya/slides/slide-4.webp 1x, /img/masterskaya/slides/slide-4@2x.webp 2x" },
		],
	},
	"miss-rossiya": {
		slug: "miss-rossiya",
		title: "Проектирование декораций. Национальный конкурс «Мисс Россия». 2025 г.",
		titleHtml: "Проектирование декораций. Национальный конкурс «Мисс Россия». 2025 г.",
		category: "Проектирование декораций",
		pagination: true,
		slides: [
			{ image: "/img/miss-rossiya/slides/slide-01.webp", srcSet: "/img/miss-rossiya/slides/slide-01.webp 1x, /img/miss-rossiya/slides/slide-01@2x.webp 2x" },
			{ image: "/img/miss-rossiya/slides/slide-02.webp", srcSet: "/img/miss-rossiya/slides/slide-02.webp 1x, /img/miss-rossiya/slides/slide-02@2x.webp 2x" },
			{ image: "/img/miss-rossiya/slides/slide-03.webp", srcSet: "/img/miss-rossiya/slides/slide-03.webp 1x, /img/miss-rossiya/slides/slide-03@2x.webp 2x" },
		],
	},
	"nacionalnyj-konkurs-miss-rossiya": {
		slug: "nacionalnyj-konkurs-miss-rossiya",
		title: "Национальный конкурс «Мисс Россия». 2026 г.",
		titleHtml: "Национальный конкурс «Мисс Россия». 2026 г.",
		category: "",
		pagination: false,
		slides: [
			{ image: "/img/nacionalnyj-konkurs-miss-rossiya/slides/slide-1.webp", srcSet: "/img/nacionalnyj-konkurs-miss-rossiya/slides/slide-1.webp 1x, /img/nacionalnyj-konkurs-miss-rossiya/slides/slide-1@2x.webp 2x" },
		],
	},
	"naves": {
		slug: "naves",
		title: "Навес для авто",
		titleHtml: "Навес для авто",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/naves/slides/slide-1.webp", srcSet: "/img/naves/slides/slide-1.webp 1x, /img/naves/slides/slide-1@2x.webp 2x" },
			{ image: "/img/naves/slides/slide-2.webp", srcSet: "/img/naves/slides/slide-2.webp 1x, /img/naves/slides/slide-2@2x.webp 2x" },
			{ image: "/img/naves/slides/slide-3.webp", srcSet: "/img/naves/slides/slide-3.webp 1x, /img/naves/slides/slide-3@2x.webp 2x" },
			{ image: "/img/naves/slides/slide-4.webp", srcSet: "/img/naves/slides/slide-4.webp 1x, /img/naves/slides/slide-4@2x.webp 2x" },
		],
	},
	"obi": {
		slug: "obi",
		title: "Магазин ОБИ",
		titleHtml: "Магазин ОБИ",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/obi/slides/slide-1.webp", srcSet: "/img/obi/slides/slide-1.webp 1x, /img/obi/slides/slide-1@2x.webp 2x" },
			{ image: "/img/obi/slides/slide-2.webp", srcSet: "/img/obi/slides/slide-2.webp 1x, /img/obi/slides/slide-2@2x.webp 2x" },
			{ image: "/img/obi/slides/slide-3.webp", srcSet: "/img/obi/slides/slide-3.webp 1x, /img/obi/slides/slide-3@2x.webp 2x" },
		],
	},
	"office": {
		slug: "office",
		title: "Офис",
		titleHtml: "Офис",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/office/slides/slide-1.webp", srcSet: "/img/office/slides/slide-1.webp 1x, /img/office/slides/slide-1@2x.webp 2x" },
			{ image: "/img/office/slides/slide-2.webp", srcSet: "/img/office/slides/slide-2.webp 1x, /img/office/slides/slide-2@2x.webp 2x" },
			{ image: "/img/office/slides/slide-3.webp", srcSet: "/img/office/slides/slide-3.webp 1x, /img/office/slides/slide-3@2x.webp 2x" },
			{ image: "/img/office/slides/slide-4.webp", srcSet: "/img/office/slides/slide-4.webp 1x, /img/office/slides/slide-4@2x.webp 2x" },
		],
	},
	"riverclub-house-2": {
		slug: "riverclub-house-2",
		title: "Жилой дом, пос. Ривер Клаб",
		titleHtml: "Жилой дом, пос. Ривер Клаб",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/riverclub-house2/slides/slide-1.webp", srcSet: "/img/riverclub-house2/slides/slide-1.webp 1x, /img/riverclub-house2/slides/slide-1@2x.webp 2x" },
			{ image: "/img/riverclub-house2/slides/slide-2.webp", srcSet: "/img/riverclub-house2/slides/slide-2.webp 1x, /img/riverclub-house2/slides/slide-2@2x.webp 2x" },
			{ image: "/img/riverclub-house2/slides/slide-3.webp", srcSet: "/img/riverclub-house2/slides/slide-3.webp 1x, /img/riverclub-house2/slides/slide-3@2x.webp 2x" },
			{ image: "/img/riverclub-house2/slides/slide-4.webp", srcSet: "/img/riverclub-house2/slides/slide-4.webp 1x, /img/riverclub-house2/slides/slide-4@2x.webp 2x" },
		],
	},
	"riverclub-house-3": {
		slug: "riverclub-house-3",
		title: "Жилой дом, пос. Ривер Клаб",
		titleHtml: "Жилой дом, пос. Ривер Клаб",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/riverclub-house3/slides/slide-1.webp", srcSet: "/img/riverclub-house3/slides/slide-1.webp 1x, /img/riverclub-house3/slides/slide-1@2x.webp 2x" },
			{ image: "/img/riverclub-house3/slides/slide-2.webp", srcSet: "/img/riverclub-house3/slides/slide-2.webp 1x, /img/riverclub-house3/slides/slide-2@2x.webp 2x" },
			{ image: "/img/riverclub-house3/slides/slide-3.webp", srcSet: "/img/riverclub-house3/slides/slide-3.webp 1x, /img/riverclub-house3/slides/slide-3@2x.webp 2x" },
			{ image: "/img/riverclub-house3/slides/slide-4.webp", srcSet: "/img/riverclub-house3/slides/slide-4.webp 1x, /img/riverclub-house3/slides/slide-4@2x.webp 2x" },
		],
	},
	"russkij-shef": {
		slug: "russkij-shef",
		title: "Программа «Русский шеф» ТК «Пятница».",
		titleHtml: "Программа «Русский шеф» ТК «Пятница».",
		category: "Проектирование и изготовление декораций",
		pagination: false,
		slides: [
			{ image: "/img/russkij-shef/slides/slide-1.webp", srcSet: "/img/russkij-shef/slides/slide-1.webp 1x, /img/russkij-shef/slides/slide-1@2x.webp 2x" },
		],
	},
	"russkij-vyzov-2025": {
		slug: "russkij-vyzov-2025",
		title: "Декорации для турнира «Русский Вызов 2025»",
		titleHtml: "Декорации для турнира «Русский Вызов 2025»",
		category: "Проектирование",
		pagination: false,
		slides: [
			{ image: "/img/rus-vyzov/slides/slide-1.webp", srcSet: "/img/rus-vyzov/slides/slide-1.webp 1x, /img/rus-vyzov/slides/slide-1@2x.webp 2x" },
		],
	},
	"serpuxov": {
		slug: "serpuxov",
		title: "Жилой дом, г. Серпухов",
		titleHtml: "Жилой дом, г. Серпухов",
		category: "Интерьеры",
		pagination: true,
		slides: [
			{ image: "/img/serpuxov/slides/slide-1.webp", srcSet: "/img/serpuxov/slides/slide-1.webp 1x, /img/serpuxov/slides/slide-1@2x.webp 2x" },
			{ image: "/img/serpuxov/slides/slide-2.webp", srcSet: "/img/serpuxov/slides/slide-2.webp 1x, /img/serpuxov/slides/slide-2@2x.webp 2x" },
			{ image: "/img/serpuxov/slides/slide-3.webp", srcSet: "/img/serpuxov/slides/slide-3.webp 1x, /img/serpuxov/slides/slide-3@2x.webp 2x" },
			{ image: "/img/serpuxov/slides/slide-4.webp", srcSet: "/img/serpuxov/slides/slide-4.webp 1x, /img/serpuxov/slides/slide-4@2x.webp 2x" },
		],
	},
	"stadion-iskra": {
		slug: "stadion-iskra",
		title: "Эскиз благоустройства территории у стадиона «Искра»",
		titleHtml: "Эскиз благоустройства территории у стадиона «Искра»",
		category: "Территориальное планирование",
		pagination: false,
		slides: [
			{ image: "/img/stadion-iskra/slides/slide-01.webp", srcSet: "/img/stadion-iskra/slides/slide-01.webp 1x, /img/stadion-iskra/slides/slide-01@2x.webp 2x" },
		],
	},
	"studia-rutube": {
		slug: "studia-rutube",
		title: "Студия. Новый год 2026 на RUTUBE",
		titleHtml: "Студия. Новый год 2026 на RUTUBE",
		category: "Проектирование и изготовление декораций",
		pagination: false,
		slides: [
			{ image: "/img/studia-rutube/slides/slide-1.webp", srcSet: "/img/studia-rutube/slides/slide-1.webp 1x, /img/studia-rutube/slides/slide-1@2x.webp 2x" },
		],
	},
	"studia": {
		slug: "studia",
		title: "Студия ТНТ",
		titleHtml: "Студия ТНТ",
		category: "Декор",
		pagination: true,
		slides: [
			{ image: "/img/studia/slides/slide-1.webp", srcSet: "/img/studia/slides/slide-1.webp 1x, /img/studia/slides/slide-1@2x.webp 2x" },
			{ image: "/img/studia/slides/slide-2.webp", srcSet: "/img/studia/slides/slide-2.webp 1x, /img/studia/slides/slide-2@2x.webp 2x" },
			{ image: "/img/studia/slides/slide-3.webp", srcSet: "/img/studia/slides/slide-3.webp 1x, /img/studia/slides/slide-3@2x.webp 2x" },
		],
	},
	"tnt-ruletka": {
		slug: "tnt-ruletka",
		title: "Стендап рулетка ТНТ",
		titleHtml: "Стендап рулетка ТНТ",
		category: "Проектирование",
		pagination: false,
		slides: [
			{ image: "/img/tnt-ruletka/slides/slide-01.webp", srcSet: "/img/tnt-ruletka/slides/slide-01.webp 1x, /img/tnt-ruletka/slides/slide-01@2x.webp 2x" },
		],
	},
	"tumen-filarmonia": {
		slug: "tumen-filarmonia",
		title: "Реконструкция Тюменской областной Филармонии",
		titleHtml: "Реконструкция Тюменской областной Филармонии",
		category: "Архитектура",
		pagination: true,
		slides: [
			{ image: "/img/tumen-filarmonia/slides/slide-1.webp", srcSet: "/img/tumen-filarmonia/slides/slide-1.webp 1x, /img/tumen-filarmonia/slides/slide-1@2x.webp 2x" },
			{ image: "/img/tumen-filarmonia/slides/slide-2.webp", srcSet: "/img/tumen-filarmonia/slides/slide-2.webp 1x, /img/tumen-filarmonia/slides/slide-2@2x.webp 2x" },
			{ image: "/img/tumen-filarmonia/slides/slide-3.webp", srcSet: "/img/tumen-filarmonia/slides/slide-3.webp 1x, /img/tumen-filarmonia/slides/slide-3@2x.webp 2x" },
			{ image: "/img/tumen-filarmonia/slides/slide-4.webp", srcSet: "/img/tumen-filarmonia/slides/slide-4.webp 1x, /img/tumen-filarmonia/slides/slide-4@2x.webp 2x" },
		],
	},
}
