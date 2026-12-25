<script setup lang="ts">
import { serviceImage, serviceImageSize, services } from '~/data/services'

function itemLines(item: string) {
	return item.split('\n')
}
</script>

<template>
	<div class="uslugi-holder">
		<template v-for="(service, index) in services" :key="service.titleLines.join(' ')">
			<section v-if="index % 2 === 1" class="uslugi-even-row">
				<img
					class="uslugi-even-row__img uslugi-img-desktop"
					:src="serviceImage(service.image)"
					:width="serviceImageSize(service.image).width"
					:height="serviceImageSize(service.image).height"
					loading="lazy"
					decoding="async"
					alt=""
				/>
				<img
					class="uslugi-even-row__img uslugi-img-tablet"
					:src="serviceImage(service.image, true)"
					:width="serviceImageSize(service.image, true).width"
					:height="serviceImageSize(service.image, true).height"
					loading="lazy"
					decoding="async"
					alt=""
				/>

				<div class="container-right-60 bg-beige">
					<div class="uslugi-text-block-wrapper-right">
						<div class="uslugi-text-block">
							<h2 class="uslugi-text-block__title">
								<template v-for="(line, lineIndex) in service.titleLines" :key="line">
									{{ line }}
									<br v-if="lineIndex < service.titleLines.length - 1" />
								</template>
							</h2>
							<p v-if="service.description" class="uslugi-text-block__desc">
								{{ service.description }}
							</p>
							<ul v-if="service.items.length" class="uslugi-text-block__list">
								<li v-for="item in service.items" :key="item" class="uslugi-list-item">
									<template v-for="(line, lineIndex) in itemLines(item)" :key="lineIndex">
										{{ line }}
										<br v-if="lineIndex < itemLines(item).length - 1" />
									</template>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</section>

			<div v-else class="container-right">
				<div class="uslugi-row">
					<div class="uslugi-text-block">
						<h2 class="uslugi-text-block__title">
							<template v-for="(line, lineIndex) in service.titleLines" :key="line">
								{{ line }}
								<br v-if="lineIndex < service.titleLines.length - 1" />
							</template>
						</h2>
						<p v-if="service.description" class="uslugi-text-block__desc">
							{{ service.description }}
						</p>
						<ul v-if="service.items.length" class="uslugi-text-block__list">
							<li v-for="item in service.items" :key="item" class="uslugi-list-item">
								<template v-for="(line, lineIndex) in itemLines(item)" :key="lineIndex">
									{{ line }}
									<br v-if="lineIndex < itemLines(item).length - 1" />
								</template>
							</li>
						</ul>
					</div>

					<img
						class="uslugi-img-desktop"
						:src="serviceImage(service.image)"
						:width="serviceImageSize(service.image).width"
						:height="serviceImageSize(service.image).height"
						:loading="index === 0 ? 'eager' : 'lazy'"
						:fetchpriority="index === 0 ? 'high' : undefined"
						decoding="async"
						alt=""
					/>
					<img
						class="uslugi-img-tablet"
						:src="serviceImage(service.image, true)"
						:width="serviceImageSize(service.image, true).width"
						:height="serviceImageSize(service.image, true).height"
						loading="lazy"
						decoding="async"
						alt=""
					/>
				</div>
			</div>
		</template>
	</div>
</template>
