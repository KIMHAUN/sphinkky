export default {
	signupErrorHandler() {
		const message = SignupAPI.data?.error?.msg || "알 수 없는 오류입니다.";
		storeValue("signup_error_msg", message);
		
		showModal("ErrorModal");
		
	}

}