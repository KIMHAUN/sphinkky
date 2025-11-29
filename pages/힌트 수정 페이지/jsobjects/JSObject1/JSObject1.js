export default {
	categoryMap: {
		"아이디": 1,
		"비밀번호": 2,
		"연동 로그인": 3,
		"사이트": 4,
		"기념일": 5,
		"기타": 6,
	},
	getNumber(korean) {
		return this.categoryMap[korean];
	}
}
