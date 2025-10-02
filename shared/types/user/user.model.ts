export enum UserTypesKeys {}

export interface User {
	role?: UserTypesKeys
	roles: Array<UserTypesKeys>
	name: string
	email: string
	id: number
}
