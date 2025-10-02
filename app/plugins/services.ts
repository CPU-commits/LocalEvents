// Services
import { Fetch } from '#shared/fetchModule'

export default defineNuxtPlugin(() => {
	const fetchModule = new Fetch()
	return {
		provide: {
			fetchModule,
		},
	}
})
