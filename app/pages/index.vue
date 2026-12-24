<script setup lang="ts">
definePageMeta({
	footerBackground: true,
})

usePageSeo({
	title: 'Юлия Солнцева — архитектурное бюро | Архитектура и дизайн интерьеров',
	description:
		'Архитектурное бюро Юлии Солнцевой: более 20 лет проектируем объекты социального, гражданского и промышленного назначения, разрабатываем архитектуру и дизайн интерьеров премиум-класса.',
})
</script>

<template>
	<HomeHero />

	<main class="main-info-index">
		<div class="main-info-index__wrapper">
			<HomeAbout />
			<HomeProjects />

			<div class="bg-beige projects-bg-handler">
				<NuxtLink to="/portfolio" class="btn__view-all">Смотреть все</NuxtLink>
			</div>
		</div>

		<HomeWorkingUs />

		<div class="main-info-index__bottom-bg-block"></div>
	</main>
</template>
