export interface NavItem {
	label: string
	to: string
}

export const navigation: NavItem[] = [
	{ label: 'Услуги', to: '/uslugi' },
	{ label: 'Обо мне', to: '/about' },
	{ label: 'Портфолио', to: '/portfolio' },
	{ label: 'Этапы работ', to: '/work-steps' },
	{ label: 'Контакты', to: '/contacts' },
]

export const contacts = {
	phone: '+7\u00a0905\u00a0552-70-96',
	phoneHref: 'tel:+79055527096',
	email: 'solntseva.pro@yandex.ru',
	emailHref: 'mailto:solntseva.pro@yandex.ru',
	telegram: 'https://t.me/ysol_design',
}

export const socials = [
	{ id: 'inst', label: 'Instagram', href: 'https://www.instagram.com/ysol_design?igsh=cnZvcWxrbTRndG00' },
	{ id: 'tg', label: 'Telegram', href: 'https://t.me/ysol_design' },
	{ id: 'vk', label: 'ВКонтакте', href: 'https://vk.com/id125789716' },
	{ id: 'pinterest', label: 'Pinterest', href: 'https://ru.pinterest.com/solntsevapro/' },
] as const
