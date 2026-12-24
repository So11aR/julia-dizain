<script setup lang="ts">
usePageSeo({
	title: 'Услуги — Юлия Солнцева',
	description:
		'Услуги архитектурного бюро: комплексный анализ, мастерпланирование, архитектурное проектирование, BIM, ландшафт, дизайн интерьера, комплектация, авторский надзор, декорирование, 3D-визуализация.',
})
</script>

<template>
	<UslugiHeader />

	<main class="uslugi-main">
		<ServicesCatalog />
		<UslugiMobileCards />
		<UslugiCanOrder />
	</main>

	<section class="uslugi-bottom-bg-block"></section>
</template>
