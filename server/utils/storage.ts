import { createStorage, type CreateStorageOptions } from 'unstorage'
import redisDriver from 'unstorage/drivers/redis'

const options: CreateStorageOptions = {}

if (!import.meta.dev) {
	options.driver = redisDriver({
		base: 'unstorage',
		url: useRuntimeConfig().cookies.REDIS_URL,
		ttl: useRuntimeConfig().cookies.EXPIRY_IN_SECONDS + 60,
	})
}

export const storage = createStorage(options)
