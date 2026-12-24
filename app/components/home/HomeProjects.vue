<script setup lang="ts">
import { homeProjects } from '~/data/homeProjects'
</script>

<template>
	<div class="white-block">
		<p class="white-block-mobile-text">
			Меня зовут Юлия Солнцева и&nbsp;уже более 20 лет я&nbsp;и&nbsp;моя команда проектируем объекты
			социального, гражданского и промышленного назначения с&nbsp;«нулевого» цикла,
			от&nbsp;разработки проектной документации до&nbsp;ввода объекта в эксплуатацию.
		</p>
	</div>

	<div class="beige-block">
		<p class="white-block-mobile-text">
			Я&nbsp;создаю проекты с&nbsp;учетом нормативной документации в&nbsp;проектировании и&nbsp;строительстве,
			а&nbsp;также на&nbsp;протяжении многих лет управляю собственной компанией полного цикла.
		</p>
	</div>

	<section class="main-projects">
		<div class="main-projects__header-wrapper">
			<h2 class="main-projects__header"><span>Проекты</span></h2>
		</div>

		<div class="main-projects__card-wrapper">
			<ProjectCard v-for="project in homeProjects" :key="project.slug" :project="project" />

			<div class="projects-swiper">
				<ProjectSlider
					:projects="homeProjects"
					next-el="#home-projects-next"
					prev-el="#home-projects-prev"
				/>
				<div id="home-projects-next" class="swiper-button-next"></div>
				<div id="home-projects-prev" class="swiper-button-prev"></div>
			</div>
		</div>
	</section>
</template>
