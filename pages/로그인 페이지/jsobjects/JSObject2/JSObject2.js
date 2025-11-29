export default {
	login_btnonClick () {
		//	write code here
		storeValue("access_token", LoginAPI.data.access_token);
		storeValue("refresh_token", LoginAPI.data.refresh_token);
		storeValue("user", LoginAPI.data.user);

		showAlert("로그인 성공!", "success");
		// navigateTo("Home", {}, "SAME_WINDOW");
	}
}