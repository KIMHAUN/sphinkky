export default {
  getCategoryName(index) {
    const map = {
      1: "아이디",
      2: "비밀번호",
      3: "연동 로그인",
      4: "사이트",
      5: "기념일",
      6: "기타"
    };
    return map[index] || "알 수 없음";
  }
}
