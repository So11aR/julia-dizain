<script setup lang="ts">
import { certificates, education } from '~/data/about'

const gallerySelector = '[data-fancybox="certificates"]'

onMounted(async () => {
	const { Fancybox } = await import('@fancyapps/ui')
	Fancybox.bind(gallerySelector, {})
})

onBeforeUnmount(async () => {
	const { Fancybox } = await import('@fancyapps/ui')
	Fancybox.unbind(gallerySelector)
	Fancybox.close()
})
</script>

<template>
	<section class="education-wrapper">
		<div class="container">
			<h2 class="education-wrapper__header">
				<span>Образование и&nbsp;<br />
квалификация</span>
			</h2>

			<div v-for="item in education" :key="`${item.date}-${item.title}`" class="education-row">
				<p class="education-date">{{ item.date }}</p>

				<div class="education-info">
					<h3 class="education-info__title">{{ item.title }}</h3>
					<p class="education-info__desc">{{ item.text }}</p>
				</div>
			</div>

			<h2 class="education-certificate-title">
				<span>Сертификаты</span>
			</h2>

			<div class="certificates-wrapper">
				<a
					v-for="certificate in certificates"
					:key="certificate.src"
					class="certificate-item"
					:href="certificate.fullSrc"
					data-fancybox="certificates"
					:data-caption="certificate.caption"
					:style="certificate.bordered ? { border: '1px solid #aaa' } : undefined"
				>
					<picture>
						<img
							:src="certificate.src"
							:width="certificate.width"
							alt="Сертификат"
						/>
					</picture>
				</a>
			</div>
		</div>
	</section>
</template>
