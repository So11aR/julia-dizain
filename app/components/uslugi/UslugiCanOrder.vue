<script setup lang="ts">
import { whatYouCanOrder } from '~/data/services'
</script>

<template>
	<section class="uslugi-you-can">
		<div class="container">
			<div class="you-can-cards-wrapper">
				<div class="you-can-card-article">
					<h2 class="you-can-card-article__title">
						Вы&nbsp;можете<br />
						заказать:
					</h2>
				</div>

				<div v-for="title in whatYouCanOrder" :key="title.join(' ')" class="you-can-card">
					<h3 class="you-can-card__title">
						<template v-for="(line, index) in title" :key="line">
							{{ line }}
							<br v-if="index < title.length - 1" />
						</template>
					</h3>
					<div class="you-can-absolute-block"></div>
				</div>
			</div>
		</div>
	</section>
</template>
