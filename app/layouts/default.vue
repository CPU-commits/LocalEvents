<template>
	<div class="All">
		<!-- Toasts -->
		<ToastToasts />
		<!-- Menu -->
		<main>
			<slot />
		</main>
	</div>
</template>

<style scoped lang="scss">
main {
	width: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}

main div {
	width: 100%;
	max-width: 1600px;
}
</style>
