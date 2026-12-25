<script setup lang="ts">
import { workingStages } from '~/data/workSteps'
</script>

<template>
	<section class="working-stages">
		<div class="container">
			<h2 class="working-stages__heading">
				<span>Этапы работ</span>
			</h2>

			<div class="working-stages-wrapper">
				<img
					src="/img/pages-work-steps/big-logo-working-stages.webp"
					alt=""
					width="570"
					height="840"
					loading="lazy"
					decoding="async"
					class="working-stages-absolute-img"
				/>

				<div class="working-stages-wrapper__block">
					<div
						v-for="stage in workingStages"
						:key="stage.number"
						class="working-stages-block-row"
					>
						<div class="working-stages-block-row__left">
							<p class="working-stages-block-row__number">{{ stage.number }}</p>
						</div>

						<div class="working-stages-block-row__right">
							<h3 class="working-stages-block-row__title">{{ stage.title }}</h3>
							<span>{{ stage.text }}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
