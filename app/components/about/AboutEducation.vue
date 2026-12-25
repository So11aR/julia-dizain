<script setup lang="ts">
import { certificates, education } from '~/data/about'

const gallerySelector = '[data-fancybox="certificates"]'
let fancyboxModule: Promise<typeof import('@fancyapps/ui/dist/fancybox/fancybox.esm.js')> | null = null

function loadFancybox() {
	if (!fancyboxModule) {
		fancyboxModule = Promise.all([
			import('@fancyapps/ui/dist/fancybox/fancybox.css'),
			import('@fancyapps/ui/dist/fancybox/fancybox.esm.js'),
		])
			.then(([, module]) => module)
			.catch((error) => {
				fancyboxModule = null
				throw error
			})
	}
	return fancyboxModule
}

async function onGalleryClick(event: MouseEvent) {
	if (
		event.defaultPrevented ||
		event.button !== 0 ||
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey
	) {
		return
	}

	const target = event.target as Element | null
	const link = target?.closest<HTMLAnchorElement>(gallerySelector)
	const wrapper = link?.closest<HTMLElement>('.certificates-wrapper')
	if (!link || !wrapper) return

	event.preventDefault()

	const links = Array.from(wrapper.querySelectorAll<HTMLAnchorElement>(gallerySelector))

	try {
		const { Fancybox } = await loadFancybox()
		Fancybox.fromNodes(links, {
			startIndex: Math.max(links.indexOf(link), 0),
		})
	} catch (error) {
		console.error(error)
		window.location.assign(link.href)
	}
}

onBeforeUnmount(() => {
	fancyboxModule?.then(({ Fancybox }) => Fancybox.close()).catch(() => {})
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

			<div class="certificates-wrapper" @click="onGalleryClick">
				<a
					v-for="certificate in certificates"
					:key="certificate.src"
					class="certificate-item"
					:href="certificate.fullSrc"
					data-fancybox="certificates"
					:data-caption="certificate.caption"
					:style="certificate.bordered ? { border: '1px solid #aaa' } : undefined"
				>
					<img
						:src="certificate.src"
						:width="certificate.width"
						:height="certificate.height"
						loading="lazy"
						decoding="async"
						:alt="certificate.caption ? `Сертификат — ${certificate.caption}` : 'Сертификат'"
					/>
				</a>
			</div>
		</div>
	</section>
</template>
