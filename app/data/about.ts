export interface EducationItem {
	date: string
	title: string
	text: string
}

export const education: EducationItem[] = [
	{
		date: '2002\u00a0г.',
		title: 'Архитектурно-строительная академия',
		text: 'Архитектурно-строительный, Промышленное и\u00a0гражданское строительство.',
	},
	{
		date: '2012\u00a0г.',
		title: 'Центр повышения квалификации «Урбанистика» Московского архитектурного института',
		text: 'Управление проектами в\u00a0архитектурном бюро.',
	},
	{
		date: '2023\u00a0г.',
		title: 'Национальный реестр специалистов в\u00a0области инженерных изысканий и\u00a0архитектурно-строительного проектирования',
		text: 'Включение сведений в\u00a0реестр. Идентификационный номер\u00a0— П162793',
	},
	{
		date: '2023\u00a0г.',
		title: 'Федеральное государственное бюджетное образовательное учреждение высшего образования «РОССИЙСКАЯ АКАДЕМИЯ НАРОДНОГО ХОЗЯЙСТВА И\u00a0ГОСУДАРСТВЕННОЙ СЛУЖБЫ ПРИ ПРЕЗИДЕНТЕ РОССИЙСКОЙ ФЕДЕРАЦИИ»',
		text: 'Мастер территориального развития\u00a0— Master in\u00a0Territorial Development (MTD)»2023–2024 гг',
	},
	{
		date: '2024\u00a0г.',
		title: 'СПК в\u00a0области инженерных изысканий, градостроительства, архитектурно-строительного проектирования',
		text: 'Свидетельство о\u00a0классификации Главный архитектор проекта (специалист по\u00a0организации архитектурно-строительного проектирования) (7 уровень классификации) Регистрационный номер\u00a0— 10.00800.03.00000196.29',
	},
]

export interface CertificateItem {
	src: string
	fullSrc: string
	caption: string
	width: number
	height: number
	bordered?: boolean
}

export const certificates: CertificateItem[] = [
	{
		src: '/img/page-about/cerificates/certificate-01.webp',
		fullSrc: '/img/page-about/cerificates/certificate-01@2x.webp',
		caption: 'GPM',
		width: 370,
		height: 476,
	},
	{
		src: '/img/page-about/cerificates/certificate-02.webp',
		fullSrc: '/img/page-about/cerificates/certificate-02@2x.webp',
		caption: 'GPM',
		width: 550,
		height: 389,
		bordered: true,
	},
	{
		src: '/img/page-about/cerificates/certificate-03.webp',
		fullSrc: '/img/page-about/cerificates/certificate-03.webp',
		caption: 'GPM',
		width: 550,
		height: 388,
		bordered: true,
	},
]
