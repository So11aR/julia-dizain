<script setup lang="ts">
import { contacts } from '~/data/navigation'
</script>

<template>
	<section class="header-contacts">
		<div class="container">
			<section class="header-contacts-wrapper">
				<div class="header-contacts-image">
					<div class="header-contacts-image__top-bg"></div>
					<img
						src="/img/page-contacts/julia.webp"
						alt=""
						width="341"
						height="486"
						fetchpriority="high"
						decoding="async"
						class="absolute-contacts-header-img"
					/>
					<div class="header-contacts-image__bottom-bg"></div>
				</div>

				<div class="header-contacts-info">
					<h1 class="header-contacts-info__title">Свяжитесь со&nbsp;мной</h1>
					<p class="header-contacts-info__desc">
						Подробности о&nbsp;реализации проекта и&nbsp;его стоимости можно уточнить при личной консультации.
					</p>

					<div class="header-contacts-info__social">
						<div class="contacts-communication">
							<a :href="contacts.emailHref" class="contacts-communication__email">
								{{ contacts.email }}
							</a>
							<a :href="contacts.phoneHref" class="contacts-communication__phone">
								{{ contacts.phone }}
							</a>
						</div>

						<SocialLinks variant="contacts" />
					</div>

					<img
						src="/img/page-contacts/big-logo.webp"
						alt=""
						width="447"
						height="661"
						loading="lazy"
						decoding="async"
						class="absolute-contacts-info-image"
					/>
					<img
						src="/img/pages-work-steps/half-logo-right.webp"
						alt=""
						width="100"
						height="298"
						loading="lazy"
						decoding="async"
						class="absolute-contacts-info-image-tablet"
					/>
				</div>

				<div class="header-contacts-mobile-lines"></div>
			</section>
		</div>
	</section>
</template>
