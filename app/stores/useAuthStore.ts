import { defineStore } from 'pinia'
import { useRouter, useRuntimeConfig } from 'nuxt/app'
import type { DefaultResponse } from '#shared/fetchModule'
import type { User, UserTypesKeys } from '#shared/types/user/user.model'
import useSession from '@/composables/useSession'

export interface AuthData {
	accessToken: string
	refreshToken: string
	user: User
}

async function logIn(userForm: { username: string; password: string }) {
	try {
		const runtimeConfig = useRuntimeConfig()
		const dataFetch = await $fetch<AuthData & DefaultResponse>(
			`${runtimeConfig.public.API}/api/auth/login`,
			{
				method: 'post',
				body: userForm,
			},
		)
		return dataFetch
	} catch {
		throw new Error('Credenciales inválidas')
	}
}

async function logOut() {
	const { remove } = await useSession()
	await remove()
}

const useAuthStore = defineStore('auth', {
	state: () => ({
		isAuth: false,
		isOwner: false,
		user: null as AuthData | null,
	}),
	getters: {
		getIsAuth(state) {
			return state.isAuth
		},
		getUser(state): AuthData | null {
			return state.user
		},
		getToken(state): string | null {
			return state.user?.accessToken ?? null
		},
		getRoles(state): Array<UserTypesKeys> | null {
			return state.user?.user.roles ?? null
		},
		getName(state): string | null {
			return state.user?.user.name ?? null
		},
		getID(state): number | null {
			return state.user?.user.id ?? null
		},
		getRefreshToken(state): string | null {
			return state.user?.refreshToken ?? null
		},
	},
	actions: {
		unsetAuth() {
			this.isAuth = false
			this.user = null
		},
		async logIn(userForm: { username: string; password: string }) {
			const dataFetch = await logIn(userForm)
			await this.setAuth({
				user: dataFetch.user,
				accessToken: dataFetch.accessToken,
				refreshToken: dataFetch.refreshToken,
			})
			return dataFetch.user
		},
		async logOut() {
			await logOut()
			this.unsetAuth()
			useRouter().push('/')
		},
		async setOwner(isOwner: boolean) {
			this.isOwner = isOwner
		},
		async refreshSession() {
			const runtimeConfig = useRuntimeConfig()
			const res = await $fetch<AuthData>(
				`${runtimeConfig.public.API}/api/auth/refresh`,
				{
					method: 'POST',
					headers: {
						'X-Refresh': `Bearer ${this.getRefreshToken}`,
					},
				},
			)
			this.setAuth(res)

			return res
		},
		async setAuth(user: AuthData, needOverwrite = true) {
			if (needOverwrite) {
				const { overwrite } = await useSession()
				await overwrite(user)
			}
			this.isAuth = true
			this.user = user
		},
		userRoleNotIs(...userTypes: UserTypesKeys[]) {
			return !userTypes.some((role) => this.getRoles?.includes(role))
		},
		userRoleIs(...userTypes: UserTypesKeys[]) {
			return userTypes.some((role) => this.getRoles?.includes(role))
		},
	},
})

export default useAuthStore
