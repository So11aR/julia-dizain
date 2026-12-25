<script setup lang="ts">
const stages = [
	{ percent: '20%', text: 'при подписании договора' },
	{ percent: '50%', text: 'после утверждения планировок\u00a0' },
	{ percent: '30%', text: 'после утверждения визуализации\u00a0' },
]
</script>

<template>
	<section>
		<div class="container">
			<h2 class="purchace-stages-h1">
				<span>Этапы оплаты</span>
			</h2>

			<div class="purchace-stages">
				<div class="purchace-stages__item-row">
					<div class="purchace-stages__item-wrapper">
						<div class="purchace-stages__item">
							<span>{{ stages[0]!.percent }}</span>
						</div>
						<div class="purchace-stages__item--abs"></div>
					</div>

					<div class="purchace-item-lines-wrapper">
						<div class="purchace-stages__item-wrapper">
							<div class="purchace-stages__item">
								<span>{{ stages[1]!.percent }}</span>
							</div>
							<div class="purchace-stages__item--abs"></div>
						</div>
					</div>

					<div class="purchace-stages__item-wrapper">
						<div class="purchace-stages__item">
							<span>{{ stages[2]!.percent }}</span>
						</div>
						<div class="purchace-stages__item--abs"></div>
					</div>
				</div>

				<div class="purchace-stages__text-wrapper">
					<p v-for="stage in stages" :key="stage.percent" class="purchace-stages__item-text">
						{{ stage.text }}
					</p>
				</div>

				<img
					src="/img/pages-work-steps/half-logo-right.webp"
					alt=""
					width="100"
					height="298"
					loading="lazy"
					decoding="async"
					class="purchace-stages__abs-img"
				/>
			</div>
		</div>
	</section>
</template>
