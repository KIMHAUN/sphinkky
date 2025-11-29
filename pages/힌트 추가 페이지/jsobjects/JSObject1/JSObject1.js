export default {
	calcSecurityScore(password) {
		let score = 0;

		const length = password.length;
		const hasUpper = /[A-Z]/.test(password);
		const hasNumber = /\d/.test(password);
		const hasSpecial = /[^A-Za-z0-9]/.test(password);

		// 점수 계산
		if (length >= 8) score += 20;
		if (length >= 12) score += 40;
		if (hasUpper) score += 10;
		if (hasNumber) score += 10;
		if (hasSpecial) score += 10;

		// 다양한 조합
		if (/[A-Za-z]/.test(password) && hasNumber && hasSpecial) {
			score += 30;
		}

		if (score > 100) score = 100;

		// store에 정보 저장
		storeValue("password_score_data", {
			score: score,
			length: length,
			hasUpper: hasUpper,
			hasNumber: hasNumber,
			hasSpecial: hasSpecial
		});

		return score;
	}
};
