interface IUserAge {
	age: number
}

interface IUser extends IUserAge {
	name: string
	email: string
}

type TypePerson = {
	age: number
}

type TypeUser = {
	name: string
	email: string
} & TypePerson

const user: IUser = {
	email: '834565#regdefg@rg.ewr',
	name: 'Max',
	age: 21,
}

// const users: IUser[] = [user, {
// 	age:
// }]
