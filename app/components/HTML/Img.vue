<script setup lang="ts">
const props = defineProps<{
	image: string
	fromProvider?: boolean
	contain: 'contain' | 'cover' | 'fill'
	size?: 's' | 'normal' | 'sm'
	imgHover?: boolean
	radius: boolean
	aspectRatio?: string
}>()
const nonce = useNonce()
</script>

<template>
	<div
		class="Img"
		:class="{
			'Img--normal': size === 'normal',
			'Img--s': size === 's',
			'IMG--sm': size === 'sm',
			Hover: imgHover,
		}"
	>
		<NuxtImg
			v-if="props.fromProvider"
			:src="props.image"
			provider="bunny"
			:class="{
				Contain: contain === 'contain',
				Cover: contain === 'cover',
				Fill: contain === 'fill',
				Square: aspectRatio === 'square',
				Landscape: aspectRatio === 'landscape',
				Portrait: aspectRatio === 'portrait',
				'Img--radius': radius,
			}"
			:nonce="nonce"
			alt="Imagen"
		/>
		<img
			v-else
			:src="props.image"
			:class="{
				'Img--normal': size === 'normal',
				'Img--s': size === 's',
				Square: aspectRatio === 'square',
				Landscape: aspectRatio === 'landscape',
				Portrait: aspectRatio === 'portrait',
			}"
			alt="Imagen"
		/>
	</div>
</template>

<style scoped>
.Img {
	position: relative;
	display: block;
	width: 100%;
	overflow: hidden;
	box-sizing: border-box;
}

.Img--radius {
	border-radius: 8px;
	width: 100%;
}

.Img--s {
	width: 90px;
	height: 90px;
}
.Img--sm {
	width: 40px;
	height: 40px;
}

.Img--normal {
	/* max-height: 90%; */
}

.Img img,
.Img .nuxt-img {
	width: 100%;
	height: 100%;
	object-position: center;
	display: block;
}

.Cover {
	object-fit: cover;
}

.Contain {
	object-fit: contain;
}

.Fill {
	object-fit: fill;
}
.Hover:hover {
	opacity: 0.5;
}
.Square {
	aspect-ratio: 1 / 1;
}
.Portrait {
	aspect-ratio: 4 / 5;
}
.Landscape {
	aspect-ratio: 1.91 / 1;
}
</style>
