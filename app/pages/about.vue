<script setup lang="ts">
usePageSeo({
	title: 'Обо мне — Юлия Солнцева',
	description:
		'Юлия Солнцева — архитектор, основатель архитектурного бюро. Более 20 лет опыта, 250+ реализованных проектов общественных и жилых зданий, образование и квалификация.',
})
</script>

<template>
	<AboutHeader />

	<main>
		<div class="opinion-block">
			<h2 class="opinion-block__title">
				Интерьеры&nbsp;— это не&nbsp;только про визуальную эстетику,<br />
				но&nbsp;и&nbsp;про проработку всех ощущений от&nbsp;<br />
				взаимодействия с пространством, внимание всем<br />
				органам чувств его владельцев.
			</h2>

			<img
				src="/img/logo-big.webp"
				alt=""
				width="171"
				height="256"
				loading="lazy"
				decoding="async"
				class="opinion-block__img"
			/>
		</div>

		<AboutHowWeWork />
		<AboutEducation />
	</main>
</template>
