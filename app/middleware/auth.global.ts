export default defineNuxtRouteMiddleware(async (_to, from) => {
	if (!import.meta.server) return

	const authStore = useAuthStore()

	let isAuth = true
	if (!authStore.isAuth) {
		const { session } = await useSession<AuthData>()
		authStore.setAuth({
			accessToken: '',
			user: { email: '', id: 0, name: '', roles: [] },
			refreshToken: '',
		})
		if (session.value?.data?.accessToken) {
			authStore.setAuth(
				{
					accessToken: session.value?.data.accessToken,
					user: session.value?.data.user,
					refreshToken: session.value?.data.refreshToken,
				},
				false,
			)
		} else isAuth = false
	}
	const auth = _to.meta?.auth ?? false
	if (auth && !isAuth)
		return navigateTo({
			path: '/login',
			query: {
				redirect: from.path,
			},
		})
})
